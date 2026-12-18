import type { Metadata } from "next";
import Link from "next/link";
import { withdrawAction } from "@/app/actions";
import { formatPay, timeAgo } from "@/lib/catalog";
import { getProfile, myApplications } from "@/lib/db";
import { getSid } from "@/lib/session";
import { CatOrb } from "@/components/JobCard";
import { Icon } from "@/components/Icons";
import { ProfileForm } from "@/components/ProfileForm";
import { StatusTrack } from "@/components/StatusTrack";

export const metadata: Metadata = { title: "Me · Dash" };

export default async function MePage() {
  const sid = await getSid();
  const [profile, apps] = sid ? await Promise.all([getProfile(sid), myApplications(sid)]) : [null, []];
  const count = (s: string) => apps.filter((a) => a.app.status === s).length;

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="page-head">
        <div className="pixel kicker">Worker</div>
        <h1 className="display">Hey{profile ? `, ${profile.name.split(" ")[0]}` : ""} <span>👋</span></h1>
      </div>
      <div className="layout">
        <div>
          <div className="stats stagger">
            <div className="stat" style={{ background: "var(--lime)" }}><b>{apps.length}</b><span>Applied</span></div>
            <div className="stat" style={{ background: "var(--yellow)" }}><b>{count("shortlisted")}</b><span>Shortlisted</span></div>
            <div className="stat" style={{ background: "var(--pink)" }}><b>{count("hired")}</b><span>Hired</span></div>
          </div>

          <h2 className="display" style={{ fontSize: 30, textTransform: "uppercase" }}>My applications</h2>
          {apps.length === 0 ? (
            <div className="card empty">
              <h3 className="display" style={{ fontSize: 24 }}>No applications yet</h3>
              <p className="muted">Shifts near you are waiting. Applying takes 30 seconds.</p>
              <Link href="/jobs" className="btn lime">Find a shift <Icon name="arrow" /></Link>
            </div>
          ) : (
            <div className="list stagger">
              {apps.map(({ app, job }) => (
                <div key={app.id} className="card app-row">
                  <div className="top">
                    {job && <CatOrb cat={job.category} size={48} />}
                    <div>
                      {job ? <Link href={`/jobs/${job.id}`}>{job.title}</Link> : <b>Job removed</b>}
                      <div className="muted small">
                        {job ? `${job.employer} · ${formatPay(job.pay, job.payUnit)} · ` : ""}applied {timeAgo(app.createdAt)} · start {app.slot.toLowerCase()}
                      </div>
                    </div>
                  </div>
                  <StatusTrack status={app.status} />
                  {app.status === "applied" && (
                    <form action={withdrawAction} style={{ alignSelf: "flex-end" }}>
                      <input type="hidden" name="appId" value={app.id} />
                      <button className="linkbtn">Withdraw</button>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="side">
          <ProfileForm profile={profile} />
        </div>
      </div>
    </main>
  );
}
