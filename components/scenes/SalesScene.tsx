import { Arm } from "./parts";

const S = { stroke: "var(--ink)", strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Building({ x, w, h, c, d }: { x: number; w: number; h: number; c: string; d: string }) {
  const cols = Math.floor(w / 50);
  return (
    <g>
      <rect x={x} y={620 - h} width={w} height={h} rx="8" fill={c} {...S} />
      {Array.from({ length: Math.floor(h / 80) }, (_, r) =>
        Array.from({ length: cols }, (_, k) => (
          <rect key={r + "-" + k} x={x + 20 + k * 50} y={620 - h + 24 + r * 80} width="30" height="42" rx="5" fill={(r + k) % 3 === 0 ? "var(--yellow)" : d} {...S} strokeWidth={5} />
        ))
      )}
    </g>
  );
}

export function SalesScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a field sales rep with a tablet giving a thumbs-up outside apartment buildings, with a scooter parked nearby">
      <rect width="800" height="760" fill="var(--pink)" />
      <circle cx="640" cy="130" r="64" fill="var(--yellow)" {...S} />
      <path d="M90 150 h120 a30 30 0 0 0 0 -60 a40 40 0 0 0 -76 -10 a34 34 0 0 0 -44 70z" fill="var(--text)" {...S} strokeWidth={5} />
      <Building x={20} w={200} h={400} c="var(--purple)" d="#4a33b0" />
      <Building x={580} w={200} h={470} c="var(--lime)" d="#6e9a16" />
      <Building x={230} w={100} h={300} c="var(--yellow)" d="#c9a020" />
      <rect y="620" width="800" height="140" fill="#a8236f" />
      <rect y="620" width="800" height="14" fill="var(--ink)" />
      {[40, 240, 440, 640].map((x) => <rect key={x} x={x} y="700" width="100" height="14" rx="7" fill="var(--text)" opacity=".8" />)}
      {/* scooter */}
      <g transform="translate(560 540)">
        <circle cx="20" cy="110" r="30" fill="var(--ink)" {...S} />
        <circle cx="150" cy="110" r="30" fill="var(--ink)" {...S} />
        <circle cx="20" cy="110" r="10" fill="var(--text)" />
        <circle cx="150" cy="110" r="10" fill="var(--text)" />
        <path d="M20 110 Q10 40 60 40 L120 40 Q150 40 150 110" fill="var(--yellow)" {...S} />
        <rect x="50" y="20" width="70" height="26" rx="12" fill="var(--purple)" {...S} />
        <path d="M130 40 L140 -20 L170 -24" fill="none" {...S} strokeWidth={9} />
      </g>
      {/* rep */}
      <g className="sc-bob">
        <rect x="345" y="560" width="46" height="100" rx="16" fill="#2a1d55" {...S} />
        <rect x="410" y="560" width="46" height="100" rx="16" fill="#2a1d55" {...S} />
        <rect x="325" y="640" width="76" height="40" rx="18" fill="var(--text)" {...S} />
        <rect x="405" y="640" width="76" height="40" rx="18" fill="var(--text)" {...S} />
        <rect x="315" y="330" width="170" height="270" rx="44" fill="var(--purple)" {...S} />
        <path d="M385 335 L400 380 L415 335" fill="var(--text)" {...S} strokeWidth={5} />
        <path d="M370 335 L400 470 L430 335" fill="none" stroke="var(--yellow)" strokeWidth="9" strokeLinecap="round" />
        <rect x="380" y="466" width="40" height="52" rx="8" fill="var(--text)" {...S} strokeWidth={5} />
        <circle cx="400" cy="480" r="9" fill="#e0a878" {...S} strokeWidth={4} />
        <circle cx="400" cy="215" r="80" fill="#8d5a3b" {...S} />
        <path d="M320 205 Q315 120 400 118 Q485 120 480 205 Q440 160 400 165 Q360 160 320 205 Z" fill="#2a1a10" {...S} />
        <path d="M360 232 Q370 222 380 232 M420 232 Q430 222 440 232" fill="none" {...S} strokeWidth={6} />
        <path d="M368 258 Q400 296 432 258 Z" fill="var(--text)" {...S} strokeWidth={6} />
        <circle cx="345" cy="258" r="10" fill="var(--pink)" opacity=".7" />
        <circle cx="455" cy="258" r="10" fill="var(--pink)" opacity=".7" />
        {/* tablet arm */}
        <Arm x1={322} y1={375} x2={310} y2={490} bend={[270, 430]} sleeve="var(--purple)" skin="#8d5a3b" thumb="up" />
        <g transform="translate(65 12)">
          <rect x="260" y="450" width="110" height="80" rx="12" fill="var(--ink)" {...S} />
          <rect x="270" y="460" width="90" height="60" rx="6" fill="var(--lime)" />
          <path d="M296 492 l14 14 28 -30" fill="none" {...S} strokeWidth={7} />
        </g>
      </g>
      {/* waving arm: open palm, fingers spread */}
      <Arm x1={478} y1={375} x2={585} y2={300} bend={[550, 380]} sleeve="var(--purple)" skin="#8d5a3b" thumb="up" className="sc-wave" />
      {/* speech bubble */}
      <g className="sc-pulse" style={{ transformOrigin: "590px 180px" }}>
        <path d="M520 90 h150 a24 24 0 0 1 24 24 v70 a24 24 0 0 1 -24 24 h-90 l-30 34 v-34 h-30 a24 24 0 0 1 -24 -24 v-70 a24 24 0 0 1 24 -24z" fill="var(--text)" {...S} />
        <path d="M555 150 l26 26 50 -54" fill="none" stroke="#6e9a16" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="sc-twinkle" fill="var(--yellow)" {...S} strokeWidth={4}>
        <path d="M250 120 l7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7z" />
        <path d="M120 540 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
        <circle cx="720" cy="560" r="8" />
      </g>
    </svg>
  );
}
