import type { Metadata } from "next";
import { employerBoard } from "@/lib/db";
import { getSid } from "@/lib/session";
import { origin } from "@/lib/url";
import type { AppStatus } from "@/lib/types";
import { HiringBoard } from "@/components/HiringBoard";
import { PostJobForm } from "@/components/PostJobForm";

export const metadata: Metadata = { title: "Hire · Dash" };

export default async function EmployerPage() {
  const sid = await getSid();
  const board = sid ? await employerBoard(sid) : [];
  const all = board.flatMap((b) => b.applicants);
  const n = (s: AppStatus) => all.filter((a) => a.app.status === s).length;

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="page-head">
        <div className="pixel kicker">For businesses</div>
        <h1 className="display">Hire <span>tonight</span></h1>
      </div>
      <div className="layout">
        <div>
          <div className="stats stagger">
            <div className="stat" style={{ background: "var(--lime)" }}><b>{board.filter((b) => b.job.open).length}</b><span>Live shifts</span></div>
            <div className="stat" style={{ background: "var(--yellow)" }}><b>{n("applied")}</b><span>New</span></div>
            <div className="stat" style={{ background: "var(--pink)" }}><b>{n("hired")}</b><span>Hired</span></div>
          </div>

          <h2 className="display" style={{ fontSize: 30, textTransform: "uppercase" }}>Your shifts</h2>
          <HiringBoard board={board} origin={await origin()} />
        </div>
        <div className="side">
          <PostJobForm lastEmployer={board[0]?.job.employer} />
        </div>
      </div>
    </main>
  );
}
