import type { Metadata } from "next";
import { StateForm } from "@/components/forms";
import { savePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "New post", description: "Write a Card Pair journal post." };

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <>
      <p className="kicker">Journal</p>
      <h1>New post</h1>
      <StateForm action={savePost} submit="Save post">
        <label className="field">
          <span>Title</span>
          <input name="title" required minLength={4} maxLength={140} />
        </label>
        <label className="field">
          <span>Slug</span>
          <input name="slug" placeholder="leave blank to build one from the title" />
        </label>
        <label className="field">
          <span>Excerpt</span>
          <textarea name="excerpt" required minLength={12} maxLength={280} />
        </label>
        <label className="field">
          <span>Author</span>
          <input name="authorName" required defaultValue={actor.name} />
        </label>
        <label className="field">
          <span>Body</span>
          <textarea name="content" required minLength={40} style={{ minHeight: "16rem" }} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" />
          <span>Published</span>
        </label>
      </StateForm>
    </>
  );
}
