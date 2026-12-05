import type { Metadata } from "next";
import { FlashCard } from "@/components/flash";
import { prisma } from "@/lib/db";
import { countMarks } from "@/lib/heard";

export const metadata: Metadata = {
  title: "Sample",
  description: "The seeded Card Pair set, including good morning filed as 4 of 5, 80 percent.",
};

export default async function SamplePage() {
  const cards = await prisma.phraseCard.findMany({
    where: { owner: { email: "user@cardpair.test" } },
    include: { flips: true },
    orderBy: { createdAt: "asc" },
  });
  return (
    <>
      <p className="kicker">Sample</p>
      <h1>The seeded set</h1>
      <p className="lede">
        These cards belong to the learner account on this install. good morning has five flips. The other lines are ready and still unmarked.
      </p>
      {cards.map((card) => {
        const counts = countMarks(card.flips.map((flip) => flip.mark));
        return (
          <FlashCard
            key={card.id}
            phrase={card.phrase}
            hint={card.hint}
            filing={card.filing || undefined}
            meta={`${counts.heard} heard · ${counts.again} again · ${counts.flips} flips`}
          />
        );
      })}
    </>
  );
}
