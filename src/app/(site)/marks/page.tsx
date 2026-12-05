import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marks",
  description: "Learners mark a Card Pair flip Heard or Again. There is no microphone and no pronunciation score.",
};

export default function MarksPage() {
  return (
    <>
      <p className="kicker">Marks</p>
      <h1>Heard or again</h1>
      <p className="lede">
        After you look at the phrase and read the navy hint, you mark the flip. Heard counts toward the percent. Again stays in the flip total and does not count as heard.
      </p>
      <div className="prose">
        <p>
          The buttons do not record audio. They do not call a pronunciation engine. They write one row: the card, the person who marked it, the time, and either HEARD or AGAIN.
        </p>
        <p>
          On the seeded good morning card, Lila marked heard four times and again once. That is five flips. The filed sentence is 4 of 5, 80 percent.
        </p>
        <p>
          A new mark clears the filing line on that card. The history of flips remains. The next HEARD_PCT run writes a new sentence from the marks that are still there.
        </p>
        <p>
          An archived card will not take a mark until it is restored. Staff can add the card in the first place. The learner who owns it can mark it.
        </p>
      </div>
    </>
  );
}
