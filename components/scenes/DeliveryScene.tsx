import { Arm } from "./parts";
const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Star = ({ x, y, c, d = 0 }: { x: number; y: number; c: string; d?: number }) => (
  <path className="sc-twinkle" style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 26} L${x + 7} ${y - 7} L${x + 26} ${y} L${x + 7} ${y + 7} L${x} ${y + 26} L${x - 7} ${y + 7} L${x - 26} ${y} L${x - 7} ${y - 7} Z`} fill={c} {...S} strokeWidth={4} />
);

export function DeliveryScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a helmeted delivery rider on a scooter with a big box, speeding past a city skyline">
      <rect width="800" height="760" fill="var(--lime)" />
      <circle cx="640" cy="130" r="60" fill="var(--yellow)" {...S} />
      {/* skyline */}
      {[[20, 260, 120, "var(--purple)"], [150, 200, 110, "var(--pink)"], [270, 290, 130, "var(--text)"], [410, 220, 100, "var(--purple)"], [520, 270, 120, "var(--yellow)"], [650, 210, 140, "var(--pink)"]].map(([x, y, w, c]) => (
        <g key={x as number}>
          <rect x={x as number} y={y as number} width={w as number} height={560 - (y as number)} fill={c as string} {...S} strokeWidth={6} />
          {[0, 1, 2].map((r) => <rect key={r} x={(x as number) + 20} y={(y as number) + 24 + r * 44} width="22" height="22" rx="4" fill="var(--ink)" opacity=".35" />)}
        </g>
      ))}
      {/* map pin */}
      <g className="sc-bob">
        <path d="M130 120 C80 120 80 190 130 240 C180 190 180 120 130 120 Z" fill="var(--pink)" {...S} />
        <circle cx="130" cy="165" r="18" fill="var(--text)" {...S} strokeWidth={5} />
      </g>
      {/* road */}
      <rect x="-10" y="560" width="820" height="210" fill="#2a1d55" {...S} />
      <path d="M0 665 H800" stroke="var(--yellow)" strokeWidth="8" strokeDasharray="50 40" strokeLinecap="round" />
      {/* motion lines */}
      <g stroke="var(--text)" strokeWidth="9" strokeLinecap="round">
        <path d="M40 400 h120" /><path d="M20 460 h160" /><path d="M60 520 h100" />
      </g>
      {/* scooter + rider */}
      <g className="sc-drive">
        <path d="M250 540 H600 L580 600 H300 Z" fill="var(--purple)" {...S} />
        <path d="M560 540 L600 400 H640" fill="none" stroke="#4a33b0" strokeWidth="18" strokeLinecap="round" />
        <path d="M560 540 L600 400 H640" fill="none" {...S} strokeWidth={6} opacity="0" />
        <rect x="620" y="385" width="50" height="22" rx="10" fill="#8a8f7e" {...S} strokeWidth={6} />
        <circle cx="620" cy="590" r="55" fill="var(--ink)" /><circle cx="620" cy="590" r="24" fill="var(--text)" {...S} strokeWidth={5} />
        <circle cx="280" cy="590" r="55" fill="var(--ink)" /><circle cx="280" cy="590" r="24" fill="var(--text)" {...S} strokeWidth={5} />
        {/* box */}
        <rect x="120" y="360" width="190" height="170" rx="14" fill="var(--yellow)" {...S} />
        <rect x="120" y="360" width="190" height="40" rx="10" fill="#c9a020" {...S} />
        <text x="215" y="480" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="28" fill={INK}>DASH</text>
        {/* rider */}
        <path d="M340 520 C330 400 370 330 440 330 C510 330 540 400 530 520 Z" fill="var(--pink)" {...S} />
        <Arm x1={505} y1={385} x2={590} y2={398} sleeve="var(--pink)" skin="#c98a5a" thumb="up" />
        <path d="M440 520 L520 590" stroke="var(--ink)" strokeWidth="40" strokeLinecap="round" />
        <circle cx="440" cy="250" r="75" fill="#c98a5a" {...S} />
        <path d="M365 250 C360 150 520 150 515 250 Z" fill="var(--purple)" {...S} />
        <rect x="365" y="236" width="150" height="16" rx="8" fill="var(--text)" {...S} strokeWidth={5} />
        <path d="M410 275 q12 -12 24 0 M462 275 q12 -12 24 0" fill="none" {...S} strokeWidth={6} />
        <path d="M425 300 q30 26 60 0" fill="none" {...S} strokeWidth={6} />
      </g>
      <Star x={700} y={470} c="var(--yellow)" />
      <Star x={90} y={600} c="var(--pink)" d={-0.8} />
      <Star x={330} y={150} c="var(--text)" d={-1.5} />
      <circle cx="740" cy="330" r="8" fill="var(--purple)" />
    </svg>
  );
}
