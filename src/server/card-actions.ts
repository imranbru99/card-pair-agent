"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { AGAIN, HEARD, readLine, readableLine } from "@/lib/heard";
import { can } from "@/lib/permissions";
import type { FormState, SessionUser } from "@/lib/types";
import { requireUser } from "@/server/session";

function canWriteCard(user: SessionUser, ownerId: string) {
  if (ownerId === user.id && (can(user, "cards.write.own") || can(user, "cards.write.all"))) return true;
  return can(user, "cards.write.all");
}

export async function saveCard(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const id = String(formData.get("id") || "");
  const phrase = readLine(formData.get("phrase"));
  const hint = readLine(formData.get("hint"));
  const ownerIdField = String(formData.get("ownerId") || "");

  if (phrase.length < 2 || phrase.length > 160 || !readableLine(phrase)) {
    return { error: "Enter a short phrase in plain words." };
  }
  if (hint.length < 2 || hint.length > 160 || !readableLine(hint)) {
    return { error: "Enter a phonetic hint in plain letters, such as GUHD MOR-ning." };
  }

  if (id) {
    const existing = await prisma.phraseCard.findUnique({ where: { id } });
    if (!existing) return { error: "That card is not on the desk." };
    if (!canWriteCard(user, existing.ownerId)) redirect("/forbidden");

    let ownerId = existing.ownerId;
    if (ownerIdField && ownerIdField !== existing.ownerId) {
      if (!can(user, "cards.write.all")) redirect("/forbidden");
      const owner = await prisma.user.findUnique({ where: { id: ownerIdField } });
      if (!owner) return { error: "Choose a learner." };
      ownerId = owner.id;
    }

    await prisma.phraseCard.update({
      where: { id },
      data: { phrase, hint, ownerId, filing: "", filedAt: null },
    });
    await writeAudit(user.id, "card.update", "PhraseCard", id, "Updated a phrase card. The previous filing line was cleared.");
    revalidatePath("/cards");
    revalidatePath(`/cards/${id}`);
    redirect(`/cards/${id}?saved=1`);
  }

  if (!can(user, "cards.write.own") && !can(user, "cards.write.all")) redirect("/forbidden");

  let ownerId = user.id;
  if (can(user, "cards.write.all")) {
    if (ownerIdField) {
      const owner = await prisma.user.findUnique({ where: { id: ownerIdField } });
      if (!owner) return { error: "Choose a learner." };
      ownerId = owner.id;
    }
  } else if (ownerIdField && ownerIdField !== user.id) {
    redirect("/forbidden");
  }

  const created = await prisma.phraseCard.create({
    data: { phrase, hint, ownerId, authorId: user.id },
  });
  await writeAudit(user.id, "card.create", "PhraseCard", created.id, "Added a phrase card.");
  revalidatePath("/cards");
  revalidatePath("/admin/cards");
  redirect(`/cards/${created.id}?saved=1`);
}

export async function markFlip(formData: FormData) {
  const user = await requireUser();
  const cardId = String(formData.get("cardId") || "");
  const mark = String(formData.get("mark") || "");
  if (mark !== HEARD && mark !== AGAIN) redirect(`/cards/${cardId}?error=mark`);
  const card = await prisma.phraseCard.findUnique({ where: { id: cardId } });
  if (!card) redirect("/cards");
  if (!canWriteCard(user, card.ownerId)) redirect("/forbidden");
  if (card.archived) redirect(`/cards/${cardId}?error=archived`);

  await prisma.flip.create({ data: { cardId, markerId: user.id, mark } });
  await prisma.phraseCard.update({
    where: { id: cardId },
    data: { filing: "", filedAt: null },
  });
  await writeAudit(user.id, "flip.mark", "PhraseCard", cardId, mark === HEARD ? "Marked heard." : "Marked again.");
  revalidatePath(`/cards/${cardId}`);
  revalidatePath("/flips");
  revalidatePath("/dashboard");
  redirect(`/cards/${cardId}?saved=1`);
}

export async function setArchived(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") || "");
  const archived = formData.get("archived") === "true";
  const card = await prisma.phraseCard.findUnique({ where: { id } });
  if (!card) redirect("/cards");
  if (!canWriteCard(user, card.ownerId)) redirect("/forbidden");
  await prisma.phraseCard.update({ where: { id }, data: { archived } });
  await writeAudit(user.id, archived ? "card.archive" : "card.restore", "PhraseCard", id, archived ? "Archived a card." : "Restored a card.");
  revalidatePath("/cards");
  revalidatePath(`/cards/${id}`);
  redirect(`/cards/${id}?saved=1`);
}
