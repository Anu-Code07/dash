"use client";

import { useState } from "react";

export function ShareButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "My Dash Wrapped", text });
      else await navigator.clipboard.writeText(text);
      setDone(true);
    } catch {
      // user cancelled the share sheet: nothing to do
    }
  };
  return (
    <button className="btn ink small" onClick={share}>
      {done ? "Copied ✓" : "Share my Wrapped"}
    </button>
  );
}
