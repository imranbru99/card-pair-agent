import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Phrase cards, phonetic hints, heard and again marks, HEARD_PCT, heardEnabled, roles, CSV, and a dark or light desk.",
};

const features = [
  ["Phrase and hint", "Two plain-text fields. The phrase stays on the cream face. The hint stays on the navy line."],
  ["Heard and Again", "A learner marks the flip. The desk stores the mark and does not listen."],
  ["HEARD_PCT", "The job files a sentence such as 4 of 5, 80 percent. from the marks on each card."],
  ["heardEnabled", "When the flag is off, a job run writes no filing. Marks already saved remain."],
  ["Three roles", "ADMIN, STAFF, and USER. Staff may add cards. Staff cannot edit roles or delete users."],
  ["CSV", "Download cards, flips, and filing lines. Learners get their own rows. Staff can export the desk."],
  ["Journal", "Essays on the navy line, the two marks, and the percent sentence. Drafts stay off the public journal."],
  ["Dark and light", "The room changes. The cream card and the navy hint stay the pair you can recognise."],
];

export default function FeaturesPage() {
  return (
    <>
      <p className="kicker">Features</p>
      <h1>What this desk actually does</h1>
      <p className="lede">
        Card Pair is a writing and marking desk. It is not a recorder, a checkout, or a speech model.
      </p>
      <div className="grid-3">
        {features.map(([title, body]) => (
          <article className="panel" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </>
  );
}
