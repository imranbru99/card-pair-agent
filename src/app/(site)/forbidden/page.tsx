import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forbidden",
  description: "This Card Pair account cannot do that action.",
};

export default function ForbiddenPage() {
  return (
    <>
      <p className="kicker">Forbidden</p>
      <h1>This account cannot do that</h1>
      <p className="lede">
        Learners stay on their own cards. Staff may add phrase cards, and staff cannot edit roles or delete users. Those refusals happen in the server action even if a button is hidden.
      </p>
      <p>
        <a className="btn" href="/dashboard">
          Back to the desk
        </a>
      </p>
    </>
  );
}
