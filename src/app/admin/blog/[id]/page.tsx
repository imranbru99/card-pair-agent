import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { savePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Edit post", description: "Edit a Card Pair journal post." };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <p className="kicker">{post.published ? "Published" : "Draft"}</p>
      <h1>{post.title}</h1>
      <QueryNote saved={query.saved} savedText="Post saved." />
      <StateForm action={savePost} submit="Save post">
        <input type="hidden" name="id" value={post.id} />
        <label className="field">
          <span>Title</span>
          <input name="title" required defaultValue={post.title} />
        </label>
        <label className="field">
          <span>Slug</span>
          <input name="slug" required defaultValue={post.slug} />
        </label>
        <label className="field">
          <span>Excerpt</span>
          <textarea name="excerpt" required defaultValue={post.excerpt} />
        </label>
        <label className="field">
          <span>Author</span>
          <input name="authorName" required defaultValue={post.authorName} />
        </label>
        <label className="field">
          <span>Body</span>
          <textarea name="content" required defaultValue={post.content} style={{ minHeight: "16rem" }} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked={post.published} />
          <span>Published</span>
        </label>
      </StateForm>
    </>
  );
}
