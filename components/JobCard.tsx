import Link from "next/link";
import { CAT, formatPay, timeAgo } from "@/lib/catalog";
import type { Job } from "@/lib/types";
import { CatIcon, Icon } from "./Icons";

export function CatOrb({ cat, size = 56 }: { cat: Job["category"]; size?: number }) {
  return (
    <span className="orb" style={{ background: CAT[cat].color, width: size, height: size }}>
      <CatIcon cat={cat} size={Math.round(size * 0.62)} />
    </span>
  );
}

export function JobCard({ job, applied, now }: { job: Job; applied?: boolean; now: number }) {
  return (
    <Link href={`/jobs/${job.id}`} className="card job">
      <div className="job-top">
        <CatOrb cat={job.category} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <h3>{job.title}</h3>
          <div className="muted small">{job.employer}{job.verified && <span className="verified" title="Verified by Dash"> ✓ Verified</span>}</div>
        </div>
        {applied && <span className="chip tiny">✓ Applied</span>}
      </div>
      <div className="pay display">{formatPay(job.pay, job.payUnit)}</div>
      <div className="tags">
        <span className="tag"><Icon name="pin" size={12} /> {job.area}</span>
        <span className="tag"><Icon name="clock" size={12} /> {job.shift}</span>
        <span className="tag">{job.type}</span>
        {job.mode === "squad" && <span className="tag squad">Squad of {job.squadSize}</span>}
        {job.mode === "creator" && <span className="tag squad">Creator gig</span>}
        {job.slots > 1 && <span className="tag hot">{job.slots} spots</span>}
      </div>
      <div className="job-foot pixel muted">
        <span>{timeAgo(job.postedAt, now)}</span>
        <span className="go">View <Icon name="arrow" size={14} /></span>
      </div>
    </Link>
  );
}
