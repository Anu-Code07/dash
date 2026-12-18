"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { postJobAction } from "@/app/actions";
import { CATEGORIES, JOB_TYPES, SHIFTS } from "@/lib/catalog";
import type { ActionResult } from "@/lib/types";
import { Confetti } from "./Confetti";
import { CatIcon, Icon } from "./Icons";

export function PostJobForm({ lastEmployer, bizId, bizKey }: { lastEmployer?: string; bizId?: string; bizKey?: string }) {
  const [state, action, pending] = useActionState<ActionResult, FormData>(postJobAction, null);
  const form = useRef<HTMLFormElement>(null);
  const burst = state?.ok ? (state.at ?? 1) : 0;

  // Clear the form after each successful post (DOM only, no React state).
  useEffect(() => {
    if (state?.ok) form.current?.reset();
  }, [state]);

  return (
    <form ref={form} action={action} className="card apply">
      <Confetti burst={burst} />
      {bizId && <input type="hidden" name="bizId" value={bizId} />}
      {bizKey && <input type="hidden" name="bizKey" value={bizKey} />}
      <h2 className="display">Post a shift</h2>
      {state?.ok && (
        <div className="stamp stamp-in" role="status">
          <Icon name="check" />
          <div><b>Live!</b> Workers nearby can apply now. <Link href={`/jobs/${state.id}`} style={{ color: "var(--ink)" }}>View post</Link></div>
        </div>
      )}

      <div className="field">
        <label htmlFor="j-employer">Business name</label>
        <input id="j-employer" name="employer" required maxLength={60} defaultValue={lastEmployer} placeholder="Brew Lab Café" />
      </div>
      <div className="field">
        <label htmlFor="j-title">Role</label>
        <input id="j-title" name="title" required minLength={3} maxLength={60} placeholder="Weekend barista" />
      </div>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lbl" style={{ marginBottom: 10 }}>Category</legend>
        <div className="personas">
          {CATEGORIES.map((c, i) => (
            <label key={c.key} className="persona">
              <input type="radio" name="category" value={c.key} defaultChecked={i === 0} required />
              <span className="orb" style={{ background: c.color }}><CatIcon cat={c.key} size={40} /></span>
              <span className="pixel">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="row2">
        <div className="field">
          <label htmlFor="j-pay">Pay (₹)</label>
          <input id="j-pay" name="pay" required type="number" min={1} max={500000} inputMode="numeric" placeholder="700" />
        </div>
        <div className="field">
          <label htmlFor="j-unit">Per</label>
          <select id="j-unit" name="payUnit" defaultValue="day">
            <option value="hour">Hour</option>
            <option value="day">Day</option>
            <option value="month">Month</option>
          </select>
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="j-area">Area</label>
          <input id="j-area" name="area" required maxLength={60} placeholder="Koramangala" />
        </div>
        <div className="field">
          <label htmlFor="j-slots">People needed</label>
          <input id="j-slots" name="slots" type="number" min={1} max={99} defaultValue={1} />
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="j-shift">Shift</label>
          <select id="j-shift" name="shift" defaultValue="Morning">{SHIFTS.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor="j-type">Type</label>
          <select id="j-type" name="type" defaultValue="Gig">{JOB_TYPES.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="j-about">What&apos;s the work?</label>
        <textarea id="j-about" name="about" rows={3} maxLength={600} placeholder="Help at the counter during the evening rush." />
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="j-req">Requirements (one per line)</label>
          <textarea id="j-req" name="requirements" rows={3} maxLength={600} placeholder={"Speaks Kannada\nOwn phone"} />
        </div>
        <div className="field">
          <label htmlFor="j-perks">Perks (one per line)</label>
          <textarea id="j-perks" name="perks" rows={3} maxLength={600} placeholder={"Meals\nSame-day pay"} />
        </div>
      </div>

      {state && !state.ok && <div className="err" role="alert">{state.error}</div>}
      <button className="btn pink block" disabled={pending}>
        {pending ? <span className="dots" aria-label="Posting"><i /><i /><i /></span> : <>Post shift free <Icon name="bolt" /></>}
      </button>
    </form>
  );
}
