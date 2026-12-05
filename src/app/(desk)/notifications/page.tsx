import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { markAllNotificationsRead, markNotificationRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Notices",
  description: "In-app Card Pair notices written when HEARD_PCT files a heard percent.",
};

export default async function NotificationsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return (
    <>
      <p className="kicker">Notices</p>
      <h1>Filing notes</h1>
      <QueryNote saved={query.saved} savedText="Notices updated." />
      <p className="lede">A notice repeats the filing sentence. It is stored here. It is not an email.</p>
      {notes.some((note) => !note.read) ? (
        <form action={markAllNotificationsRead}>
          <button className="btn btn-ghost" type="submit">
            Mark all read
          </button>
        </form>
      ) : null}
      {notes.length === 0 ? <p className="notice">No notices yet. They appear after HEARD_PCT when notify on heard is on.</p> : null}
      <ul className="stack-list">
        {notes.map((note) => (
          <li key={note.id}>
            <article>
              <h2>{note.title}</h2>
              <p>{note.body}</p>
              <p className="muted">
                {formatWhen(note.createdAt)} · {note.read ? "Read" : "Unread"}
              </p>
              {note.read ? null : (
                <form action={markNotificationRead}>
                  <input type="hidden" name="id" value={note.id} />
                  <button className="btn btn-ghost" type="submit">
                    Mark read
                  </button>
                </form>
              )}
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
