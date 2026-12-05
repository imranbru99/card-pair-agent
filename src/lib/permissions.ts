export const PERMISSIONS = [
  {
    key: "cards.read.own",
    name: "Read own cards",
    description: "View phrase cards on the signed-in account, including the phonetic hint and the filed percent.",
  },
  {
    key: "cards.write.own",
    name: "Write own cards",
    description: "Add a phrase and a phonetic hint for yourself, and mark a flip heard or again.",
  },
  {
    key: "cards.read.all",
    name: "Read every card",
    description: "View every phrase card on this Card Pair install.",
  },
  {
    key: "cards.write.all",
    name: "Write every card",
    description: "Add and edit phrase cards for any learner. This does not change a role or delete an account.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit account details",
    description: "Create accounts and update names and contact details. Role changes stay with admins.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account. Admin server actions only. Staff actions refuse this.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change role descriptions and permissions. Admin server actions only. Staff actions refuse this.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the HEARD_PCT queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due HEARD_PCT jobs and queue a filing pass.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change desk settings, including the heardEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit listed prices, quotes, and the mark register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail. Phrase text is not copied into the trail.",
  },
  {
    key: "export.cards",
    name: "Export cards",
    description: "Download a CSV of every phrase card, flip, and filing line.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["cards.read.own", "cards.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isStaffDesk(role: string) {
  return role === "ADMIN" || role === "STAFF";
}
