import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { deleteUser, saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Edit account", description: "Edit a Card Pair account. Role changes and deletion stay with admins." };

export default async function EditUserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.write");
  const { id } = await params;
  const query = await searchParams;
  const user = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!user) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <p className="kicker">{user.role.name}</p>
      <h1>{user.name}</h1>
      <QueryNote saved={query.saved} error={query.error} savedText="Account saved." />
      {actor.role === "ADMIN" ? null : (
        <p className="notice">Staff can edit contact details for non-admin accounts. Role changes and deletion are refused.</p>
      )}
      <StateForm action={saveUser} submit="Save account">
        <input type="hidden" name="id" value={user.id} />
        <label className="field">
          <span>Name</span>
          <input name="name" required defaultValue={user.name} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required defaultValue={user.email} />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" defaultValue={user.phone} />
        </label>
        <label className="field">
          <span>Address</span>
          <input name="address" defaultValue={user.address} />
        </label>
        <label className="field">
          <span>New password</span>
          <input name="password" type="password" minLength={8} maxLength={72} />
        </label>
        {actor.role === "ADMIN" ? (
          <label className="field">
            <span>Role</span>
            <select name="roleId" defaultValue={user.roleId}>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <label className="check">
          <input type="checkbox" name="active" defaultChecked={user.active} />
          <span>Active</span>
        </label>
        <label className="check">
          <input type="checkbox" name="notifyOnHeard" defaultChecked={user.notifyOnHeard} />
          <span>Notices when a percent is filed</span>
        </label>
      </StateForm>
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="stack-form">
          <h2>Delete this account</h2>
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>I understand this removes the account and its cards.</span>
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : null}
    </>
  );
}
