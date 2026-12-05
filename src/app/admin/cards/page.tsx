import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { countMarks } from "@/lib/heard";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "All cards", description: "Every phrase card on Card Pair." };

export default async function AdminCardsPage() {
  await requirePermission("cards.read.all");
  const cards = await prisma.phraseCard.findMany({
    include: { owner: true, flips: true },
    orderBy: { createdAt: "asc" },
  });
  return (
    <>
      <p className="kicker">Cards</p>
      <h1>Every phrase card</h1>
      <p>
        <a className="btn" href="/admin/cards/new">
          Add a card
        </a>
      </p>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Phrase</th>
              <th>Hint</th>
              <th>Learner</th>
              <th>Marks</th>
              <th>Filing</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card) => {
              const counts = countMarks(card.flips.map((flip) => flip.mark));
              return (
                <tr key={card.id}>
                  <td>
                    <a href={`/admin/cards/${card.id}`}>{card.phrase}</a>
                  </td>
                  <td>{card.hint}</td>
                  <td>{card.owner.email}</td>
                  <td>
                    {counts.heard} of {counts.flips}
                  </td>
                  <td>{card.filing || "Not filed yet"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
