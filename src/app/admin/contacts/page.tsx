import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Messages", description: "Messages sent from the Card Pair contact form." };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <p className="kicker">Messages</p>
      <h1>Contact form</h1>
      <p className="lede">These messages are stored here. The desk does not send email.</p>
      {messages.length === 0 ? <p className="notice">No messages yet.</p> : null}
      <ul className="stack-list">
        {messages.map((message) => (
          <li key={message.id}>
            <article>
              <h2>
                <a href={`/admin/contacts/${message.id}`}>{message.subject}</a>
              </h2>
              <p>
                {message.name} · {message.email}
              </p>
              <p className="muted">{formatWhen(message.createdAt)}</p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
