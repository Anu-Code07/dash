"use client";

import { useActionState } from "react";
import { createBusinessAction, opsLoginAction } from "@/app/actions";
import { CATEGORIES } from "@/lib/catalog";
import type { ActionResult } from "@/lib/types";

export function OpsLogin() {
  const [state, action, pending] = useActionState<ActionResult, FormData>(opsLoginAction, null);
  return (
    <form action={action} className="card apply" style={{ maxWidth: 420 }}>
      <h2 className="display">Ops login</h2>
      <p className="muted" style={{ margin: 0 }}>For the Dash team only. The passcode is in <code>.env.local</code>.</p>
      <div className="field">
        <label htmlFor="passcode">Passcode</label>
        <input id="passcode" name="passcode" type="password" required autoComplete="current-password" />
      </div>
      {state && !state.ok && <div className="err" role="alert">{state.error}</div>}
      <button className="btn lime block" disabled={pending}>Enter</button>
    </form>
  );
}

export function AddBusiness() {
  const [state, action, pending] = useActionState<ActionResult, FormData>(createBusinessAction, null);
  return (
    <form action={action} className="card apply" key={state?.ok ? state.at : "new"}>
      <h2 className="display">Add a business</h2>
      <p className="muted" style={{ margin: 0 }}>Walked into a café that&apos;s short-staffed? Add them here, then post their shift.</p>
      {state?.ok && <div className="stamp stamp-in" role="status"><b>Added.</b>&nbsp;Now post their first shift below.</div>}
      <div className="field">
        <label htmlFor="b-name">Business name</label>
        <input id="b-name" name="name" required maxLength={60} placeholder="Chai Point Corner" />
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="b-phone">Owner&apos;s mobile</label>
          <input id="b-phone" name="phone" required inputMode="numeric" pattern="[+0-9 \-]{10,16}" placeholder="98xxxxxxxx" />
        </div>
        <div className="field">
          <label htmlFor="b-area">Area</label>
          <input id="b-area" name="area" required maxLength={60} placeholder="MG Road" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="b-cat">Kind of business</label>
        <select id="b-cat" name="category" defaultValue="restaurant">
          {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}
        </select>
      </div>
      {state && !state.ok && <div className="err" role="alert">{state.error}</div>}
      <button className="btn lime block" disabled={pending}>Add business</button>
    </form>
  );
}
