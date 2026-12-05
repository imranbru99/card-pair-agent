import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Percent",
  description: "HEARD_PCT files a line such as 4 of 5, 80 percent when heardEnabled is on.",
};

export default function PercentPage() {
  return (
    <>
      <p className="kicker">Percent</p>
      <h1>The sentence HEARD_PCT files</h1>
      <p className="lede">
        The job writes one sentence per card: the heard count, the word of, the flip count, a comma, the percent, and the word percent.
      </p>
      <p className="flash" style={{ padding: "1rem 1.2rem" }}>
        <span className="phrase" style={{ fontSize: "1.8rem" }}>
          4 of 5, 80 percent.
        </span>
      </p>
      <div className="prose">
        <p>
          Heard marks are the first number. Every flip is the second number, whether the mark was heard or again. The percent is heard divided by flips, times 100, rounded to the nearest whole number. Four out of five is exactly 80, so the line is 4 of 5, 80 percent.
        </p>
        <p>
          A card with no flips files 0 of 0, 0 percent. One heard flip out of three files 1 of 3, 33 percent. Two out of three files 2 of 3, 67 percent.
        </p>
        <p>
          heardEnabled must be on. When the flag is off, the job reports how many cards it saw and writes no filing and no notice. The admin settings page is where that flag lives. Staff who can edit settings may change it. Role edits and account deletion stay with an admin even so.
        </p>
        <p>
          An empty job payload files every open card. A payload with one card id files that card. Queue the job from the admin button or run npm run jobs in the project.
        </p>
      </div>
    </>
  );
}
