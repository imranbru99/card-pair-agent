import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StateForm } from "@/components/forms";
import { register } from "@/server/auth-actions";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Register",
  description: "Open a Card Pair learner account and add your first phrase card.",
};

export default async function RegisterPage() {
  const session = await getSessionUser();
  if (session) redirect("/dashboard");
  return (
    <>
      <p className="kicker">Register</p>
      <h1>Open a learner desk</h1>
      <p className="lede">
        A new account is a USER. You can add your own phrases and mark flips. Admin tools stay with admin and staff.
      </p>
      <StateForm action={register} submit="Create the account">
        <label className="field">
          <span>Name</span>
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
        </label>
      </StateForm>
    </>
  );
}
