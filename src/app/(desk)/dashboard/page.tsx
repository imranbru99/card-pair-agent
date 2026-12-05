import type { Metadata } from "next";
import { FlashCard } from "@/components/flash";
import { prisma } from "@/lib/db";
import { countMarks } from "@/lib/heard";
import { can } from "@/lib/permissions";
import { heardEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Today",
  description: "Your Card Pair desk: phrase cards, flip counts, and the latest heard percent.",
};

export default async function DashboardPage() {
  const user = await requireUser();
  const all = can(user, "cards.read.all");
  const where = all ? {} : { ownerId: user.id };
  const [cards, enabled] = await Promise.all([
    prisma.phraseCard.findMany({
      where: { ...where, archived: false },
      include: { flips: true, owner: true },
      orderBy: { updatedAt: "desc" },
    }),
    heardEnabled(),
  ]);
  const marks = countMarks(cards.flatMap((card) => card.flips.map((flip) => flip.mark)));
  return (
    <>
      <p className="kicker">Today</p>
      <h1>Hello, {user.name.split(" ")[0]}</h1>
      <p className="lede">
        {marks.heard} heard of {marks.flips} flips on open cards
        {all ? " across the desk" : " on your desk"}. heardEnabled is {enabled ? "on" : "off"}.
      </p>
      {cards.length === 0 ? <p className="notice">No open cards yet. Add a phrase and a phonetic hint.</p> : null}
      {cards.map((card) => {
        const counts = countMarks(card.flips.map((flip) => flip.mark));
        return (
          <a key={card.id} href={`/cards/${card.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <FlashCard
              phrase={card.phrase}
              hint={card.hint}
              filing={card.filing || undefined}
              meta={`${counts.heard} heard · ${counts.again} again · ${all ? card.owner.name : "Your card"}`}
            />
          </a>
        );
      })}
    </>
  );
}
