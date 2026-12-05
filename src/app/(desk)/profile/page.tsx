import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { saveProfile } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Profile",
  description: "Update the name, phone, and address on your Card Pair account.",
};

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <>
      <p className="kicker">Profile</p>
      <h1>{user.name}</h1>
      <QueryNote saved={query.saved} savedText="Profile saved." />
      <dl className="meta">
        <div>
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{user.role}</dd>
        </div>
      </dl>
      <StateForm action={saveProfile} submit="Save profile">
        <label className="field">
          <span>Name</span>
          <input name="name" required minLength={2} maxLength={80} defaultValue={user.name} />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" maxLength={40} defaultValue={user.phone} />
        </label>
        <label className="field">
          <span>Address</span>
          <input name="address" maxLength={160} defaultValue={user.address} />
        </label>
      </StateForm>
    </>
  );
}
