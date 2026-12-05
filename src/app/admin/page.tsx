import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { HEARD } from "@/lib/heard";
import { heardEnabled } from "@/lib/settings";
import { requireStaffDesk } from "@/server/session";

export const metadata: Metadata = {
  title: "Admin",
  description: "Card Pair admin overview: cards, flips, heardEnabled, and the latest filing lines.",
};

export default async function AdminHomePage() {
  await requireStaffDesk();
  const [users, cards, flips, heard, again, pending, enabled, filings] = await Promise.all([
    prisma.user.count(),
    prisma.phraseCard.count(),
    prisma.flip.count(),
    prisma.flip.count({ where: { mark: HEARD } }),
    prisma.flip.count({ where: { mark: "AGAIN" } }),
    prisma.job.count({ where: { status: "pending" } }),
    heardEnabled(),
    prisma.filing.findMany({ orderBy: { createdAt: "desc" }, take: 6, include: { card: true } }),
  ]);
  return (
    <>
      <p className="kicker">Admin</p>
      <h1>Harbour Lane overview</h1>
      <p className="lede">
        heardEnabled is {enabled ? "on" : "off"}. {pending} job{pending === 1 ? "" : "s"} waiting. Staff may add cards. Staff cannot edit roles or delete accounts.
      </p>
      <div className="grid-3">
        <article className="panel">
          <h2>Accounts</h2>
          <p>{users}</p>
        </article>
        <article className="panel">
          <h2>Cards</h2>
          <p>{cards}</p>
        </article>
        <article className="panel">
          <h2>Flips</h2>
          <p>
            {heard} heard, {again} again, {flips} total
          </p>
        </article>
      </div>
      <h2>Latest filing lines</h2>
      <ul>
        {filings.map((filing) => (
          <li key={filing.id}>
            {filing.card.phrase}: {filing.line}
          </li>
        ))}
      </ul>
      <div className="link-row">
        <a className="btn" href="/admin/jobs">
          Jobs
        </a>
        <a className="btn btn-ghost" href="/admin/cards">
          Cards
        </a>
      </div>
    </>
  );
}
