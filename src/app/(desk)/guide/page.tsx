import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guide",
  description: "How to add a Card Pair phrase, mark a flip, and read the heard percent.",
};

export default function GuidePage() {
  return (
    <>
      <p className="kicker">Guide</p>
      <h1>From a blank card to a percent</h1>
      <ol>
        <li>Write a short phrase, such as good morning.</li>
        <li>Write a phonetic hint in plain letters, such as GUHD MOR-ning.</li>
        <li>Open the card. Read both lines. There is nothing to play.</li>
        <li>Press Heard if this flip counts, or Again if you want another pass.</li>
        <li>Ask an admin to run HEARD_PCT, or wait until the queue is processed with npm run jobs.</li>
        <li>Read the filing line. Four heard marks out of five flips read 4 of 5, 80 percent.</li>
      </ol>
      <p>
        Staff can add a card for any learner from the admin cards page or from New card. Staff cannot delete an account and cannot change a role. Those actions redirect to the forbidden page.
      </p>
      <p>Turn on notices in settings if you want the filing sentence saved as an in-app note. The desk still will not email you.</p>
    </>
  );
}
