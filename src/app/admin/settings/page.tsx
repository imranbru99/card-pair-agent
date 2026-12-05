import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Desk settings", description: "Card Pair name, support address, and the heardEnabled flag." };

export default async function AdminSettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const settings = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return (
    <>
      <p className="kicker">Settings</p>
      <h1>Desk settings</h1>
      <QueryNote saved={query.saved} error={query.error} savedText="Settings saved." />
      <p className="lede">heardEnabled lets HEARD_PCT write filing lines. When it is off, the job counts cards and writes nothing.</p>
      <form action={saveSettings} className="stack-form">
        <label className="field">
          <span>Company name</span>
          <input name="companyName" defaultValue={settings.companyName || "Card Pair"} />
        </label>
        <label className="field">
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={settings.supportEmail || "hello@cardpair.test"} />
        </label>
        <label className="field">
          <span>Desk name</span>
          <input name="deskName" defaultValue={settings.deskName || "Harbour Lane desk"} />
        </label>
        <label className="check">
          <input type="checkbox" name="heardEnabled" defaultChecked={settings.heardEnabled !== "false"} />
          <span>heardEnabled — file heard percents</span>
        </label>
        <button className="btn" type="submit">
          Save settings
        </button>
      </form>
    </>
  );
}
