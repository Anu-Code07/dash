import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAT, formatPay, timeAgo } from "@/lib/catalog";
import { findApplication, getJob, getProfile } from "@/lib/db";
import { getSid } from "@/lib/session";
import { ApplyForm } from "@/components/ApplyForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { origin } from "@/lib/url";
import { CatIcon, Icon } from "@/components/Icons";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await getJob((await params).id);
  return { title: job ? `${job.title} · ${job.employer} · Dash` : "Job not found · Dash" };
}

export default async function JobPage({ params }: Props) {
  const { id } = await params;
  const job = await getJob(id);
  if (!job) notFound();
  const sid = await getSid();
  const [app, profile] = sid ? await Promise.all([findApplication(sid, id), getProfile(sid)]) : [null, null];
  const c = CAT[job.category];

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Link href="/jobs" className="backlink"><Icon name="back" size={18} /> All shifts</Link>
      <div className="layout">
        <div className="stagger">
          <section className="hero job-hero" style={{ background: c.color }}>
            <span className="big-ico" aria-hidden="true"><CatIcon cat={job.category} size={160} /></span>
            <div className="pixel">{c.name} · {timeAgo(job.postedAt)}</div>
            <h1 className="display" style={{ marginTop: 8 }}>{job.title}</h1>
            <div className="emp">{job.employer}{job.verified && <span className="verified-pill">✓ Verified</span>}</div>
            <div className="display pay-big">{formatPay(job.pay, job.payUnit)}</div>
          </section>

          <WhatsAppButton text={`${job.title} at ${job.employer}, ${job.area}: ${formatPay(job.pay, job.payUnit)}. Apply in 30 seconds on Dash: ${await origin()}/jobs/${job.id}`} label="Send to a friend" />
          <div className="facts">
            <div className="fact"><span className="pixel">Where</span><b>{job.area}</b></div>
            <div className="fact"><span className="pixel">Shift</span><b>{job.shift}</b></div>
            <div className="fact"><span className="pixel">Type</span><b>{job.type}</b></div>
            <div className="fact"><span className="pixel">Spots</span><b>{job.slots} open</b></div>
          </div>

          <section className="card">
            <h2>About the job</h2>
            <p>{job.about}</p>
          </section>
          {job.requirements.length > 0 && (
            <section className="card">
              <h2>What you need</h2>
              <ul className="bul">{job.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
            </section>
          )}
          {job.perks.length > 0 && (
            <section className="card">
              <h2>Perks</h2>
              <ul className="bul pink">{job.perks.map((r) => <li key={r}>{r}</li>)}</ul>
            </section>
          )}
        </div>

        <div className="side">
          <ApplyForm jobId={job.id} profile={profile} status={app?.status ?? null} own={!!sid && job.ownerId === sid} open={job.open} mode={job.mode} squadSize={job.squadSize} />
        </div>
      </div>
    </main>
  );
}
