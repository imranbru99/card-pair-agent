import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Journal admin", description: "Edit Card Pair journal posts." };

export default async function AdminBlogPage() {
  await requirePermission("blog.write");
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <p className="kicker">Journal</p>
      <h1>Posts</h1>
      <p>
        <a className="btn" href="/admin/blog/new">
          New post
        </a>
      </p>
      <ul className="stack-list">
        {posts.map((post) => (
          <li key={post.id}>
            <article>
              <h2>
                <a href={`/admin/blog/${post.id}`}>{post.title}</a>
              </h2>
              <p>{post.excerpt}</p>
              <p className="muted">
                {post.published ? "Published" : "Draft"} · {formatDay(post.updatedAt)}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
