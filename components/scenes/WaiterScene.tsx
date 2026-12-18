import { Arm } from "./parts";

const INK ="var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Glass({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 250 L${x + 44} 250 L${x + 38} 310 L${x + 6} 310 Z`} fill="#c9a020" {...S} strokeWidth={5} />
      <path d={`M${x + 2} 250 L${x + 42} 250 L${x + 40} 266 L${x + 4} 266 Z`} fill="var(--text)" {...S} strokeWidth={4} />
    </g>
  );
}

export function WaiterScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a cheerful server carrying a tray with a thali and chai glasses past restaurant tables and hanging lights">
      <rect width="800" height="760" fill="var(--yellow)" />
      <g fill="#c9a020" opacity=".5">
        {[80, 280, 480, 680].map((x) => <circle key={x} cx={x} cy={300 + (x % 3) * 20} r="50" />)}
      </g>
      {/* hanging lights */}
      {[120, 330, 560, 720].map((x, i) => (
        <g key={x} className="sc-bob">
          <line x1={x} y1="0" x2={x} y2={60 + (i % 2) * 40} {...S} strokeWidth={5} />
          <path d={`M${x - 40} ${150 + (i % 2) * 40} Q${x} ${60 + (i % 2) * 40} ${x + 40} ${150 + (i % 2) * 40} Z`} fill={i % 2 ? "var(--pink)" : "var(--purple)"} {...S} strokeWidth={6} />
          <circle cx={x} cy={156 + (i % 2) * 40} r="10" fill="var(--text)" {...S} strokeWidth={4} />
        </g>
      ))}
      {/* tables in back */}
      {[110, 690].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="520" rx="90" ry="22" fill="var(--text)" {...S} />
          <rect x={x - 8} y="540" width="16" height="90" fill="#c9a06a" {...S} strokeWidth={6} />
          <rect x={x - 40} y="624" width="80" height="14" rx="6" fill="#c9a06a" {...S} strokeWidth={6} />
          <circle cx={x - 25} cy="496" r="20" fill="var(--pink)" {...S} strokeWidth={5} />
          <circle cx={x + 25} cy="500" r="16" fill="var(--lime)" {...S} strokeWidth={5} />
        </g>
      ))}
      {/* floor */}
      <rect x="0" y="640" width="800" height="120" fill="#2a1d55" />
      <rect x="0" y="640" width="800" height="22" fill="var(--purple)" {...S} />
      {/* waiter body */}
      <path d="M280 650 L285 430 Q290 370 350 362 L450 362 Q510 370 515 430 L520 650 Z" fill="var(--text)" {...S} />
      <path d="M330 362 L400 440 L470 362" fill="var(--purple)" {...S} strokeWidth={6} />
      <path d="M384 440 L400 475 L416 440 L400 428 Z" fill="var(--pink)" {...S} strokeWidth={5} />
      <path d="M340 480 L460 480 L470 650 L330 650 Z" fill="var(--lime)" {...S} strokeWidth={6} />
      {/* left arm down */}
      <Arm x1={292} y1={400} x2={272} y2={500} sleeve="var(--text)" skin="#c98a5a" thumb="up" />
      {/* right arm raised with tray */}
      <Arm x1={508} y1={400} x2={583} y2={365} bend={[585, 415]} sleeve="var(--text)" skin="#c98a5a" thumb="up" />
      {/* tray */}
      <g className="sc-bob">
        <ellipse cx="540" cy="312" rx="200" ry="20" fill="#8a8f7e" {...S} />
        <ellipse cx="500" cy="296" rx="80" ry="18" fill="var(--text)" {...S} strokeWidth={6} />
        {[["var(--pink)", 465], ["var(--lime)", 495], ["var(--yellow)", 525], ["var(--purple)", 553]].map(([c, x]) => <circle key={String(x)} cx={Number(x)} cy="292" r="13" fill={String(c)} {...S} strokeWidth={4} />)}
        <Glass x={600} />
        <Glass x={652} />
        <g className="sc-steam" fill="none" stroke="var(--text)" strokeWidth="7" strokeLinecap="round">
          <path d="M622 235 C606 210 640 200 622 175" />
          <path d="M674 235 C658 210 692 200 674 175" />
        </g>
      </g>
      {/* head */}
      <circle cx="400" cy="262" r="86" fill="#c98a5a" {...S} />
      <path d="M314 250 Q310 170 400 166 Q490 170 486 250 Q460 200 400 205 Q340 200 314 250 Z" fill="#2a1a10" {...S} />
      <path d="M358 272 Q372 256 386 272 M414 272 Q428 256 442 272" fill="none" {...S} strokeWidth={6} />
      <path d="M365 302 Q400 336 435 302" fill="none" {...S} />
      <path d="M368 232 L432 232" stroke="#2a1a10" strokeWidth="0" />
      <circle cx="345" cy="300" r="12" fill="var(--pink)" opacity=".7" />
      <circle cx="455" cy="300" r="12" fill="var(--pink)" opacity=".7" />
      <g className="sc-twinkle" fill="var(--pink)" {...S} strokeWidth={5}>
        <path d="M200 260 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" />
        <path d="M740 440 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" />
        <path d="M60 400 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
      </g>
      <text x="400" y="715" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="26" fill="var(--ink)">SERVED HOT!</text>
    </svg>
  );
}
