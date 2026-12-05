import type { Metadata } from "next";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Admin CSV", description: "Download every Card Pair card, flip, and filing." };

export default async function AdminExportPage() {
  await requirePermission("export.cards");
  return (
    <>
      <p className="kicker">CSV</p>
      <h1>Full desk export</h1>
      <ul>
        <li>
          <a href="/api/cards/export">Cards CSV</a>
        </li>
        <li>
          <a href="/api/flips/export">Flips CSV</a>
        </li>
        <li>
          <a href="/api/filings/export">Filings CSV</a>
        </li>
      </ul>
      <p>The filings file includes the sentence stored for each run. The seeded good morning line is 4 of 5, 80 percent.</p>
    </>
  );
}
