import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Card Pair does not certify pronunciation. A filed percent counts marks, not a measured voice.",
};

export default function DisclaimerPage() {
  return (
    <>
      <p className="kicker">Disclaimer</p>
      <h1>A mark is not a measurement</h1>
      <div className="prose">
        <p>
          Card Pair is a desk for phrases and hints. It is not a speech therapist, a language examiner, or a pronunciation product. The filing line counts buttons that people pressed.
        </p>
        <p>
          Phonetic hints on this desk, including GUHD MOR-ning, are teaching notes in plain text. They are not a complete phonetic alphabet and they are not the only way to say the phrase.
        </p>
        <p>
          Do not use a percent on this desk as evidence in a test, a visa interview, or a clinical note. Use it as a reminder of how the flips were marked.
        </p>
      </div>
    </>
  );
}
