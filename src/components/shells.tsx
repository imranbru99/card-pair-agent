import { logout } from "@/server/auth-actions";
import type { SessionUser } from "@/lib/types";
import { ThemeToggle } from "@/components/theme-toggle";

const siteLinks = [
  ["/flashcard", "The card"],
  ["/phrases", "Phrases"],
  ["/marks", "Marks"],
  ["/percent", "Percent"],
  ["/blog", "Journal"],
  ["/pricing", "Pricing"],
  ["/faq", "Questions"],
];

const deskLinks = [
  ["/dashboard", "Today"],
  ["/cards", "Cards"],
  ["/cards/new", "New card"],
  ["/flips", "Flips"],
  ["/filings", "Filings"],
  ["/notifications", "Notices"],
  ["/export", "CSV"],
  ["/guide", "Guide"],
  ["/profile", "Profile"],
  ["/settings", "Settings"],
];

const adminLinks = [
  ["/admin", "Overview"],
  ["/admin/cards", "Cards"],
  ["/admin/flips", "Flips"],
  ["/admin/filings", "Filings"],
  ["/admin/users", "Accounts"],
  ["/admin/roles", "Roles"],
  ["/admin/jobs", "Jobs"],
  ["/admin/blog", "Journal"],
  ["/admin/contacts", "Messages"],
  ["/admin/settings", "Settings"],
  ["/admin/audit", "Audit"],
  ["/admin/export", "CSV"],
];

function Mark() {
  return (
    <span className="pair-mark" aria-hidden="true">
      <i />
      <i />
    </span>
  );
}

function Nav({ links, path }: { links: string[][]; path: string }) {
  const ranked = [...links].sort((a, b) => b[0].length - a[0].length);
  const active = ranked.find(([href]) => path === href || path.startsWith(`${href}/`))?.[0] ?? "";
  return (
    <nav className="nav" aria-label="Sections">
      {links.map(([href, label]) => (
        <a key={href} href={href} aria-current={href === active ? "page" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function SiteShell({ children, path }: { children: React.ReactNode; path: string }) {
  return (
    <>
      <header className="deskbar">
        <div className="deskbar-row wrap-wide">
          <a className="brand" href="/">
            <Mark />
            <strong>Card Pair</strong>
          </a>
          <Nav links={siteLinks} path={path} />
          <div className="cluster">
            <ThemeToggle />
            <a className="btn btn-ghost" href="/login">
              Sign in
            </a>
            <a className="btn" href="/register">
              Open a desk
            </a>
          </div>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="wrap-wide">
          <p>Card Pair keeps a phrase on a cream flashcard and a phonetic hint on a navy line. The desk does not listen.</p>
          <nav aria-label="Footer">
            <a href="/about">About</a>
            <a href="/features">Features</a>
            <a href="/sample">Sample</a>
            <a href="/plain">Plain words</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="/accessibility">Accessibility</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export function DeskShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  return (
    <>
      <header className="deskbar">
        <div className="deskbar-row wrap-wide">
          <a className="brand" href="/dashboard">
            <Mark />
            <strong>Card Pair</strong>
          </a>
          <Nav links={deskLinks} path={path} />
          <div className="cluster">
            {user.role === "ADMIN" || user.role === "STAFF" ? (
              <a className="btn btn-ghost" href="/admin">
                Admin
              </a>
            ) : null}
            <ThemeToggle />
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="wrap-wide">
          <p>
            Signed in as {user.name} ({user.role}). Marks are Heard or Again. There is no microphone on this desk.
          </p>
        </div>
      </footer>
    </>
  );
}

export function AdminShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  return (
    <>
      <header className="deskbar">
        <div className="deskbar-row wrap-wide">
          <a className="brand" href="/admin">
            <Mark />
            <strong>Card Pair</strong>
          </a>
          <Nav links={adminLinks} path={path} />
          <div className="cluster">
            <a className="btn btn-ghost" href="/dashboard">
              Desk
            </a>
            <ThemeToggle />
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="wrap-wide">
          <p>
            {user.name} · {user.role}. Staff can add cards. Staff cannot edit roles or delete accounts.
          </p>
        </div>
      </footer>
    </>
  );
}
