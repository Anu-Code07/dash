import type { Metadata } from "next";
import { CATEGORIES, nowMs } from "@/lib/catalog";
import { listJobs, myApplications } from "@/lib/db";
import { getSid } from "@/lib/session";
import type { CatKey } from "@/lib/types";
import { JobsBrowser } from "@/components/JobsBrowser";

export const metadata: Metadata = { title: "Find work · Dash" };

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const sid = await getSid();
  const [jobs, mine] = await Promise.all([listJobs(), sid ? myApplications(sid) : []]);
  const initialCat = CATEGORIES.some((c) => c.key === cat) ? (cat as CatKey) : null;

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="page-head">
        <div className="pixel kicker">Bengaluru · {jobs.length} open</div>
        <h1 className="display">Find <span>work</span></h1>
      </div>
      <JobsBrowser jobs={jobs} applied={mine.map((m) => m.app.jobId)} initialCat={initialCat} now={nowMs()} />
    </main>
  );
}
