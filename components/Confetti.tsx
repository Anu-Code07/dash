"use client";

import { useMemo, type CSSProperties } from "react";

const COLORS = ["var(--lime)", "var(--pink)", "var(--yellow)", "var(--purple)", "var(--text)"];

/** Renders a one-shot burst. Change `burst` (e.g. a counter) to fire again. */
export function Confetti({ burst }: { burst: number }) {
  const pieces = useMemo(
    () =>
      burst
        ? Array.from({ length: 70 }, (_, i) => ({
            left: `${(i * 37 + burst * 13) % 100}%`,
            background: COLORS[i % COLORS.length],
            "--x": `${((i * 53) % 160) - 80}px`,
            "--r": `${(i * 97) % 720}deg`,
            "--d": `${1.4 + ((i * 7) % 10) / 10}s`,
            "--delay": `${((i * 3) % 10) / 25}s`,
          }))
        : [],
    [burst],
  );
  if (!burst) return null;
  return (
    <div className="confetti" key={burst} aria-hidden="true">
      {pieces.map((s, i) => (
        <i key={i} style={s as CSSProperties} />
      ))}
    </div>
  );
}
