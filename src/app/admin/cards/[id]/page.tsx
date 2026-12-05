import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FlashCard } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { countMarks, markLabel } from "@/lib/heard";
import { enqueueHeardJob } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Admin card", description: "Review a phrase card and queue HEARD_PCT for it." };

export default async function AdminCardPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("cards.read.all");
  const { id } = await params;
  const card = await prisma.phraseCard.findUnique({
    where: { id },
    include: { owner: true, author: true, flips: { include: { marker: true }, orderBy: { createdAt: "desc" } } },
  });
  if (!card) notFound();
  const counts = countMarks(card.flips.map((flip) => flip.mark));
  return (
    <>
      <p className="kicker">{card.owner.email}</p>
      <h1>{card.phrase}</h1>
      <FlashCard
        phrase={card.phrase}
        hint={card.hint}
        filing={card.filing || undefined}
        meta={`${counts.heard} heard · ${counts.again} again · written by ${card.author?.name || "unknown"}`}
      />
      <p>
        <a href={`/cards/${card.id}`}>Open on the desk</a>
      </p>
      <form action={enqueueHeardJob}>
        <input type="hidden" name="cardId" value={card.id} />
        <button className="btn" type="submit">
          Queue HEARD_PCT for this card
        </button>
      </form>
      <h2>Flips</h2>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Mark</th>
              <th>By</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {card.flips.map((flip) => (
              <tr key={flip.id}>
                <td>{markLabel(flip.mark)}</td>
                <td>{flip.marker?.email || "Removed account"}</td>
                <td>{formatWhen(flip.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
