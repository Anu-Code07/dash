"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { applyAction } from "@/app/actions";
import type { ActionResult, AppStatus, JobMode, Profile } from "@/lib/types";
import { Confetti } from "./Confetti";
import { Icon } from "./Icons";
import { StatusTrack } from "./StatusTrack";

const SLOTS = ["Today", "Tomorrow", "This week", "Next week"];

export function ApplyForm({ jobId, profile, status, own, open, mode, squadSize = 2 }: { jobId: string; profile: Profile | null; status: AppStatus | null; own: boolean; open: boolean; mode?: JobMode; squadSize?: number }) {
  const [state, action, pending] = useActionState<ActionResult, FormData>(applyAction, null);
  const [note, setNote] = useState("");
  // Controlled so they survive a rejected submit (React resets uncontrolled fields after an action).
  const [members, setMembers] = useState("");
  const [squadName, setSquadName] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const friends = members.split("\n").map((m) => m.trim()).filter(Boolean);
  const burst = state?.ok ? (state.at ?? 1) : 0;

  if (own) {
    return (
      <div className="card apply">
        <h2 className="display">Your post</h2>
        <p className="muted">You posted this shift. Manage applicants from your hiring board.</p>
        <Link href="/employer" className="btn purple">Open hiring board <Icon name="arrow" /></Link>
      </div>
    );
  }

  if (status) {
    return (
      <div className="card apply">
        <Confetti burst={burst} />
        <span className={`applied-stamp ${burst ? "slam" : ""}`}>Applied!</span>
        <p className="muted" style={{ margin: 0 }}>The employer will see your name, phone and skills. You&apos;ll see updates here and in <b>Me</b>.</p>
        <StatusTrack status={status} />
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/jobs" className="btn lime small">Find more shifts</Link>
          <Link href="/me" className="btn ghost small">My applications</Link>
        </div>
      </div>
    );
  }

  if (!open) {
    return (
      <div className="card apply">
        <h2 className="display">Shift closed</h2>
        <p className="muted">This employer isn&apos;t taking applications right now.</p>
        <Link href="/jobs" className="btn lime">See open shifts</Link>
      </div>
    );
  }

  return (
    <form action={action} className="card apply">
      <input type="hidden" name="jobId" value={jobId} />
      <h2 className="display">{mode === "squad" ? "Apply as a squad" : mode === "creator" ? "Pitch yourself" : "Apply in 30s"}</h2>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lbl" style={{ marginBottom: 6 }}>When can you start?</legend>
        <div className="chips">
          {SLOTS.map((s, i) => (
            <label key={s}>
              <input type="radio" name="slot" value={s} defaultChecked={i === 0} /> {s}
            </label>
          ))}
        </div>
      </fieldset>

      {!profile ? (
        <>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" required minLength={2} maxLength={60} autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="phone">Mobile number</label>
            <input id="phone" name="phone" required inputMode="numeric" autoComplete="tel-national" placeholder="98xxxxxxxx" pattern="[+0-9 \-]{10,16}" title="10-digit mobile number" />
          </div>
        </>
      ) : (
        <div className="stamp">
          <Icon name="user" />
          <div style={{ minWidth: 0 }}>
            <b>Applying as {profile.name}</b>
            <div style={{ fontSize: 13 }}>{profile.phone} · <Link href="/me" style={{ color: "var(--ink)" }}>edit</Link></div>
          </div>
        </div>
      )}

      {mode === "squad" && (
        <div className="squad-box">
          <div className="field">
            <label htmlFor="squadName">Squad name</label>
            <input id="squadName" name="squadName" required minLength={2} maxLength={40} placeholder="The Night Shift" value={squadName} onChange={(e) => setSquadName(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="members">Your {squadSize - 1} friends (one name per line)</label>
            <textarea id="members" name="members" rows={squadSize - 1} value={members} onChange={(e) => setMembers(e.target.value)} placeholder={"Riya\nKabir\nZoya".split("\n").slice(0, squadSize - 1).join("\n")} />
          </div>
          <div className="squad-row" aria-live="polite">
            <span className="avatar sm" style={{ background: "var(--lime)" }}>You</span>
            {Array.from({ length: squadSize - 1 }, (_, i) => (
              <span key={i} className={`avatar sm ${friends[i] ? "pop-in" : "empty"}`} style={{ background: friends[i] ? ["var(--pink)", "var(--yellow)", "var(--purple)", "var(--text)"][i % 4] : undefined }}>
                {friends[i]?.[0]?.toUpperCase() ?? "+"}
              </span>
            ))}
            <span className="pixel muted">{Math.min(friends.length + 1, squadSize)}/{squadSize}</span>
          </div>
        </div>
      )}
      {mode === "creator" && (
        <div className="field">
          <label htmlFor="portfolio">Your best reel or @handle</label>
          <input id="portfolio" name="portfolio" required maxLength={200} placeholder="@yourhandle or https://instagram.com/reel/…" value={portfolio} onChange={(e) => setPortfolio(e.target.value)} />
        </div>
      )}

      <div className="field">
        <label htmlFor="note">Anything to add? (optional)</label>
        <textarea id="note" name="note" rows={2} maxLength={140} value={note} onChange={(e) => setNote(e.target.value)} placeholder="2 years at a café, live nearby" />
        <span className={`count pixel ${note.length > 120 ? "hot" : "muted"}`}>{note.length}/140</span>
      </div>

      {state && !state.ok && <div className="err" role="alert">{state.error}</div>}

      <button className="btn lime block" disabled={pending}>
        {pending ? <span className="dots" aria-label="Sending"><i /><i /><i /></span> : <>{mode === "squad" ? "Send squad" : "Tap to apply"} <Icon name="bolt" /></>}
      </button>
      <p className="pixel muted" style={{ margin: 0, textAlign: "center" }}>No CV. No fees. Ever.</p>
    </form>
  );
}
