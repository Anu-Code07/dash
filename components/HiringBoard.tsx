import Link from "next/link";
import { setStatusAction, toggleJobAction } from "@/app/actions";
import { CAT, formatPay, timeAgo } from "@/lib/catalog";
import type { employerBoard } from "@/lib/db";
import type { AppStatus } from "@/lib/types";
import { CatOrb } from "./JobCard";
import { WhatsAppButton } from "./WhatsAppButton";

const AVATAR = ["var(--lime)", "var(--yellow)", "var(--pink)", "var(--purple)"];
const NEXT: Record<AppStatus, { to: AppStatus; label: string; go?: boolean }[]> = {
  applied: [{ to: "shortlisted", label: "Shortlist", go: true }, { to: "rejected", label: "Pass" }],
  shortlisted: [{ to: "hired", label: "Hire!", go: true }, { to: "rejected", label: "Pass" }],
  hired: [{ to: "shortlisted", label: "Undo hire" }],
  rejected: [{ to: "applied", label: "Reconsider" }],
};

type Board = Awaited<ReturnType<typeof employerBoard>>;

/**
 * The employer's shifts and applicants. `auth` says who is acting:
 * this browser session (default), ops posting for a business, or the owner's manage link.
 */
export function HiringBoard({ board, auth = {}, origin }: { board: Board; auth?: { bizId?: string; bizKey?: string }; origin: string }) {
  const Auth = () => (
    <>
      {auth.bizId && <input type="hidden" name="bizId" value={auth.bizId} />}
      {auth.bizKey && <input type="hidden" name="bizKey" value={auth.bizKey} />}
    </>
  );
  return (
    <>
          <h2 className="display" style={{ fontSize: 30, textTransform: "uppercase" }}>Your shifts</h2>
          {board.length === 0 ? (
            <div className="card empty">
              <h3 className="display" style={{ fontSize: 24 }}>No shifts posted yet</h3>
              <p className="muted">Post your first one. It&apos;s free, and nearby workers see it right away.</p>
            </div>
          ) : (
            <div className="list stagger">
              {board.map(({ job, applicants }) => (
                <section key={job.id} className="card board-job">
                  <div className="head">
                    <CatOrb cat={job.category} size={48} />
                    <div>
                      <Link href={`/jobs/${job.id}`} style={{ color: "var(--text)", fontWeight: 700, textDecoration: "none" }}>{job.title}</Link>
                      <div className="muted small">{CAT[job.category].name} · {formatPay(job.pay, job.payUnit)} · {job.area} · posted {timeAgo(job.postedAt)}</div>
                    </div>
                    <WhatsAppButton small text={`Hiring now: ${job.title} at ${job.employer}, ${job.area}. ${formatPay(job.pay, job.payUnit)}. Apply in 30 seconds on Dash: ${origin}/jobs/${job.id}`} />
                    <form action={toggleJobAction}>
                      <Auth />
                      <input type="hidden" name="jobId" value={job.id} />
                      <input type="hidden" name="open" value={job.open ? "0" : "1"} />
                      <button className={`mini-btn ${job.open ? "" : "go"}`}>{job.open ? "Close shift" : "Reopen"}</button>
                    </form>
                  </div>
                  {!job.open && <span className="st rejected" style={{ alignSelf: "flex-start" }}>CLOSED</span>}

                  {applicants.length === 0 ? (
                    <p className="pixel muted" style={{ margin: 0 }}>No applicants yet. Share it on WhatsApp to get the first few.</p>
                  ) : (
                    applicants.map(({ app, profile }, i) => (
                      <div key={app.id} className="applicant">
                        <div className="top">
                          <span className="avatar" style={{ background: AVATAR[i % AVATAR.length], color: "var(--ink)" }}>{profile?.name[0] ?? "?"}</span>
                          <div>
                            <b>{profile?.name ?? "Unknown"}</b>
                            <div className="muted small">
                              {profile && <a href={`tel:+91${profile.phone}`}>{profile.phone}</a>}
                              {profile?.area ? ` · ${profile.area}` : ""} · start {app.slot.toLowerCase()} · {timeAgo(app.createdAt)}
                            </div>
                          </div>
                          <span className={`st ${app.status}`}>{app.status.toUpperCase()}</span>
                        </div>
                        {(profile?.skills.length || profile?.languages.length) ? (
                          <div className="tags">
                            {profile.skills.map((s) => <span key={s} className="tag">{CAT[s].name}</span>)}
                            {profile.languages.map((l) => <span key={l} className="tag">{l}</span>)}
                          </div>
                        ) : null}
                        {app.squad && (
                          <p className="small" style={{ margin: 0 }}>
                            <b>Squad &ldquo;{app.squad.name}&rdquo;</b> · {app.squad.members.length + 1} people: {profile?.name.split(" ")[0] ?? "lead"}, {app.squad.members.join(", ")}
                          </p>
                        )}
                        {app.portfolio && (
                          <p className="small" style={{ margin: 0 }}>
                            Portfolio:{" "}
                            {/^https?:\/\//i.test(app.portfolio) ? (
                              <a href={app.portfolio} target="_blank" rel="noopener noreferrer nofollow">{app.portfolio}</a>
                            ) : (
                              <a href={`https://instagram.com/${app.portfolio.slice(1)}`} target="_blank" rel="noopener noreferrer nofollow">{app.portfolio}</a>
                            )}
                          </p>
                        )}
                        {app.note && <p className="small" style={{ margin: 0 }}>&ldquo;{app.note}&rdquo;</p>}
                        <div className="acts">
                          {NEXT[app.status].map((n) => (
                            <form key={n.to} action={setStatusAction}>
                              <Auth />
                              <input type="hidden" name="appId" value={app.id} />
                              <input type="hidden" name="status" value={n.to} />
                              <button className={`mini-btn ${n.go ? "go" : ""}`}>{n.label}</button>
                            </form>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </section>
              ))}
            </div>
          )}
    </>
  );
}
