import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const all = can(user, "export.cards");
  if (!all && !can(user, "cards.read.own")) return new NextResponse("Forbidden.", { status: 403 });
  const filings = await prisma.filing.findMany({
    where: all ? {} : { card: { ownerId: user.id } },
    include: { card: { include: { owner: true } } },
    orderBy: { createdAt: "asc" },
  });
  const rows = [
    ["id", "card_id", "owner_email", "phrase", "line", "created_at"],
    ...filings.map((filing) => [
      filing.id,
      filing.cardId,
      filing.card.owner.email,
      filing.card.phrase,
      filing.line,
      filing.createdAt.toISOString(),
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="card-pair-filings.csv"',
    },
  });
}
