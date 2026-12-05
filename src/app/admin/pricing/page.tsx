import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { StateForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Prices", description: "Listed Card Pair prices. This install does not take payment." };

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <p className="kicker">Prices</p>
      <h1>Listed plans</h1>
      <QueryNote saved={query.saved} savedText="Plans updated." />
      <p className="lede">These figures appear on the public pricing page. There is no checkout.</p>
      {plans.map((plan) => (
        <StateForm key={plan.id} action={savePlan} submit={`Save ${plan.name}`}>
          <input type="hidden" name="id" value={plan.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={plan.name} required />
          </label>
          <label className="field">
            <span>Price</span>
            <input name="price" defaultValue={plan.price} required />
          </label>
          <label className="field">
            <span>Period</span>
            <input name="period" defaultValue={plan.period} required />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={plan.description} required />
          </label>
          <label className="field">
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={plan.features} required />
          </label>
          <label className="field">
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            <span>Highlighted</span>
          </label>
        </StateForm>
      ))}
      <h2>Add a plan</h2>
      <StateForm action={savePlan} submit="Add plan">
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Price</span>
          <input name="price" required placeholder="£0" />
        </label>
        <label className="field">
          <span>Period</span>
          <input name="period" required defaultValue="each month" />
        </label>
        <label className="field">
          <span>Description</span>
          <textarea name="description" required />
        </label>
        <label className="field">
          <span>Features, one per line</span>
          <textarea name="features" required />
        </label>
        <label className="field">
          <span>Sort</span>
          <input name="sortOrder" type="number" defaultValue={plans.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="highlighted" />
          <span>Highlighted</span>
        </label>
      </StateForm>
    </>
  );
}
