import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QueryNote } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Job", description: "A Card Pair HEARD_PCT job." };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <p className="kicker">{job.status}</p>
      <h1>{job.type}</h1>
      <QueryNote saved={query.saved} savedText="Job queued." />
      <dl className="meta">
        <div>
          <dt>Created</dt>
          <dd>{formatWhen(job.createdAt)}</dd>
        </div>
        <div>
          <dt>Run at</dt>
          <dd>{formatWhen(job.runAt)}</dd>
        </div>
        <div>
          <dt>Attempts</dt>
          <dd>{job.attempts}</dd>
        </div>
        <div>
          <dt>By</dt>
          <dd>{job.createdBy?.email || "System"}</dd>
        </div>
      </dl>
      <h2>Payload</h2>
      <pre>{job.payload}</pre>
      {job.result ? (
        <>
          <h2>Result</h2>
          <p>{job.result}</p>
        </>
      ) : null}
      {job.lastError ? (
        <>
          <h2>Error</h2>
          <p className="alert">{job.lastError}</p>
        </>
      ) : null}
      <p>
        <a href="/admin/jobs">Back to jobs</a>
      </p>
    </>
  );
}
