import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Server error",
  description: "What a Card Pair server error means, and how to try the page again.",
};

export default function ServerErrorPage() {
  return (
    <>
      <p className="kicker">Server error</p>
      <h1>The desk could not finish that view</h1>
      <p className="lede">
        A server error means this page failed while reading or saving. Your phrase cards are still in the database. Try the page again from the error screen, or come back to the home page.
      </p>
      <div className="prose">
        <p>
          If you were running HEARD_PCT, check the jobs list. A failed job keeps its error on that row and does not invent a filing line. heardEnabled still means what it meant before the failure.
        </p>
        <p>There is no separate /500 address. This page is the explanation. The error screen on a broken view is the place that offers another try.</p>
      </div>
      <p>
        <a className="btn" href="/">
          Home
        </a>
      </p>
    </>
  );
}
