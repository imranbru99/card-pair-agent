import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Mark register", description: "Local paths for Card Pair marks. Files are not uploaded." };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <>
      <p className="kicker">Marks</p>
      <h1>Local mark register</h1>
      <QueryNote saved={query.saved} savedText="Register updated." />
      <p className="lede">A row stores a path that already lives on this site, such as /marks/pair.svg. There is no upload.</p>
      <ul className="stack-list">
        {assets.map((asset) => (
          <li key={asset.id}>
            <article>
              <h2>{asset.name}</h2>
              <p>
                {asset.path} · {asset.mime}
              </p>
              <p>{asset.note}</p>
              <form action={deleteMedia}>
                <input type="hidden" name="id" value={asset.id} />
                <button className="btn btn-danger" type="submit">
                  Remove from the register
                </button>
              </form>
            </article>
          </li>
        ))}
      </ul>
      <h2>Register a path</h2>
      <StateForm action={saveMedia} submit="Save mark">
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Path</span>
          <input name="path" required placeholder="/marks/pair.svg" />
        </label>
        <label className="field">
          <span>Mime</span>
          <input name="mime" required placeholder="image/svg+xml" />
        </label>
        <label className="field">
          <span>Note</span>
          <input name="note" />
        </label>
      </StateForm>
    </>
  );
}
