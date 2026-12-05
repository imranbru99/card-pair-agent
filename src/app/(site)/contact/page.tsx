import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { publicBrand } from "@/lib/settings";
import { sendMessage } from "@/server/contact-actions";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Card Pair desk at Harbour Lane. Messages stay on this install. No email is sent.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const brand = await publicBrand();
  return (
    <>
      <p className="kicker">Contact</p>
      <h1>Write to the desk</h1>
      <p className="lede">
        {brand.deskName} reads messages saved on this install. Nothing is emailed. The support address on the settings page is {brand.supportEmail}.
      </p>
      <QueryNote saved={query.saved} savedText="The desk has your message." />
      <StateForm action={sendMessage} submit="Send the message">
        <label className="field">
          <span>Name</span>
          <input name="name" required maxLength={80} autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required maxLength={160} autoComplete="email" />
        </label>
        <label className="field">
          <span>Subject</span>
          <input name="subject" required maxLength={140} />
        </label>
        <label className="field">
          <span>Message</span>
          <textarea name="message" required minLength={8} maxLength={4000} />
        </label>
      </StateForm>
      <p>Post: 12 Harbour Lane, Bristol. Imran Ahmed keeps the product contact on the project readme.</p>
    </>
  );
}
