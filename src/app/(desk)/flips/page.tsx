import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { markLabel } from "@/lib/heard";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Flips",
  description: "Heard and again marks on Card Pair cards.",
};

export default async function FlipsPage() {
  const user = await requireUser();
  const all = can(user, "cards.read.all");
  const flips = await prisma.flip.findMany({
    where: all ? {} : { card: { ownerId: user.id } },
    include: { card: true, marker: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return (
    <>
      <p className="kicker">Flips</p>
      <h1>Heard and again</h1>
      <p className="lede">Each row is a button press. The desk did not listen when it was saved.</p>
      {flips.length === 0 ? <p className="notice">No flips yet.</p> : null}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Phrase</th>
              <th>Mark</th>
              <th>By</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {flips.map((flip) => (
              <tr key={flip.id}>
                <td>
                  <a href={`/cards/${flip.cardId}`}>{flip.card.phrase}</a>
                </td>
                <td>{markLabel(flip.mark)}</td>
                <td>{flip.marker?.name || "Removed account"}</td>
                <td>{formatWhen(flip.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
