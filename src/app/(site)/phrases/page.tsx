import type { Metadata } from "next";
import { FlashCard } from "@/components/flash";
import { SEEDED_CARDS } from "@/lib/heard";

export const metadata: Metadata = {
  title: "Phrases",
  description: "Short spoken lines with phonetic hints, from good morning and GUHD MOR-ning to how are you and HOW ar yoo.",
};

export default function PhrasesPage() {
  return (
    <>
      <p className="kicker">Phrases</p>
      <h1>Short lines, with a hint you can read</h1>
      <p className="lede">
        A useful card is a line you might actually say, plus a hint a person can read without a chart. These five are the set on the seeded desk.
      </p>
      {SEEDED_CARDS.map((card) => (
        <FlashCard key={card.phrase} phrase={card.phrase} hint={card.hint} filing={card.phrase === "good morning" ? "4 of 5, 80 percent." : "0 of 0, 0 percent."} />
      ))}
      <div className="prose">
        <p>
          good morning carries the five seeded flips. thank you, see you later, excuse me, and how are you are waiting. Their hints are THANK yoo, SEE yoo LAY-ter, ik-SKYOOZ mee, and HOW ar yoo.
        </p>
        <p>
          You can add another phrase on your desk. Keep it short. Keep the hint in letters you are willing to stand behind. The desk will not rewrite either line.
        </p>
      </div>
    </>
  );
}
