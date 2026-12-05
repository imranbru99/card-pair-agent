import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Questions",
  description: "Answers about Card Pair marks, the phonetic hint, HEARD_PCT, heardEnabled, and staff limits.",
};

const questions = [
  ["Does Card Pair listen to me?", "No. There is no microphone and no pronunciation engine. You mark Heard or Again yourself."],
  ["Who writes the hint?", "An admin or a member of staff types it as plain text. A learner can also add a card on their own desk. The sample hint is GUHD MOR-ning."],
  ["What does 4 of 5, 80 percent mean?", "Four flips were marked heard. Five flips exist on that card. Eighty percent of the flips were heard."],
  ["What if a card has no flips?", "HEARD_PCT files 0 of 0, 0 percent. for that card when heardEnabled is on."],
  ["What does heardEnabled do?", "It allows the job to write filing lines and notices. When it is off, the job leaves the cards unchanged."],
  ["Can staff delete a learner?", "No. The delete action refuses anyone whose role is not ADMIN. Staff also cannot change a role."],
  ["Can staff add a card?", "Yes. Staff may add a phrase and a phonetic hint for any account on the desk."],
  ["Where do I run the job?", "Use the button on the admin jobs page, or run npm run jobs from the project. There is no Redis queue."],
];

export default function FaqPage() {
  return (
    <>
      <p className="kicker">Questions</p>
      <h1>Straight answers</h1>
      <p className="lede">The desk is small on purpose. These are the questions people ask on Harbour Lane.</p>
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  );
}
