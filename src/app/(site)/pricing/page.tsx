import type { Metadata } from "next";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Listed Card Pair plans for a solo desk, a class shelf, and a school lane. This install does not take payment.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <p className="kicker">Pricing</p>
      <h1>Listed prices, no checkout</h1>
      <p className="lede">
        The figures below are the prices the desk publishes. This install does not charge a card, open a checkout, or send a receipt. If you want a class shelf, write from the contact page.
      </p>
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="price" key={plan.id}>
            <h2>{plan.name}</h2>
            <p className="cost">
              {plan.price} <span className="muted">{plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p>
        <a className="btn" href="/contact">
          Ask the desk
        </a>
      </p>
    </>
  );
}
