import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StateForm } from "@/components/forms";
import { safeNext } from "@/lib/validators";
import { login } from "@/server/auth-actions";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Card Pair desk with your Harbour Lane account.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const session = await getSessionUser();
  if (session) redirect("/dashboard");
  const query = await searchParams;
  const next = safeNext(query.next || "/dashboard");
  return (
    <>
      <p className="kicker">Sign in</p>
      <h1>Open your desk</h1>
      <p className="lede">Use the account the admin gave you. This install includes three demo seats.</p>
      <StateForm action={login} submit="Sign in">
        <input type="hidden" name="next" value={next} />
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="current-password" required minLength={8} />
        </label>
      </StateForm>
      <ul>
        <li>Admin: admin@cardpair.test / Admin12345!</li>
        <li>Staff: staff@cardpair.test / Staff12345!</li>
        <li>Learner: user@cardpair.test / User12345!</li>
      </ul>
      <p>
        New here? <a href="/register">Open a learner desk</a>.
      </p>
    </>
  );
}
