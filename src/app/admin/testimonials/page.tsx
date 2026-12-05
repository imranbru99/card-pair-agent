import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Quotes", description: "Quotes shown on the Card Pair home page." };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <p className="kicker">Quotes</p>
      <h1>Home page notes</h1>
      <QueryNote saved={query.saved} savedText="Quotes updated." />
      <ul className="stack-list">
        {quotes.map((quote) => (
          <li key={quote.id}>
            <article>
              <p>“{quote.quote}”</p>
              <p>
                {quote.name}, {quote.role} · {quote.published ? "Shown" : "Hidden"}
              </p>
              <form action={deleteTestimonial}>
                <input type="hidden" name="id" value={quote.id} />
                <button className="btn btn-danger" type="submit">
                  Remove
                </button>
              </form>
            </article>
          </li>
        ))}
      </ul>
      <h2>Add a quote</h2>
      <StateForm action={saveTestimonial} submit="Save quote">
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Role</span>
          <input name="role" required />
        </label>
        <label className="field">
          <span>Quote</span>
          <textarea name="quote" required minLength={12} maxLength={600} />
        </label>
        <label className="field">
          <span>Sort</span>
          <input name="sortOrder" type="number" defaultValue={quotes.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          <span>Shown on the home page</span>
        </label>
      </StateForm>
    </>
  );
}
