"use client";

import { useMemo, useState } from "react";
import type { Job } from "@/lib/types";
import { JobCard } from "./JobCard";

/** "When are you free?" picker: shows only shifts that fit around class. */
const FREE = [
  { key: "Morning", label: "Mornings", hint: "before 2pm" },
  { key: "Evening", label: "Evenings", hint: "after class" },
  { key: "Night", label: "Nights", hint: "fest + concert hours" },
] as const;

const MODES = [
  { key: "all", label: "Everything" },
  { key: "squad", label: "Squad shifts" },
  { key: "creator", label: "Creator gigs" },
] as const;

export function SquadBrowser({ jobs, applied, now }: { jobs: Job[]; applied: string[]; now: number }) {
  const [free, setFree] = useState<string[]>([]);
  const [mode, setMode] = useState<(typeof MODES)[number]["key"]>("all");
  const set = useMemo(() => new Set(applied), [applied]);

  const shown = jobs.filter(
    (j) =>
      (mode === "all" || j.mode === mode) &&
      // Flexible shifts fit any timetable.
      (free.length === 0 || j.shift === "Flexible" || free.includes(j.shift)),
  );
  const toggle = (k: string) => setFree((f) => (f.includes(k) ? f.filter((x) => x !== k) : [...f, k]));

  return (
    <div className="sq-browser">
      <div className="sq-filter card">
        <div>
          <div className="pixel kicker">Timetable match</div>
          <h3 className="display">When are you free?</h3>
        </div>
        <div className="chips" role="group" aria-label="When you're free">
          {FREE.map((f) => (
            <button key={f.key} aria-pressed={free.includes(f.key)} onClick={() => toggle(f.key)}>
              {f.label} <span className="muted" style={{ fontWeight: 500, fontSize: 12 }}>{f.hint}</span>
            </button>
          ))}
        </div>
        <div className="sq-tabs" role="group" aria-label="Kind of gig">
          {MODES.map((m) => (
            <button key={m.key} aria-pressed={mode === m.key} onClick={() => setMode(m.key)}>{m.label}</button>
          ))}
        </div>
      </div>
      <p className="pixel muted" aria-live="polite" style={{ margin: 0 }}>
        {shown.length} gig{shown.length === 1 ? "" : "s"} fit{shown.length === 1 ? "s" : ""} your week
      </p>
      <div className="jobgrid three stagger" key={`${mode}-${free.join()}`}>
        {shown.map((j) => <JobCard key={j.id} job={j} now={now} applied={set.has(j.id)} />)}
      </div>
    </div>
  );
}
