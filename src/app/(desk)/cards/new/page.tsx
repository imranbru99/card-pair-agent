import type { Metadata } from "next";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { saveCard } from "@/server/card-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "New card",
  description: "Add a phrase and a phonetic hint on Card Pair.",
};

export default async function NewCardPage() {
  const user = await requireUser();
  if (!can(user, "cards.write.own") && !can(user, "cards.write.all")) {
    return <p className="alert">This account cannot add cards.</p>;
  }
  const wide = can(user, "cards.write.all");
  const learners = wide
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } })
    : [];
  return (
    <>
      <p className="kicker">New card</p>
      <h1>Write a phrase and a hint</h1>
      <p className="lede">Both fields are plain text. A hint such as GUHD MOR-ning is letters, not a recording.</p>
      <div className="card-form">
        <StateForm action={saveCard} submit="Save card">
          {wide ? (
            <label className="field">
              <span>Learner</span>
              <select name="ownerId" defaultValue={user.id}>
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
            <input name="phrase" required maxLength={160} placeholder="good morning" />
          </label>
          <label className="field">
            <span>Phonetic hint</span>
            <input name="hint" required maxLength={160} placeholder="GUHD MOR-ning" />
          </label>
        </StateForm>
      </div>
    </>
  );
}
