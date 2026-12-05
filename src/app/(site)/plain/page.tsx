import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plain words",
  description: "Card Pair has no microphone and no pronunciation engine. A hint is text. A mark is a button.",
};

export default function PlainPage() {
  return (
    <>
      <p className="kicker">Plain words</p>
      <h1>No microphone. No engine.</h1>
      <div className="prose">
        <p>
          Card Pair does not ask for microphone permission. It does not record a voice. It does not send audio to a model. It does not score how close a spoken word came to a hint.
        </p>
        <p>
          The phonetic line is letters an admin, a member of staff, or a learner typed. good morning goes with GUHD MOR-ning because a person wrote both lines. If the hint is wrong for your class, edit the letters.
        </p>
        <p>
          Heard means you counted the flip. Again means you want another pass. Those words are the data. HEARD_PCT only counts them.
        </p>
      </div>
    </>
  );
}
