import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { FlashCard, QueryNote } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { countMarks, markLabel } from "@/lib/heard";
import { can } from "@/lib/permissions";
import { markFlip, setArchived } from "@/server/card-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Card",
  description: "Read a phrase, read the navy hint, and mark the flip heard or again.",
};

export default async function CardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const card = await prisma.phraseCard.findUnique({
    where: { id },
    include: { owner: true, author: true, flips: { include: { marker: true }, orderBy: { createdAt: "desc" } }, filings: { orderBy: { createdAt: "desc" }, take: 8 } },
  });
  if (!card) notFound();
  const allowed = card.ownerId === user.id || can(user, "cards.read.all");
  if (!allowed) redirect("/forbidden");
  const counts = countMarks(card.flips.map((flip) => flip.mark));
  const canMark = card.ownerId === user.id || can(user, "cards.write.all");
  return (
    <>
      <p className="kicker">{card.archived ? "Archived card" : "Open card"}</p>
      <h1>{card.phrase}</h1>
      <QueryNote saved={query.saved} error={query.error} savedText="Saved." />
      <FlashCard
        phrase={card.phrase}
        hint={card.hint}
        filing={card.filing || undefined}
        meta={`${counts.heard} heard · ${counts.again} again · ${counts.flips} flips`}
      />
      <dl className="meta">
        <div>
          <dt>Learner</dt>
          <dd>{card.owner.name}</dd>
        </div>
        <div>
          <dt>Written by</dt>
          <dd>{card.author?.name || "Unknown"}</dd>
        </div>
        <div>
          <dt>Filed</dt>
          <dd>{formatWhen(card.filedAt)}</dd>
        </div>
      </dl>
      {canMark && !card.archived ? (
        <div className="actions">
          <form action={markFlip}>
            <input type="hidden" name="cardId" value={card.id} />
            <input type="hidden" name="mark" value="HEARD" />
            <button className="btn" type="submit">
              Heard
            </button>
          </form>
          <form action={markFlip}>
            <input type="hidden" name="cardId" value={card.id} />
            <input type="hidden" name="mark" value="AGAIN" />
            <button className="btn btn-ghost" type="submit">
              Again
            </button>
          </form>
        </div>
      ) : (
        <p className="notice">Restore this card before marking another flip. The desk still does not listen.</p>
      )}
      <div className="actions">
        {canMark ? (
          <a className="btn btn-ghost" href={`/cards/${card.id}/edit`}>
            Edit the lines
          </a>
        ) : null}
        {canMark ? (
          <form action={setArchived}>
            <input type="hidden" name="id" value={card.id} />
            <input type="hidden" name="archived" value={card.archived ? "false" : "true"} />
            <button className="btn btn-ghost" type="submit">
              {card.archived ? "Restore" : "Archive"}
            </button>
          </form>
        ) : null}
      </div>
      <h2>Flips</h2>
      {card.flips.length === 0 ? <p>No flips yet.</p> : null}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Mark</th>
              <th>By</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {card.flips.map((flip) => (
              <tr key={flip.id}>
                <td>{markLabel(flip.mark)}</td>
                <td>{flip.marker?.name || "Removed account"}</td>
                <td>{formatWhen(flip.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Filing history</h2>
      {card.filings.length === 0 ? <p>HEARD_PCT has not filed this card.</p> : null}
      <ul>
        {card.filings.map((filing) => (
          <li key={filing.id}>
            {filing.line} <span className="muted">· {formatWhen(filing.createdAt)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
