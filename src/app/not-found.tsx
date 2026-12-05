import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Missing</p>
      <h1>That page is not on the desk</h1>
      <p>The address does not match a Card Pair page. Check the spelling, or go back to the cream card.</p>
      <p>
        <Link className="btn" href="/">
          Home
        </Link>
      </p>
    </main>
  );
}
