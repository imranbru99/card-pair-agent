import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { HEARD, heardLine } from "@/lib/heard";
import { heardEnabled } from "@/lib/settings";

export function parseHeardPayload(payload: string) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(payload);
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Job payload must be an object.");
  }
  const raw = parsed as { cardId?: unknown };
  if (raw.cardId == null || raw.cardId === "") return { cardId: undefined };
  if (typeof raw.cardId !== "string" || raw.cardId.length < 8) {
    throw new Error("cardId is not a card id.");
  }
  return { cardId: raw.cardId };
}

export async function applyHeardPct(cardId: string | undefined, actorId: string | null) {
  const cards = await prisma.phraseCard.findMany({
    where: cardId ? { id: cardId } : { archived: false },
    include: { owner: true, flips: true },
    orderBy: { createdAt: "asc" },
  });

  if (cardId && cards.length === 0) {
    throw new Error("cardId does not match a card.");
  }

  const enabled = await heardEnabled();
  if (!enabled) {
    return `heardEnabled is off. HEARD_PCT saw ${cards.length} card(s). No filing was written.`;
  }

  let notices = 0;
  const filedAt = new Date();

  for (const card of cards) {
    const heard = card.flips.filter((flip) => flip.mark === HEARD).length;
    const line = heardLine(heard, card.flips.length);
    await prisma.$transaction([
      prisma.filing.create({ data: { cardId: card.id, line } }),
      prisma.phraseCard.update({
        where: { id: card.id },
        data: { filing: line, filedAt },
      }),
    ]);

    if (card.owner.active && card.owner.notifyOnHeard) {
      await prisma.notification.create({
        data: {
          userId: card.ownerId,
          title: "Heard percent",
          body: line,
        },
      });
      notices += 1;
    }
  }

  await writeAudit(actorId, "card.file", "Job", null, `HEARD_PCT filed ${cards.length} card(s).`);

  return `HEARD_PCT filed ${cards.length} card(s) because heardEnabled is on. Wrote ${notices} notice(s).`;
}

export async function enqueueHeardPct(cardId: string | undefined, createdById: string) {
  const pending = await prisma.job.findMany({
    where: { type: "HEARD_PCT", status: "pending" },
    select: { payload: true },
  });
  const target = cardId ?? "";
  const duplicate = pending.some((job) => {
    try {
      const parsed = JSON.parse(job.payload) as { cardId?: string };
      return (parsed.cardId ?? "") === target;
    } catch {
      return false;
    }
  });
  if (duplicate) return null;

  return prisma.job.create({
    data: {
      type: "HEARD_PCT",
      payload: JSON.stringify(cardId ? { cardId } : {}),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== "HEARD_PCT") {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseHeardPayload(payload);
  return applyHeardPct(parsed.cardId, actorId);
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
