import Link from "next/link";
import { CATEGORIES, CAT, nowMs } from "@/lib/catalog";
import { listJobs, stats } from "@/lib/db";
import { CatIcon, Icon } from "@/components/Icons";
import { JobCard } from "@/components/JobCard";
import { LiveFeed } from "@/components/LiveFeed";
import { SideGallery, WordReveal, ZoomStory } from "@/components/ScrollStory";

const TAPE = "RESTAURANTS ✦ CAFÉS ✦ HOME HELP ✦ SALONS ✦ SUPERMARTS ✦ ELECTRONICS ✦ SALES ✦ DELIVERY ✦ WAREHOUSE ✦ SECURITY ✦ ";
const TAPE2 = "APPLY IN 30 SECONDS ✦ NO CV NEEDED ✦ PAID SAME DAY ✦ HIRE BY TONIGHT ✦ ";

export default async function Home() {
  const [jobs, s] = await Promise.all([listJobs(), stats()]);
  const now = nowMs();
  const feed = jobs.slice(0, 10).map(({ id, title, employer, category, pay, payUnit, area }) => ({ id, title, employer, category, pay, payUnit, area }));

  return (
    <main style={{ display: "contents" }}>
      {/* ── hero ── */}
      <section className="landing-hero">
        <div className="stagger" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="chip" style={{ alignSelf: "flex-start" }}>
            <span className="live-dot" /> {s.openJobs} shifts open near you
          </span>
          <h1 className="display big">
            Find <span className="l">work</span>
            <br />
            <span className="today">today.</span>
          </h1>
          <p className="lead">
            Dash connects <b>restaurants, cafés, salons, homes, supermarts and stores</b> with people ready to work, by the
            hour, the day or the month. No CV. Just tap apply.
          </p>
          <div className="cta-row">
            <Link href="/jobs" className="btn lime">
              Find a shift <Icon name="arrow" />
            </Link>
            <Link href="/employer" className="btn pink">
              I&apos;m hiring
            </Link>
          </div>
          <div className="proof">
            <div><b>{s.openJobs}</b> open shifts</div>
            <div><b>{s.employers}</b> businesses hiring</div>
            <div><b>30s</b> to apply</div>
          </div>
        </div>

        <div className="stage">
          <div className="blob a" />
          <div className="blob b" />
          <div className="blob c" />
          <div className="sticker s1 float"><span className="orb" style={{ background: "var(--pink)", width: 74, height: 74 }}><CatIcon cat="restaurant" size={46} /></span></div>
          <div className="sticker s2 float"><span className="orb" style={{ background: "var(--lime)", width: 66, height: 66 }}><CatIcon cat="cafe" size={40} /></span></div>
          <div className="sticker s3 float"><span className="orb" style={{ background: "var(--yellow)", width: 70, height: 70 }}><CatIcon cat="salon" size={42} /></span></div>
          <div className="sticker s4 float"><span className="orb" style={{ background: "var(--purple)", width: 62, height: 62 }}><CatIcon cat="supermart" size={38} /></span></div>
          <div className="sticker bubble">Can you start at 6pm? 👋</div>
          <div className="sticker label stamp">₹650 · paid today</div>
          <div className="phone">
            <div className="notch" />
            <div className="phone-head">
              <span className="display">Near you</span>
              <span className="chip tiny"><span className="live-dot" /> LIVE</span>
            </div>
            <LiveFeed jobs={feed} />
            <div className="phone-tabs">
              <span><Icon name="search" /></span>
              <span><Icon name="bag" /></span>
              <span><Icon name="user" /></span>
            </div>
          </div>
        </div>
      </section>

      <div className="tape display" aria-hidden="true"><span>{TAPE.repeat(6)}</span></div>
      <div className="tape pink display" aria-hidden="true"><span>{TAPE2.repeat(8)}</span></div>

      <ZoomStory />

      {/* ── categories ── */}
      <section style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="sec-head">
          <div>
            <div className="pixel kicker">Pick your thing</div>
            <h2 className="display">Every kind of <em>work</em></h2>
          </div>
          <Link href="/jobs" className="btn ghost small">See all shifts <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="cats reveal">
          {CATEGORIES.map((c) => (
            <Link key={c.key} href={`/jobs?cat=${c.key}`} className="cat" style={{ background: c.color }}>
              <span className="n">{s.byCat[c.key] ?? 0} open</span>
              <CatIcon cat={c.key} size={64} />
              <h3>{c.name}</h3>
              <p>{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <SideGallery />

      {/* ── how it works ── */}
      <section className="two-tracks reveal">
        <div className="track-card" style={{ background: "var(--lime)" }}>
          <div className="pixel">For workers</div>
          <h3>Get hired in 3 taps</h3>
          <ol className="steps">
            <li><span className="num">1</span><div><b>Pick a shift nearby</b><span>Filter by area, pay and timing</span></div></li>
            <li><span className="num">2</span><div><b>Tap apply</b><span>Just your name and phone. No CV.</span></div></li>
            <li><span className="num">3</span><div><b>Show up, get paid</b><span>Track Applied → Shortlisted → Hired</span></div></li>
          </ol>
        </div>
        <div className="track-card" style={{ background: "var(--yellow)" }}>
          <div className="pixel">For businesses</div>
          <h3>Fill a shift by tonight</h3>
          <ol className="steps">
            <li><span className="num">1</span><div><b>Post in 60 seconds</b><span>Role, pay, shift. Done.</span></div></li>
            <li><span className="num">2</span><div><b>Applicants roll in</b><span>See skills, languages, availability</span></div></li>
            <li><span className="num">3</span><div><b>Shortlist &amp; hire</b><span>One tap, and they hear back instantly</span></div></li>
          </ol>
        </div>
      </section>

      <WordReveal />

      {/* ── fresh jobs ── */}
      <section style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="sec-head">
          <div>
            <div className="pixel kicker">Just posted</div>
            <h2 className="display">Fresh <em>shifts</em></h2>
          </div>
          <Link href="/jobs" className="btn lime small">Browse all {jobs.length} <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="jobgrid three stagger">
          {jobs.slice(0, 6).map((j) => <JobCard key={j.id} job={j} now={now} />)}
        </div>
      </section>

      {/* ── hire band ── */}
      <section className="card hire-band">
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="pixel" style={{ color: "var(--yellow)" }}>Restaurants · salons · stores · homes</div>
          <h2 className="display">Short-staffed? Not for long.</h2>
          <ul className="ticks">
            <li><i><Icon name="check" size={16} /></i> Free to post while we&apos;re in beta</li>
            <li><i><Icon name="check" size={16} /></i> Gig, part-time or full-time roles</li>
            <li><i><Icon name="check" size={16} /></i> Verified phone numbers on every applicant</li>
          </ul>
          <Link href="/employer" className="btn lime" style={{ alignSelf: "flex-start" }}>Post a job free <Icon name="arrow" /></Link>
        </div>
        <div className="applicant-stack" aria-hidden="true">
          {[
            { n: "Priya S.", d: "Barista · Hindi, English", c: "var(--lime)", s: "NEW" },
            { n: "Ravi K.", d: "Kitchen helper · Kannada", c: "var(--yellow)", s: "SHORTLIST" },
            { n: "Asha M.", d: "Billing cashier · Tamil", c: "var(--pink)", s: "HIRED!" },
          ].map((a) => (
            <div key={a.n} className="ap">
              <span className="avatar" style={{ background: a.c }}>{a.n[0]}</span>
              <div className="who"><b>{a.n}</b><span>{a.d}</span></div>
              <span className={`pill ${a.s === "HIRED!" ? "hired" : ""}`}>{a.s}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── final ── */}
      <section className="final">
        <span className="orb wobble" style={{ background: CAT.delivery.color, width: 86, height: 86 }}><CatIcon cat="delivery" size={54} /></span>
        <h2 className="display">Your next shift<br />is <span>one tap</span> away</h2>
        <div className="cta-row" style={{ justifyContent: "center" }}>
          <Link href="/jobs" className="btn lime">Find work <Icon name="arrow" /></Link>
          <Link href="/employer" className="btn purple">Hire people</Link>
        </div>
      </section>

      <footer className="footer pixel muted">
        <span>DASH · prototype · Bengaluru</span>
        <span>Data is stored locally in /data/db.json</span>
      </footer>
    </main>
  );
}
