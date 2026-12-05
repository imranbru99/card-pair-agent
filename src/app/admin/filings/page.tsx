import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "All filings", description: "Every HEARD_PCT line on Card Pair." };

export default async function AdminFilingsPage() {
  await requirePermission("cards.read.all");
  const filings = await prisma.filing.findMany({
    include: { card: { include: { owner: true } } },
    orderBy: { createdAt: "desc" },
    take: 300,
  });
  return (
    <>
      <p className="kicker">Filings</p>
      <h1>Every percent line</h1>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Phrase</th>
              <th>Learner</th>
              <th>Line</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td>{filing.card.phrase}</td>
                <td>{filing.card.owner.email}</td>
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
