import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { markLabel } from "@/lib/heard";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const all = can(user, "export.cards");
  if (!all && !can(user, "cards.read.own")) return new NextResponse("Forbidden.", { status: 403 });
  const flips = await prisma.flip.findMany({
    where: all ? {} : { card: { ownerId: user.id } },
    include: { card: true, marker: true },
    orderBy: { createdAt: "asc" },
  });
  const rows = [
    ["id", "card_id", "phrase", "phonetic_hint", "mark", "marker_email", "created_at"],
    ...flips.map((flip) => [
      flip.id,
      flip.cardId,
      flip.card.phrase,
      flip.card.hint,
      markLabel(flip.mark),
      flip.marker?.email || "",
      flip.createdAt.toISOString(),
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="card-pair-flips.csv"',
    },
  });
}
