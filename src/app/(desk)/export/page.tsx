import type { Metadata } from "next";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "CSV",
  description: "Download Card Pair cards, flips, and filing lines as CSV.",
};

export default async function ExportPage() {
  const user = await requireUser();
  const all = can(user, "export.cards");
  return (
    <>
      <p className="kicker">CSV</p>
      <h1>{all ? "Desk export" : "Your export"}</h1>
      <p className="lede">
        {all
          ? "These files include every phrase, hint, flip, and filing line on this install."
          : "These files include the cards, flips, and filing lines on your account."}
      </p>
      <ul>
        <li>
          <a href="/api/cards/export">Cards CSV</a> — phrase, phonetic hint, filing line, and counts.
        </li>
        <li>
          <a href="/api/flips/export">Flips CSV</a> — each Heard or Again mark.
        </li>
        <li>
          <a href="/api/filings/export">Filings CSV</a> — every HEARD_PCT sentence, including 4 of 5, 80 percent. when that line was filed.
        </li>
      </ul>
    </>
  );
}
