import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QueryNote } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveRole } from "@/server/admin-actions";
import { requireStaffDesk } from "@/server/session";

export const metadata: Metadata = { title: "Edit role", description: "Role description and permissions. Only an admin can save." };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireStaffDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <>
      <p className="kicker">Role</p>
      <h1>{role.name}</h1>
      <QueryNote saved={query.saved} error={query.error} savedText="Role saved." />
      <p>{role.description}</p>
      {actor.role === "ADMIN" ? (
        <form action={saveRole} className="stack-form">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          <fieldset>
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label className="check" key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  <strong>{permission.key}</strong> — {permission.description}
                </span>
              </label>
            ))}
          </fieldset>
          <p className="muted">
            Even if STAFF is given users.delete or roles.write here, the delete and role-save actions still refuse a staff session.
          </p>
          <button className="btn" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <p className="notice">You can read this role. Saving it is refused unless the signed-in role is ADMIN.</p>
      )}
    </>
  );
}
