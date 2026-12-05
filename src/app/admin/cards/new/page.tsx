import type { Metadata } from "next";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { saveCard } from "@/server/card-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Add a card", description: "Staff and admins add a phrase and a phonetic hint." };

export default async function AdminNewCardPage() {
  const actor = await requirePermission("cards.write.all");
  const learners = await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  return (
    <>
      <p className="kicker">Cards</p>
      <h1>Add a phrase for a learner</h1>
      <p className="lede">Staff may add cards. The hint is plain text, for example GUHD MOR-ning.</p>
      <div className="card-form">
        <StateForm action={saveCard} submit="Save card">
          <label className="field">
            <span>Learner</span>
            <select name="ownerId" defaultValue={actor.id}>
              {learners.map((learner) => (
                <option key={learner.id} value={learner.id}>
                  {learner.name} ({learner.email})
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Phrase</span>
            <input name="phrase" required maxLength={160} placeholder="excuse me" />
          </label>
          <label className="field">
            <span>Phonetic hint</span>
            <input name="hint" required maxLength={160} placeholder="ik-SKYOOZ mee" />
          </label>
        </StateForm>
      </div>
    </>
  );
}
