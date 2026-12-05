import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { saveCard } from "@/server/card-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Edit card",
  description: "Edit a Card Pair phrase and phonetic hint. Saving clears the filing line.",
};

export default async function EditCardPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const card = await prisma.phraseCard.findUnique({ where: { id } });
  if (!card) notFound();
  const allowed = card.ownerId === user.id || can(user, "cards.write.all");
  if (!allowed) redirect("/forbidden");
  const wide = can(user, "cards.write.all");
  const learners = wide ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } }) : [];
  return (
    <>
      <p className="kicker">Edit</p>
      <h1>Change the phrase or the hint</h1>
      <p className="lede">Saving replaces the letters and clears the filing line so an old percent cannot linger.</p>
      <div className="card-form">
        <StateForm action={saveCard} submit="Save changes">
          <input type="hidden" name="id" value={card.id} />
          {wide ? (
            <label className="field">
              <span>Learner</span>
              <select name="ownerId" defaultValue={card.ownerId}>
                {learners.map((learner) => (
                  <option key={learner.id} value={learner.id}>
                    {learner.name} ({learner.email})
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <label className="field">
            <span>Phrase</span>
            <input name="phrase" required maxLength={160} defaultValue={card.phrase} />
          </label>
          <label className="field">
            <span>Phonetic hint</span>
            <input name="hint" required maxLength={160} defaultValue={card.hint} />
          </label>
        </StateForm>
      </div>
    </>
  );
}
