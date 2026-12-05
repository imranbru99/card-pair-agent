import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Message", description: "A contact message on Card Pair." };

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <>
      <p className="kicker">{formatWhen(message.createdAt)}</p>
      <h1>{message.subject}</h1>
      <dl className="meta">
        <div>
          <dt>From</dt>
          <dd>
            {message.name} · {message.email}
          </dd>
        </div>
      </dl>
      {message.message.split("\n").map((line) => (
        <p key={line.slice(0, 48)}>{line}</p>
      ))}
      <p>
        <a href="/admin/contacts">All messages</a>
      </p>
    </>
  );
}
