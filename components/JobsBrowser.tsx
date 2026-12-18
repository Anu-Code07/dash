"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, JOB_TYPES, dailyPay } from "@/lib/catalog";
import type { CatKey, Job } from "@/lib/types";
import { CatOrb, JobCard } from "./JobCard";
import { CatIcon, Icon } from "./Icons";

type Sort = "new" | "pay";

export function JobsBrowser({ jobs, applied, initialCat, now }: { jobs: Job[]; applied: string[]; initialCat: CatKey | null; now: number }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CatKey | null>(initialCat);
  const [type, setType] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("new");
  const appliedSet = useMemo(() => new Set(applied), [applied]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = jobs.filter(
      (j) =>
        (!cat || j.category === cat) &&
        (type === "all" || j.type === type) &&
        (!needle || `${j.title} ${j.employer} ${j.area}`.toLowerCase().includes(needle)),
    );
    return sort === "pay" ? [...list].sort((a, b) => dailyPay(b) - dailyPay(a)) : list;
  }, [jobs, q, cat, type, sort]);

  const pickCat = (k: CatKey | null) => {
    setCat(k);
    const url = new URL(window.location.href);
    if (k) url.searchParams.set("cat", k);
    else url.searchParams.delete("cat");
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <div className="filters">
        <label className="searchbar">
          <Icon name="search" />
          <span className="sr-only">Search jobs</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Barista, cashier, Koramangala…" type="search" />
        </label>
        <div className="catchips" role="group" aria-label="Category">
          <button aria-pressed={!cat} onClick={() => pickCat(null)} style={{ paddingLeft: 16 }}>All</button>
          {CATEGORIES.map((c) => (
            <button key={c.key} aria-pressed={cat === c.key} onClick={() => pickCat(cat === c.key ? null : c.key)}>
              <CatOrb cat={c.key} size={34} /> {c.name}
            </button>
          ))}
        </div>
        <div className="filter-row">
          <div className="chips" role="group" aria-label="Job type">
            {["all", ...JOB_TYPES].map((t) => (
              <button key={t} aria-pressed={type === t} onClick={() => setType(t)}>{t === "all" ? "Any type" : t}</button>
            ))}
          </div>
          <label className="pixel muted" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            Sort
            <select className="select" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="new">Newest</option>
              <option value="pay">Highest pay</option>
            </select>
          </label>
        </div>
      </div>

      <p className="pixel muted" aria-live="polite" style={{ margin: 0 }}>{shown.length} shift{shown.length === 1 ? "" : "s"}</p>

      {shown.length ? (
        <div className="jobgrid three stagger" key={`${cat}-${type}-${sort}`}>
          {shown.map((j) => <JobCard key={j.id} job={j} now={now} applied={appliedSet.has(j.id)} />)}
        </div>
      ) : (
        <div className="card empty">
          <span className="orb wobble" style={{ background: "var(--yellow)", width: 80, height: 80 }}><CatIcon cat={cat ?? "supermart"} size={50} /></span>
          <h2 className="display" style={{ fontSize: 28 }}>Nothing here yet</h2>
          <p className="muted">Try another category or clear your search.</p>
          <button className="btn ghost small" onClick={() => { setQ(""); pickCat(null); setType("all"); }}>Clear filters</button>
        </div>
      )}
    </>
  );
}
