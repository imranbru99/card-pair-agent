import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function heardEnabled() {
  return (await getSetting("heardEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, deskName] = await Promise.all([
    getSetting("companyName", "Card Pair"),
    getSetting("supportEmail", "hello@cardpair.test"),
    getSetting("deskName", "Harbour Lane desk"),
  ]);
  return { companyName, supportEmail, deskName };
}
