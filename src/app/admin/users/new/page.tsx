import type { Metadata } from "next";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "New account", description: "Create a Card Pair account." };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const userRole = roles.find((role) => role.name === "USER");
  return (
    <>
      <p className="kicker">Accounts</p>
      <h1>New account</h1>
      {actor.role === "ADMIN" ? null : (
        <p className="notice">Staff can create a learner account. Choosing another role is refused by the server action.</p>
      )}
      <StateForm action={saveUser} submit="Create account">
        <label className="field">
          <span>Name</span>
          <input name="name" required minLength={2} maxLength={80} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" maxLength={40} />
        </label>
        <label className="field">
          <span>Address</span>
          <input name="address" maxLength={160} />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" required minLength={8} maxLength={72} />
        </label>
        {actor.role === "ADMIN" ? (
          <label className="field">
            <span>Role</span>
            <select name="roleId" defaultValue={userRole?.id}>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <input type="hidden" name="roleId" value={userRole?.id || ""} />
        )}
        <label className="check">
          <input type="checkbox" name="active" defaultChecked />
          <span>Active</span>
        </label>
        <label className="check">
          <input type="checkbox" name="notifyOnHeard" defaultChecked />
          <span>Notices when a percent is filed</span>
        </label>
      </StateForm>
    </>
  );
}
