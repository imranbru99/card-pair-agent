import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "Essays from the Card Pair desk about phonetic hints, heard and again marks, and the percent sentence.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <>
      <p className="kicker">Journal</p>
      <h1>Notes on the pair</h1>
      <p className="lede">Essays about the navy line, the two marks, and the sentence HEARD_PCT files. Drafts stay in the admin journal.</p>
      <ul className="stack-list">
        {posts.map((post) => (
          <li key={post.id}>
            <article>
              <h2>
                <a href={`/blog/${post.slug}`}>{post.title}</a>
              </h2>
              <p>{post.excerpt}</p>
              <p className="muted">
                {post.authorName} · {formatDay(post.publishedAt)}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
