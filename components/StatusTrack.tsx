import type { AppStatus } from "@/lib/types";

const STEPS: { key: AppStatus; label: string }[] = [
  { key: "applied", label: "Applied" },
  { key: "shortlisted", label: "Shortlisted" },
  { key: "hired", label: "Hired!" },
];

export function StatusTrack({ status }: { status: AppStatus }) {
  if (status === "rejected") {
    return <div className="track-rejected pixel">Not this time. Keep going, there&apos;s more work below.</div>;
  }
  const idx = STEPS.findIndex((s) => s.key === status);
  return (
    <div className="track" role="img" aria-label={`Status: ${STEPS[idx].label}`}>
      {STEPS.map((s, i) => (
        <div key={s.key} className={i <= idx ? "on" : ""}>
          <i style={{ animationDelay: `${i * 0.15}s` }} />
          <span className="pixel">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
