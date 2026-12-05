import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { markLabel } from "@/lib/heard";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "All flips", description: "Every heard and again mark on Card Pair." };

export default async function AdminFlipsPage() {
  await requirePermission("cards.read.all");
  const flips = await prisma.flip.findMany({
    include: { card: true, marker: true },
    orderBy: { createdAt: "desc" },
    take: 300,
  });
  return (
    <>
      <p className="kicker">Flips</p>
      <h1>Every mark</h1>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Phrase</th>
              <th>Mark</th>
              <th>Marker</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {flips.map((flip) => (
              <tr key={flip.id}>
                <td>
                  <a href={`/admin/cards/${flip.cardId}`}>{flip.card.phrase}</a>
                </td>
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
