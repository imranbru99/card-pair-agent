import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Filings",
  description: "HEARD_PCT filing lines on Card Pair, including sentences such as 4 of 5, 80 percent.",
};

export default async function FilingsPage() {
  const user = await requireUser();
  const all = can(user, "cards.read.all");
  const filings = await prisma.filing.findMany({
    where: all ? {} : { card: { ownerId: user.id } },
    include: { card: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return (
    <>
      <p className="kicker">Filings</p>
      <h1>Percent lines</h1>
      <p className="lede">Each line was written by HEARD_PCT while heardEnabled was on. Editing a card or marking a new flip clears the current line until the job runs again.</p>
      {filings.length === 0 ? <p className="notice">No filings yet.</p> : null}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Phrase</th>
              <th>Line</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td>
                  <a href={`/cards/${filing.cardId}`}>{filing.card.phrase}</a>
                </td>
                <td>{filing.line}</td>
                <td>{formatWhen(filing.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
