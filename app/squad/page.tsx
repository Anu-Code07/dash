import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CAT, nowMs } from "@/lib/catalog";
import { listJobs, myApplications, wrapped } from "@/lib/db";
import { GENZ_PHOTOS } from "@/lib/photos";
import { getSid } from "@/lib/session";
import type { CatKey } from "@/lib/types";
import { CatIcon, Icon } from "@/components/Icons";
import { ShareButton } from "@/components/ShareButton";
import { SquadBrowser } from "@/components/SquadBrowser";

export const metadata: Metadata = { title: "Dash Squad: gigs with your friends" };

const PILLARS = [
  { t: "Paid today", d: "Straight to UPI the same night. Not month-end.", c: "var(--lime)", i: "bolt" as const },
  { t: "Fits your timetable", d: "Tell us when you're free. Only see shifts that fit.", c: "var(--yellow)", i: "clock" as const },
  { t: "Bring your squad", d: "Apply as 3–5 friends. Nobody shows up alone.", c: "var(--pink)", i: "people" as const },
  { t: "Proof that's shareable", d: "Every gig drops a badge on your Wrapped card.", c: "var(--purple)", i: "star" as const },
  { t: "Cooler work", d: "Fests, concerts, brand drops, reels. Not just kitchens.", c: "var(--text)", i: "spark" as const },
];

const POLAROIDS = [
  { p: GENZ_PHOTOS.crowd, cap: "Concert ushers · ₹1,100" },
  { p: GENZ_PHOTOS.festival, cap: "Fest crew · ₹1,200/day" },
  { p: GENZ_PHOTOS.stage, cap: "Stage crew squad" },
  { p: GENZ_PHOTOS.band, cap: "Gig night, paid tonight" },
];

const TAPE = "SQUAD UP ✦ PAID TO UPI TONIGHT ✦ FESTS ✦ CONCERTS ✦ REELS FOR SHOPS ✦ NO CV ✦ VIBES INCLUDED ✦ ";

/** Badges you can earn; lit when you've been hired in that category. */
const BADGES: { cat: CatKey; name: string }[] = [
  { cat: "events", name: "Fest crew" },
  { cat: "creator", name: "Creator" },
  { cat: "cafe", name: "Barista" },
  { cat: "supermart", name: "Floor pro" },
  { cat: "restaurant", name: "Kitchen crew" },
  { cat: "salon", name: "Glow-up" },
];

