"use client";

import { useEffect, useState } from "react";
import { CAT, formatPay } from "@/lib/catalog";
import type { Job } from "@/lib/types";
import { CatIcon } from "./Icons";

type Mini = Pick<Job, "id" | "title" | "employer" | "category" | "pay" | "payUnit" | "area">;

/** Phone-screen feed where a new nearby shift drops in every couple of seconds. */
export function LiveFeed({ jobs }: { jobs: Mini[] }) {
  const [n, setN] = useState(0);
  const [tapped, setTapped] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setN((v) => v + 1), 2600);
    return () => clearInterval(t);
  }, []);

  // A fake "tap" lands on the card one beat after it drops in, then shows the stamp.
  useEffect(() => {
    const t = setTimeout(() => setTapped(n), 1100);
    return () => clearTimeout(t);
  }, [n]);

  if (!jobs.length) return null;
  const rows = [n + 2, n + 1, n].map((k) => ({ k, j: jobs[k % jobs.length] }));

  return (
    <div className="feed" aria-hidden="true">
      {rows.map(({ k, j }, i) => (
        <div key={k} className={`feed-item ${i === 0 ? "pop-in" : ""}`} style={{ opacity: 1 - i * 0.22 }}>
          <span className="orb" style={{ background: CAT[j.category].color, width: 42, height: 42 }}>
            <CatIcon cat={j.category} size={26} />
          </span>
          <div className="feed-txt">
            <b>{j.title}</b>
            <span>{j.employer} · {j.area}</span>
          </div>
          <div className="feed-pay">
            <span className="display">{formatPay(j.pay, j.payUnit)}</span>
            {i === 0 && tapped === n ? (
              <span className="feed-btn done stamp-in">APPLIED</span>
            ) : (
              <span className="feed-btn">Apply</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
