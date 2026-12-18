import type { ReactNode } from "react";
import type { CatKey } from "@/lib/types";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* Sticker-style category art: ink outlines, cream fills (.f). */
const ART: Record<CatKey, ReactNode> = {
  restaurant: (
    <>
      <path className="f" d="M14 30c-5 0-8-4-8-8s4-8 8-7c1-5 5-8 10-8s9 3 10 8c4-1 8 3 8 7s-3 8-8 8z" />
      <rect className="f" x="14" y="30" width="20" height="10" rx="2" />
      <path d="M20 30v10M28 30v10" />
    </>
  ),
  maid: (
    <>
      <path className="f" d="M8 22h22l-3 18H11z" />
      <path d="M10 22c0-8 18-8 18 0" />
      <path d="M38 6v8M34 10h8M40 24v5M37.5 26.5h5" />
    </>
  ),
  salon: (
    <>
      <circle className="f" cx="14" cy="35" r="6" />
      <circle className="f" cx="34" cy="35" r="6" />
      <path d="M18 30L33 7M30 30L15 7" />
    </>
  ),
  cafe: (
    <>
      <path className="f" d="M9 18h25v12a9 9 0 0 1-9 9h-7a9 9 0 0 1-9-9z" />
      <path d="M34 21h3a4.5 4.5 0 0 1 0 9h-3M17 5c-2 3 2 5 0 8M25 5c-2 3 2 5 0 8" />
    </>
  ),
  electronics: (
    <>
      <rect className="f" x="5" y="9" width="38" height="26" rx="4" />
      <path d="M17 43h14M24 35v8" />
      <path d="M26 14l-6 9h7l-4 8" />
    </>
  ),
  supermart: (
    <>
      <path className="f" d="M12 14h31l-5 16H16z" />
      <path d="M4 7h6l6 23h22" />
      <circle className="f" cx="19" cy="38" r="3.5" />
      <circle className="f" cx="35" cy="38" r="3.5" />
    </>
  ),
  sales: (
    <>
      <path className="f" d="M7 19v10h7l18 9V10l-18 9z" />
      <path d="M14 29l3 10h5l-2-10M38 18c3 2 3 10 0 12" />
    </>
  ),
  delivery: (
    <>
      <rect className="f" x="18" y="10" width="16" height="13" rx="2" />
      <circle className="f" cx="12" cy="35" r="6" />
      <circle className="f" cx="37" cy="35" r="6" />
      <path d="M12 35h13l5-12h4l3 12M3 14h8M5 20h6" />
    </>
  ),
  warehouse: (
    <>
      <path className="f" d="M24 5l17 8.5v21L24 43 7 34.5v-21z" />
      <path d="M7 13.5L24 22l17-8.5M24 22v21M15.5 9.2l17 8.5" />
    </>
  ),
  events: (
    <>
      <path className="f" d="M6 16h36v6a4 4 0 0 0 0 8v6H6v-6a4 4 0 0 0 0-8z" />
      <path d="M30 16v20" strokeDasharray="3 4" />
      <path d="M14 6l2 5M24 4v6M34 6l-2 5" />
    </>
  ),
  creator: (
    <>
      <rect className="f" x="13" y="4" width="22" height="40" rx="5" />
      <path d="M21 18v12l10-6z" />
      <path d="M21 40h6" />
    </>
  ),
  security: (
    <>
      <path className="f" d="M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z" />
      <path d="M17 24l5 5 9-10" />
    </>
  ),
};

export function CatIcon({ cat, size = 32 }: { cat: CatKey; size?: number }) {
  return (
    <svg className="ico" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" {...stroke}>
      {ART[cat]}
    </svg>
  );
}

const UI = {
  bolt: <path d="M27 4L10 27h12l-3 17 19-25H26z" fill="currentColor" stroke="none" />,
  search: <><circle cx="21" cy="21" r="12" /><path d="M30 30l11 11" /></>,
  pin: <><path d="M24 43s14-12 14-23a14 14 0 0 0-28 0c0 11 14 23 14 23z" /><circle cx="24" cy="20" r="5" /></>,
  clock: <><circle cx="24" cy="24" r="17" /><path d="M24 14v10l7 5" /></>,
  arrow: <path d="M8 24h30M28 13l11 11-11 11" />,
  back: <path d="M40 24H10M20 13L9 24l11 11" />,
  check: <path d="M10 25l9 9 19-20" />,
  user: <><circle cx="24" cy="16" r="8" /><path d="M8 42c2-9 8-13 16-13s14 4 16 13" /></>,
  bag: <><rect x="6" y="15" width="36" height="25" rx="5" /><path d="M17 15v-4a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v4M6 26h36" /></>,
  rupee: <path d="M14 8h22M14 16h22M18 8c12 0 12 16 0 16h-4l18 17" />,
  people: <><circle cx="17" cy="17" r="6" /><circle cx="33" cy="17" r="6" /><path d="M5 39c1-7 6-11 12-11s11 4 12 11M27 30c1-1 3-2 6-2 6 0 11 4 12 11" /></>,
  spark: <path d="M24 4v12M24 32v12M4 24h12M32 24h12M10 10l7 7M31 31l7 7M38 10l-7 7M17 31l-7 7" />,
  star: <path d="M24 5l5.6 12.2 13.4 1.5-10 9 2.8 13.2L24 34.2 12.2 40.9 15 27.7l-10-9 13.4-1.5z" fill="currentColor" />,
  plus: <path d="M24 8v32M8 24h32" />,
  x: <path d="M12 12l24 24M36 12L12 36" />,
};

export function Icon({ name, size = 20 }: { name: keyof typeof UI; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" {...stroke} strokeWidth={4}>
      {UI[name]}
    </svg>
  );
}