export default async function SquadPage() {
  const sid = await getSid();
  const [jobs, mine, w] = await Promise.all([listJobs(), sid ? myApplications(sid) : [], sid ? wrapped(sid) : null]);
  const genz = jobs.filter((j) => j.mode);
  const xp = w ? w.applied * 10 + w.hired * 50 + w.squads * 20 : 0;
  const level = Math.floor(xp / 100) + 1;
  const toNext = 100 - (xp % 100);
  const shareText = `My Dash Wrapped: ${w?.hired ?? 0} gigs, ${w?.squads ?? 0} squad shifts, level ${level}. Find gigs with your squad on Dash ⚡`;

  return (
    <main style={{ display: "contents" }}>
      {/* ── hero ── */}
      <section className="sq-hero">
        <Image src={GENZ_PHOTOS.hero.src} alt="" fill sizes="100vw" loading="eager" className="sq-hero-img" />
        <div className="sq-hero-shade" />
        <div className="sq-hero-inner stagger">
          <span className="chip" style={{ alignSelf: "flex-start" }}><span className="live-dot" /> DASH SQUAD · for Gen Z</span>
          <h1 className="display sq-big">
            Work with
            <br />
            <span className="sq-pill">your squad.</span>
          </h1>
          <p className="lead" style={{ color: "#f4f6ee" }}>
            Fest crews, concert ushers, sale-week teams and reels for local shops. <b>Apply with friends, get paid to UPI tonight.</b>
          </p>
          <div className="cta-row">
            <a href="#gigs" className="btn lime">Find squad gigs <Icon name="arrow" /></a>
            <a href="#wrapped" className="btn pink">My Wrapped</a>
          </div>
        </div>
        <a className="credit pixel" href={GENZ_PHOTOS.hero.href} target="_blank" rel="noreferrer">{GENZ_PHOTOS.hero.credit}</a>
        <div className="sq-sticker s-a float">₹1,200 tonight 💸</div>
        <div className="sq-sticker s-b float">squad of 4 ✓</div>
        <div className="sq-sticker s-c float">free fest pass 🎟️</div>
      </section>

      <div className="tape display" aria-hidden="true"><span>{TAPE.repeat(6)}</span></div>

      {/* ── 5 pillars ── */}
      <section style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="sec-head">
          <div>
            <div className="pixel kicker">Why it hits different</div>
            <h2 className="display">Side work, <em>but fun</em></h2>
          </div>
        </div>
        <div className="sq-pillars reveal">
          {PILLARS.map((p) => (
            <div key={p.t} className="sq-pillar" style={{ background: p.c }}>
              <span className="sq-pillar-ico"><Icon name={p.i} size={26} /></span>
              <h3 className="display">{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── polaroid wall ── */}
      <section className="sq-wall" aria-label="Where Dash Squad works">
        <h2 className="display sq-wall-title">This could be your <em>shift</em> tonight</h2>
        <div className="sq-polaroids">
          {POLAROIDS.map(({ p, cap }, i) => (
            <figure key={p.src} className="polaroid sq-pol" style={{ "--r": `${[-6, 4, -3, 7][i]}deg` } as React.CSSProperties}>
              <div className="sq-pol-img"><Image src={p.src} alt={p.alt} fill sizes="(max-width: 700px) 70vw, 300px" /></div>
              <figcaption className="pixel">{cap}</figcaption>
              <a className="sq-credit" href={p.href} target="_blank" rel="noreferrer">{p.credit}</a>
            </figure>
          ))}
        </div>
      </section>

      {/* ── gigs ── */}
      <section id="gigs" style={{ display: "flex", flexDirection: "column", gap: 20, scrollMarginTop: 20 }}>
        <div className="sec-head">
          <div>
            <div className="pixel kicker">Squad shifts + creator gigs</div>
            <h2 className="display">Pick a <em>gig</em></h2>
          </div>
        </div>
        <SquadBrowser jobs={genz} applied={mine.map((m) => m.app.jobId)} now={nowMs()} />
      </section>

      {/* ── wrapped ── */}
      <section id="wrapped" className="sq-wrapped" style={{ scrollMarginTop: 20 }}>
        <div className="sq-wr-head">
          <div className="pixel">YOUR DASH WRAPPED · 2026</div>
          <h2 className="display">{w?.profile ? `${w.profile.name.split(" ")[0]}'s year` : "Your year at work"}</h2>
        </div>
        <div className="sq-wr-grid">
          <div className="sq-wr-big" style={{ background: "var(--lime)" }}>
            <span className="pixel">Level</span>
            <b className="display">{level}</b>
            <div className="sq-xp" role="img" aria-label={`${xp} XP, ${toNext} to next level`}><i style={{ width: `${100 - toNext}%` }} /></div>
            <span className="pixel">{xp} XP · {toNext} to level {level + 1}</span>
          </div>
          <div className="sq-wr-stat" style={{ background: "var(--yellow)" }}><b className="display">{w?.applied ?? 0}</b><span className="pixel">gigs applied</span></div>
          <div className="sq-wr-stat" style={{ background: "var(--pink)" }}><b className="display">{w?.hired ?? 0}</b><span className="pixel">times hired</span></div>
          <div className="sq-wr-stat" style={{ background: "var(--text)" }}><b className="display">{w?.squads ?? 0}</b><span className="pixel">squad shifts</span></div>
        </div>
        <div>
          <div className="pixel" style={{ marginBottom: 10 }}>Badges {w?.hired ? "" : "· get hired to unlock"}</div>
          <div className="sq-badges">
            {BADGES.map((b) => {
              const n = w?.byCat[b.cat] ?? 0;
              return (
                <div key={b.cat} className={`sq-badge ${n ? "on" : ""}`} style={{ "--c": CAT[b.cat].color } as React.CSSProperties}>
                  <span className="orb"><CatIcon cat={b.cat} size={34} /></span>
                  <span className="pixel">{b.name}{n ? ` ×${n}` : ""}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="cta-row">
          <ShareButton text={shareText} />
          {!w?.profile && <Link href="/me" className="btn ghost small">Make your profile</Link>}
        </div>
      </section>
    </main>
  );
}
