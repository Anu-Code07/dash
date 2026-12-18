import { Arm } from "./parts";

const S = { stroke: "var(--ink)", strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T = { fontFamily: "var(--font-pixel), monospace", fontWeight: 700 as const, fill: "var(--ink)" };

function Box({ x, y, w, h, c }: { x: number | string; y: number | string; w: number; h: number; c: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={c} {...S} />
      <rect x={Number(x) + w / 2 - 14} y={y} width="28" height={h} fill="var(--text)" opacity=".6" />
      <rect x={Number(x) + 10} y={Number(y) + h - 26} width="30" height="16" rx="3" fill="var(--text)" {...S} strokeWidth={4} />
    </g>
  );
}

export function WarehouseScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a happy warehouse worker in a hi-vis vest carrying a stack of boxes between tall racks">
      <rect width="800" height="760" fill="var(--purple)" />
      <rect y="0" width="800" height="60" fill="#4a33b0" />
      {[100, 400, 700].map((x) => <rect key={x} x={x - 30} y="60" width="60" height="14" rx="7" fill="var(--yellow)" {...S} strokeWidth={5} />)}
      {/* racks */}
      {[40, 600].map((x) => (
        <g key={x}>
          <rect x={x} y="120" width="160" height="500" fill="#2a1d55" opacity=".35" />
          {[250, 400, 550].map((y) => <rect key={y} x={x - 10} y={y} width="180" height="16" rx="5" fill="var(--yellow)" {...S} />)}
          {[x, x + 150].map((px) => <rect key={px} x={px} y="120" width="14" height="500" fill="#c9a020" {...S} strokeWidth={5} />)}
          <Box x={x + 20} y={185} w={64} h={65} c="#c9a06a" />
          <Box x={x + 90} y={200} w={50} h={50} c="var(--pink)" />
          <Box x={x + 20} y={335} w={80} h={65} c="var(--lime)" />
          <Box x={x + 104} y={350} w={46} h={50} c="#c9a06a" />
          <Box x={x + 30} y={490} w={60} h={60} c="#c9a06a" />
          <Box x={x + 94} y={480} w={56} h={70} c="var(--text)" />
        </g>
      ))}
      {/* floor */}
      <rect y="620" width="800" height="140" fill="#c9a020" />
      <rect y="620" width="800" height="14" fill="var(--ink)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={i * 110 - 20} y="720" width="60" height="14" rx="4" fill="var(--ink)" opacity=".8" transform={`skewX(-30)`} />)}
      {/* pallet jack */}
      <g transform="translate(560 580)">
        <rect x="0" y="50" width="170" height="22" rx="6" fill="#c9a06a" {...S} />
        <rect x="0" y="25" width="150" height="28" rx="6" fill="var(--pink)" {...S} />
        <path d="M150 38 L190 -40" {...S} strokeWidth={10} fill="none" />
        <rect x="170" y="-62" width="46" height="18" rx="9" fill="var(--yellow)" {...S} />
        <circle cx="25" cy="80" r="14" fill="var(--text)" {...S} />
        <circle cx="145" cy="80" r="14" fill="var(--text)" {...S} />
      </g>
      {/* tape roll */}
      <g transform="translate(120 650)">
        <circle cx="0" cy="0" r="42" fill="var(--yellow)" {...S} />
        <circle cx="0" cy="0" r="18" fill="var(--purple)" {...S} />
        <path d="M30 34 L100 52 L96 74 L40 62" fill="var(--yellow)" {...S} strokeWidth={5} />
      </g>
      {/* worker */}
      <g className="sc-bob">
        <rect x="350" y="590" width="42" height="80" rx="14" fill="#4a33b0" {...S} />
        <rect x="408" y="590" width="42" height="80" rx="14" fill="#4a33b0" {...S} />
        <rect x="335" y="655" width="70" height="40" rx="18" fill="var(--ink)" {...S} />
        <rect x="395" y="655" width="70" height="40" rx="18" fill="var(--ink)" {...S} />
        <rect x="320" y="340" width="160" height="270" rx="40" fill="var(--pink)" {...S} />
        <rect x="335" y="345" width="130" height="255" rx="30" fill="var(--yellow)" {...S} />
        <rect x="335" y="470" width="130" height="22" fill="var(--text)" {...S} strokeWidth={5} />
        <path d="M385 345 L400 400 L415 345" fill="none" {...S} strokeWidth={5} />
        <circle cx="400" cy="215" r="82" fill="#c98a5a" {...S} />
        <path d="M318 205 Q320 120 400 118 Q480 120 482 205 Z" fill="var(--lime)" {...S} />
        <rect x="300" y="195" width="200" height="22" rx="11" fill="#6e9a16" {...S} />
        <path d="M360 235 Q370 225 380 235 M420 235 Q430 225 440 235" fill="none" {...S} strokeWidth={6} />
        <path d="M372 262 Q400 292 428 262" fill="var(--text)" {...S} strokeWidth={6} />
        <circle cx="345" cy="260" r="10" fill="var(--pink)" opacity=".6" />
        <circle cx="455" cy="260" r="10" fill="var(--pink)" opacity=".6" />
        <Arm x1={322} y1={365} x2={305} y2={445} bend={[262, 430]} sleeve="var(--pink)" skin="#c98a5a" thumb="up" />
        <Arm x1={478} y1={365} x2={495} y2={445} bend={[538, 430]} sleeve="var(--pink)" skin="#c98a5a" thumb="down" />
        {/* boxes carried */}
        <Box x={335} y={470} w={130} h={80} c="#c9a06a" />
        <Box x={345} y={390} w={110} h={80} c="var(--lime)" />
        <Box x={355} y={318} w={90} h={74} c="var(--pink)" />
        <text x="400" y="535" textAnchor="middle" fontSize="22" {...T}>FRAGILE</text>
      </g>
      <g className="sc-twinkle" fill="var(--text)" {...S} strokeWidth={4}>
        <path d="M250 150 l8 20 20 8 -20 8 -8 20 -8 -20 -20 -8 20 -8z" />
        <path d="M545 130 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
        <path d="M500 560 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z" />
      </g>
    </svg>
  );
}
