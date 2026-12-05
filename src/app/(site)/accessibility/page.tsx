import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Card Pair is keyboard accessible, keeps cream and navy contrast on the card, and does not require sound.",
};

export default function AccessibilityPage() {
  return (
    <>
      <p className="kicker">Accessibility</p>
      <h1>Readable without sound</h1>
      <div className="prose">
        <p>
          The phrase and the hint are text. You do not need speakers, a microphone, or a pronunciation engine to use the desk. Heard and Again are labelled buttons.
        </p>
        <p>
          A skip link moves to the main content. Navigation marks the current page. Form fields have visible labels. Focus is outlined. The theme button exposes whether dark desk is pressed.
        </p>
        <p>
          The cream card and the navy line are the product colours in both themes. Cream text on the navy band is the hint. Dark text on the cream face is the phrase. The surrounding desk can be light or dark.
        </p>
        <p>
          If a page fails to load, the error view offers another try and a link that explains a server error in ordinary language. A forbidden view explains that the role cannot do that action.
        </p>
      </div>
    </>
  );
}
