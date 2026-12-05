import type { Metadata } from "next";
import { FlashCard } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { SEEDED_CARDS } from "@/lib/heard";

export const metadata: Metadata = {
  title: "Phrase and phonetic line",
  description:
    "Card Pair puts a short phrase on a cream flashcard and a phonetic hint on a navy line. Learners mark each flip heard or again.",
};

export default async function HomePage() {
  const [posts, quotes] = await Promise.all([
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 3 }),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
  ]);
  const sample = SEEDED_CARDS[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Card Pair",
    description:
      "A cream flashcard desk for a phrase and a phonetic hint. Marks are heard or again. No microphone and no pronunciation engine.",
    url: process.env.APP_URL || "http://localhost:3000",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="kicker">Harbour Lane desk</p>
      <h1>A phrase on cream. A hint in navy.</h1>
      <p className="lede">
        Card Pair is a flashcard for a short spoken line. Someone types the phrase and a phonetic hint. A learner flips the card and marks it heard or again. The desk never opens a microphone and never scores a voice.
      </p>
      <FlashCard
        phrase={sample.phrase}
        hint={sample.hint}
        filing="4 of 5, 80 percent."
        meta="Worked example: four heard marks and one again."
      />
      <div className="link-row">
        <a className="btn" href="/sample">
          See the sample set
        </a>
        <a className="btn btn-ghost" href="/percent">
          How the percent is filed
        </a>
      </div>
      <h2>What the desk keeps</h2>
      <div className="grid-3">
        <article className="panel">
          <h3>The phrase</h3>
          <p>A short line such as good morning, thank you, or excuse me, saved exactly as it was typed.</p>
        </article>
        <article className="panel">
          <h3>The navy line</h3>
          <p>A phonetic hint in plain letters, such as GUHD MOR-ning. Capitals and hyphens are part of the text.</p>
        </article>
        <article className="panel">
          <h3>The two marks</h3>
          <p>Heard or Again. HEARD_PCT turns those marks into a sentence like 4 of 5, 80 percent.</p>
        </article>
      </div>
      <h2>From the journal</h2>
      <ul className="stack-list">
        {posts.map((post) => (
          <li key={post.id}>
            <article>
              <h3>
                <a href={`/blog/${post.slug}`}>{post.title}</a>
              </h3>
              <p>{post.excerpt}</p>
              <p className="muted">
                {post.authorName} · {formatDay(post.publishedAt)}
              </p>
            </article>
          </li>
        ))}
      </ul>
      <h2>Notes from the desk</h2>
      <div className="grid-3">
        {quotes.map((quote) => (
          <blockquote className="quote" key={quote.id}>
            <p>“{quote.quote}”</p>
            <footer>
              {quote.name}, {quote.role}
            </footer>
          </blockquote>
        ))}
      </div>
    </>
  );
}
