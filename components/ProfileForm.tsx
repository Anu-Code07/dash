"use client";

import { useActionState } from "react";
import { saveProfileAction } from "@/app/actions";
import { AVAILABILITY, CATEGORIES, LANGUAGES } from "@/lib/catalog";
import type { ActionResult, Profile } from "@/lib/types";
import { CatIcon, Icon } from "./Icons";

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const [state, action, pending] = useActionState<ActionResult, FormData>(saveProfileAction, null);
  const saved = !!state?.ok;

  const has = (list: string[] | undefined, v: string) => !!list?.includes(v);

  return (
    <form action={action} className="card apply">
      <h2 className="display">{profile ? "Your profile" : "Make your profile"}</h2>
      <p className="muted" style={{ margin: 0 }}>Employers see this when you apply. Takes a minute.</p>

      <div className="row2">
        <div className="field">
          <label htmlFor="p-name">Name</label>
          <input id="p-name" name="name" required minLength={2} maxLength={60} defaultValue={profile?.name} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="p-phone">Mobile</label>
          <input id="p-phone" name="phone" required inputMode="numeric" defaultValue={profile?.phone} autoComplete="tel-national" pattern="[+0-9 \-]{10,16}" title="10-digit mobile number" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="p-area">Area you live in</label>
        <input id="p-area" name="area" maxLength={60} defaultValue={profile?.area} placeholder="HSR Layout" />
      </div>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lbl" style={{ marginBottom: 10 }}>Work you can do</legend>
        <div className="personas">
          {CATEGORIES.map((c) => (
            <label key={c.key} className="persona">
              <input type="checkbox" name="skills" value={c.key} defaultChecked={has(profile?.skills, c.key)} />
              <span className="orb" style={{ background: c.color }}><CatIcon cat={c.key} size={40} /></span>
              <span className="pixel">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lbl" style={{ marginBottom: 6 }}>Languages</legend>
        <div className="chips">
          {LANGUAGES.map((l) => (
            <label key={l}><input type="checkbox" name="languages" value={l} defaultChecked={has(profile?.languages, l)} /> {l}</label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lbl" style={{ marginBottom: 6 }}>When you&apos;re free</legend>
        <div className="chips">
          {AVAILABILITY.map((l) => (
            <label key={l}><input type="checkbox" name="availability" value={l} defaultChecked={has(profile?.availability, l)} /> {l}</label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="p-about">About you (optional)</label>
        <textarea id="p-about" name="about" rows={3} maxLength={280} defaultValue={profile?.about} placeholder="3 years in a hotel kitchen. Quick learner." />
      </div>

      {state && !state.ok && <div className="err" role="alert">{state.error}</div>}
      <button className="btn lime block" disabled={pending}>
        {pending ? <span className="dots" aria-label="Saving"><i /><i /><i /></span> : saved ? <><Icon name="check" /> Saved!</> : "Save profile"}
      </button>
    </form>
  );
}
