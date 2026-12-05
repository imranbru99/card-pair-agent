import type { Metadata } from "next";
import { QueryNote } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { enqueueHeardJob, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Jobs", description: "Queue and run HEARD_PCT on Card Pair." };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } });
  const extra =
    query.processed !== undefined
      ? `Processed ${query.processed}. Completed ${query.completed || "0"}. Failed ${query.failed || "0"}.`
      : undefined;
  return (
    <>
      <p className="kicker">Jobs</p>
      <h1>HEARD_PCT queue</h1>
      <QueryNote saved={query.saved} error={query.error} savedText="Job queue updated." extra={extra} />
      <p className="lede">
        The button runs due jobs now. You can also run <code>npm run jobs</code> from the project. There is no Redis worker.
      </p>
      <div className="actions">
        <form action={processJobs}>
          <button className="btn" type="submit">
            Run due jobs
          </button>
        </form>
        <form action={enqueueHeardJob}>
          <button className="btn btn-ghost" type="submit">
            Queue HEARD_PCT for open cards
          </button>
        </form>
      </div>
      <form action={enqueueHeardJob} className="stack-form">
        <input type="hidden" name="scope" value="one" />
        <label className="field">
          <span>Or queue one card by id</span>
          <input name="cardId" placeholder="Card id" />
        </label>
        <button className="btn btn-ghost" type="submit">
          Queue one card
        </button>
      </form>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Status</th>
              <th>When</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <a href={`/admin/jobs/${job.id}`}>{job.type}</a>
                </td>
                <td>{job.status}</td>
                <td>{formatWhen(job.createdAt)}</td>
                <td>{job.createdBy?.email || "System"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
