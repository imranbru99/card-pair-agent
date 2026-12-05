import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { countMarks } from "@/lib/heard";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Cards",
  description: "Phrase cards on the Card Pair desk, with phonetic hints and filing lines.",
};

export default async function CardsPage({ searchParams }: { searchParams: Promise<{ archived?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const archived = query.archived === "1";
  const all = can(user, "cards.read.all");
  const cards = await prisma.phraseCard.findMany({
    where: { ...(all ? {} : { ownerId: user.id }), archived },
    include: { owner: true, flips: true },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <>
      <p className="kicker">Cards</p>
      <h1>{archived ? "Archived cards" : "Phrase cards"}</h1>
      <div className="link-row">
        <a className="btn" href="/cards/new">
          New card
        </a>
        <a className="btn btn-ghost" href={archived ? "/cards" : "/cards?archived=1"}>
          {archived ? "Open cards" : "Archived"}
        </a>
      </div>
      {cards.length === 0 ? <p className="notice">No cards in this list.</p> : null}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Phrase</th>
              <th>Hint</th>
              <th>Flips</th>
              <th>Filing</th>
              {all ? <th>Learner</th> : null}
              <th>Filed</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card) => {
              const counts = countMarks(card.flips.map((flip) => flip.mark));
              return (
                <tr key={card.id}>
                  <td>
                    <a href={`/cards/${card.id}`}>{card.phrase}</a>
                  </td>
                  <td>{card.hint}</td>
                  <td>
                    {counts.heard} of {counts.flips}
                  </td>
                  <td>{card.filing || "Not filed yet"}</td>
                  {all ? <td>{card.owner.email}</td> : null}
                  <td>{formatWhen(card.filedAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
