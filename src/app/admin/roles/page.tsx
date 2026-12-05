import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffDesk } from "@/server/session";

export const metadata: Metadata = { title: "Roles", description: "ADMIN, STAFF, and USER on Card Pair." };

export default async function RolesPage() {
  await requireStaffDesk();
  const roles = await prisma.role.findMany({
    include: { permissions: true, _count: { select: { users: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <p className="kicker">Roles</p>
      <h1>Three seats</h1>
      <p className="lede">
        ADMIN can edit roles and delete accounts. STAFF can add cards and run jobs. The server action refuses role edits and deletions from anyone who is not an admin.
      </p>
      <ul className="stack-list">
        {roles.map((role) => (
          <li key={role.id}>
            <article>
              <h2>
                <a href={`/admin/roles/${role.id}`}>{role.name}</a>
              </h2>
              <p>{role.description}</p>
              <p className="muted">
                {role._count.users} accounts · {role.permissions.length} permissions
              </p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
