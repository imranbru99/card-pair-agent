"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#f4ecdc", color: "#1a140c", margin: 0 }}>
        <main id="main" style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1rem" }}>
          <h1>Card Pair needs another try</h1>
          <p>The whole page failed to render. Your cards are still stored. Try again, or return home when the desk responds.</p>
          <button type="button" onClick={() => reset()} style={{ padding: "0.5rem 0.9rem" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
