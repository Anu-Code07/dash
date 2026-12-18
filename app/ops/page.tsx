import type { Metadata } from "next";
import Link from "next/link";
import { opsLogoutAction, verifyBusinessAction } from "@/app/actions";
import { CAT, formatPay, timeAgo } from "@/lib/catalog";
import { opsOverview } from "@/lib/db";
import { isOps } from "@/lib/ops";
import { origin } from "@/lib/url";
import { CatOrb } from "@/components/JobCard";
import { AddBusiness, OpsLogin } from "@/components/OpsForms";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = { title: "Ops · Dash", robots: { index: false } };

export default async function OpsPage() {
  if (!(await isOps())) {
    return (
      <main style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
        <div className="page-head"><div className="pixel kicker">Internal</div><h1 className="display">Ops <span>panel</span></h1></div>
        <OpsLogin />
      </main>
    );
  }

  const o = await opsOverview();
  const base = await origin();

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="sec-head">
        <div className="page-head"><div className="pixel kicker">Internal · sourcing</div><h1 className="display">Ops <span>panel</span></h1></div>
        <form action={opsLogoutAction}><button className="mini-btn">Log out</button></form>
      </div>

      {/* the numbers that say if it's working */}
      <div className="ops-stats stagger">
        <div className="stat" style={{ background: "var(--lime)" }}><b>{o.fillRate}%</b><span>Shifts filled</span></div>
        <div className="stat" style={{ background: "var(--yellow)" }}><b>{o.avgApplicants}</b><span>Applicants / open shift</span></div>
        <div className="stat" style={{ background: "var(--pink)" }}><b>{o.medianFirstApplyMins === null ? "—" : `${o.medianFirstApplyMins}m`}</b><span>To first applicant</span></div>
        <div className="stat" style={{ background: "var(--text)" }}><b>{o.businesses.length}</b><span>Businesses onboarded</span></div>
        <div className="stat" style={{ background: "var(--purple)", color: "#fff" }}><b>{o.openJobs}</b><span>Open shifts</span></div>
      </div>

      <div className="layout">
        <div>
          <h2 className="display ops-h">Needs attention <span className="badge">{o.needsAttention.length}</span></h2>
          <p className="muted small" style={{ margin: 0 }}>Open shifts with zero applicants after 3 hours. Push them to worker WhatsApp groups.</p>
          {o.needsAttention.length === 0 ? (
            <div className="card pixel muted">All clear. Every open shift has applicants.</div>
          ) : (
            <div className="list">
              {o.needsAttention.slice(0, 8).map((j) => (
                <div key={j.id} className="card ops-row">
                  <CatOrb cat={j.category} size={44} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link href={`/jobs/${j.id}`} className="ops-link">{j.title}</Link>
                    <div className="muted small">{j.employer} · {formatPay(j.pay, j.payUnit)} · {j.area} · {timeAgo(j.postedAt)}</div>
                  </div>
                  <WhatsAppButton small label="Push" text={`🔥 ${j.title} at ${j.employer}, ${j.area}. ${formatPay(j.pay, j.payUnit)}. Apply in 30s: ${base}/jobs/${j.id}`} />
                </div>
              ))}
            </div>
          )}

          <h2 className="display ops-h">Businesses</h2>
          {o.businesses.length === 0 ? (
            <div className="card pixel muted">No businesses yet. Add the first one you visit →</div>
          ) : (
            <div className="list">
              {o.businesses.map(({ biz, jobs, openJobs, applicants, hired }) => (
                <section key={biz.id} className="card ops-biz">
                  <div className="ops-row">
                    <CatOrb cat={biz.category} size={48} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <b>{biz.name}</b> {biz.verified && <span className="verified-pill">✓ Verified</span>}
                      <div className="muted small">{CAT[biz.category].name} · {biz.area} · <a href={`tel:+91${biz.phone}`}>{biz.phone}</a> · added {timeAgo(biz.createdAt)}</div>
                    </div>
                    <form action={verifyBusinessAction}>
                      <input type="hidden" name="bizId" value={biz.id} />
                      <input type="hidden" name="verified" value={biz.verified ? "0" : "1"} />
                      <button className={`mini-btn ${biz.verified ? "" : "go"}`}>{biz.verified ? "Unverify" : "Mark verified"}</button>
                    </form>
                  </div>
                  <div className="tags">
                    <span className="tag">{jobs} shifts · {openJobs} open</span>
                    <span className="tag">{applicants} applicants</span>
                    <span className={`tag ${hired ? "hot" : ""}`}>{hired} hired</span>
                  </div>
                  <div className="acts">
                    <Link href={`/ops/biz/${biz.id}`} className="mini-btn go">Post shift / manage</Link>
                    <WhatsAppButton small phone={biz.phone} label="Send owner their link"
                      text={`Hi ${biz.name}! Your shifts are live on Dash. See applicants and hire here (no login needed): ${base}/b/${biz.key}`} />
                    <Link href={`/poster/${biz.id}`} className="mini-btn" target="_blank">QR poster</Link>
                    <Link href={`/biz/${biz.id}`} className="mini-btn">Public page</Link>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
        <div className="side">
          <AddBusiness />
        </div>
      </div>
    </main>
  );
}
