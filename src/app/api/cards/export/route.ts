import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { countMarks } from "@/lib/heard";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const all = can(user, "export.cards");
  if (!all && !can(user, "cards.read.own")) return new NextResponse("Forbidden.", { status: 403 });
  const cards = await prisma.phraseCard.findMany({
    where: all ? {} : { ownerId: user.id },
    include: { owner: true, author: true, flips: true },
    orderBy: { createdAt: "asc" },
  });
  const rows = [
    ["id", "owner_email", "author_email", "phrase", "phonetic_hint", "filing", "filed_at", "heard", "again", "flips", "archived", "created_at"],
    ...cards.map((card) => {
      const counts = countMarks(card.flips.map((flip) => flip.mark));
      return [
        card.id,
        card.owner.email,
        card.author?.email || "",
        card.phrase,
        card.hint,
        card.filing,
        card.filedAt ? card.filedAt.toISOString() : "",
        counts.heard,
        counts.again,
        counts.flips,
        card.archived,
        card.createdAt.toISOString(),
      ];
    }),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="card-pair-cards.csv"',
    },
  });
}
