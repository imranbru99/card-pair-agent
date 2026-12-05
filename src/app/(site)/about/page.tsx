import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Card Pair is the Harbour Lane desk in Bristol for phrase cards, phonetic hints, and heard or again marks.",
};

export default function AboutPage() {
  return (
    <>
      <p className="kicker">About</p>
      <h1>The Harbour Lane desk</h1>
      <p className="lede">
        Card Pair started as a paper flashcard on a windowsill above the harbour: cream card, navy band, a phrase on top and a hint you could read aloud with a person beside you.
      </p>
      <div className="prose">
        <p>
          The software keeps that pair. An admin writes the phrase and the phonetic hint as plain text. Staff may add cards for a learner. The learner marks each flip heard or again. HEARD_PCT files a percent only from those marks, and only when heardEnabled is on.
        </p>
        <p>
          Mira Lang keeps the admin seat. Owen Blake works the staff desk and can add cards without being able to change roles or delete accounts. Lila Cho is the seeded learner. Her good morning card is the worked example: four heard, one again, filed as 4 of 5, 80 percent.
        </p>
        <p>
          The desk is at 12 Harbour Lane, Bristol. Write to hello@cardpair.test if you want to talk about a class shelf. This install lists prices and does not take payment, send email, or upload files.
        </p>
        <p>
          Nothing here listens. If a class wants sound, the sound happens in the room. The card stores the letters and the marks.
        </p>
      </div>
    </>
  );
}
