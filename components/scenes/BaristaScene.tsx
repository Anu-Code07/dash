import { Arm } from "./parts";

const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Cup({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g>
      <path d={`M${x} ${y} L${x + 70} ${y} L${x + 58} ${y + 62} Q${x + 35} ${y + 72} ${x + 12} ${y + 62} Z`} fill={c} {...S} strokeWidth={6} />
      <path d={`M${x + 70} ${y + 14} Q${x + 100} ${y + 16} ${x + 62} ${y + 46}`} fill="none" {...S} strokeWidth={6} />
    </g>
  );
}

export function BaristaScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a young barista in an apron pouring latte art at an espresso machine with a cafe chalkboard menu">
      <rect width="800" height="760" fill="var(--pink)" />
      <g fill="#a8236f" opacity=".45">
        {[80, 240, 400, 560, 720].map((x) => <circle key={x} cx={x} cy={60 + (x % 4) * 30} r="40" />)}
      </g>
      {/* chalkboard */}
      <rect x="40" y="80" width="250" height="260" rx="14" fill="#2a1d55" {...S} />
      <rect x="40" y="80" width="250" height="260" rx="14" fill="none" stroke="#c9a06a" strokeWidth="14" />
      <text x="165" y="135" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="28" fill="var(--text)">MENU</text>
      {[175, 215, 255, 295].map((y, i) => <path key={y} d={`M72 ${y} L${150 + (i % 2) * 40} ${y} M${200} ${y} L${258} ${y}`} stroke="var(--text)" strokeWidth="6" strokeLinecap="round" opacity=".8" />)}
      <circle cx="238" cy="118" r="12" fill="var(--yellow)" />
      {/* shelf */}
      <rect x="500" y="200" width="270" height="16" rx="6" fill="#c9a06a" {...S} strokeWidth={6} />
      {[["var(--lime)", 520], ["var(--yellow)", 590], ["var(--purple)", 660]].map(([c, x]) => (
        <rect key={String(x)} x={Number(x)} y="130" width="56" height="70" rx="12" fill={String(c)} {...S} strokeWidth={5} />
      ))}
      <path d="M720 330 q-30 -50 0 -90 q30 40 0 90z" fill="var(--lime)" {...S} strokeWidth={5} />
      {/* counter */}
      <rect x="0" y="620" width="800" height="140" fill="#a8236f" />
      <rect x="0" y="610" width="800" height="30" fill="#c9a06a" {...S} />
      {/* espresso machine */}
      <rect x="470" y="400" width="270" height="210" rx="22" fill="var(--text)" {...S} />
      <rect x="470" y="400" width="270" height="56" rx="22" fill="var(--purple)" {...S} />
      <circle cx="520" cy="428" r="14" fill="var(--yellow)" {...S} strokeWidth={5} />
      <circle cx="570" cy="428" r="14" fill="var(--lime)" {...S} strokeWidth={5} />
      <rect x="560" y="480" width="40" height="40" rx="8" fill="#8a8f7e" {...S} strokeWidth={6} />
      <rect x="650" y="480" width="40" height="40" rx="8" fill="#8a8f7e" {...S} strokeWidth={6} />
      <rect x="510" y="560" width="190" height="14" rx="6" fill="var(--ink)" />
      <Cup x={80} y={540} c="var(--yellow)" />
      <Cup x={190} y={550} c="var(--lime)" />
      <g className="sc-steam" fill="none" stroke="var(--text)" strokeWidth="8" strokeLinecap="round">
        <path d="M110 520 C90 490 130 470 110 440" />
        <path d="M220 530 C200 500 240 480 220 450" />
        <path d="M600 380 C580 350 620 330 600 300" />
      </g>
      {/* barista body */}
      <path d="M270 620 L280 420 Q290 360 350 355 L450 355 Q510 360 520 420 L530 620 Z" fill="var(--yellow)" {...S} />
      <path d="M320 420 L480 420 L495 620 L305 620 Z" fill="var(--lime)" {...S} />
      <path d="M340 420 L350 365 M460 420 L450 365" {...S} strokeWidth={6} />
      <rect x="360" y="500" width="80" height="50" rx="10" fill="#6e9a16" {...S} strokeWidth={5} />
      {/* left arm holds cup */}
      <Arm x1={292} y1={420} x2={285} y2={505} bend={[245, 480]} sleeve="var(--yellow)" skin="#8d5a3b" thumb="up" />
      <path d="M300 478 L380 478 L370 540 Q340 552 312 540 Z" fill="var(--text)" {...S} strokeWidth={6} />
      <ellipse cx="340" cy="478" rx="40" ry="9" fill="#c9a06a" {...S} strokeWidth={5} />
      {/* right arm pouring */}
      <g className="sc-sway" style={{ transformOrigin: "510px 420px" }}>
        <Arm x1={510} y1={418} x2={470} y2={445} bend={[555, 440]} sleeve="var(--yellow)" skin="#8d5a3b" thumb="down" />
        <path d="M400 400 L470 420 L455 470 L395 450 Z" fill="#8a8f7e" {...S} strokeWidth={6} />
      </g>
      {/* head */}
      <circle cx="400" cy="265" r="86" fill="#8d5a3b" {...S} />
      <path d="M312 262 Q300 170 400 168 Q500 170 488 262 Q470 200 400 200 Q330 200 312 262 Z" fill="#2a1a10" {...S} />
      <circle cx="400" cy="160" r="30" fill="#2a1a10" {...S} />
      <path d="M358 275 Q372 259 386 275 M414 275 Q428 259 442 275" fill="none" {...S} strokeWidth={6} />
      <path d="M368 305 Q400 335 432 305" fill="none" {...S} />
      <circle cx="345" cy="302" r="12" fill="var(--pink)" opacity=".7" />
      <circle cx="455" cy="302" r="12" fill="var(--pink)" opacity=".7" />
      <g className="sc-twinkle" fill="var(--yellow)" {...S} strokeWidth={5}>
        <path d="M340 90 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" />
        <path d="M740 440 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" />
        <path d="M60 480 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
      </g>
      <text x="400" y="715" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="26" fill="var(--text)">FRESH BREW</text>
    </svg>
  );
}
