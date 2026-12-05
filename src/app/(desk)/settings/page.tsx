import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { saveDeskSettings } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Settings",
  description: "Choose whether Card Pair leaves a notice when HEARD_PCT files, and change your password.",
};

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <>
      <p className="kicker">Settings</p>
      <h1>Notices and password</h1>
      <QueryNote saved={query.saved} savedText="Settings saved." />
      <p className="lede">Notices stay inside the desk. Card Pair does not send email. The theme button in the header is stored only in this browser.</p>
      <StateForm action={saveDeskSettings} submit="Save settings">
        <label className="check">
          <input type="checkbox" name="notifyOnHeard" defaultChecked={user.notifyOnHeard} />
          <span>Leave a notice when HEARD_PCT files a line for my cards.</span>
        </label>
        <label className="field">
          <span>Current password</span>
          <input name="currentPassword" type="password" autoComplete="current-password" />
        </label>
        <label className="field">
          <span>New password</span>
          <input name="nextPassword" type="password" autoComplete="new-password" minLength={8} maxLength={72} />
        </label>
      </StateForm>
    </>
  );
}
