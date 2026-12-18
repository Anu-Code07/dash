import { Arm } from "./parts";
const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function ChefScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a tandoor chef in a white hat slapping naan into a glowing tandoor with tikka skewers">
      <rect width="800" height="760" fill="var(--purple)" />
      <g fill="#4a33b0">
        {[60, 220, 380, 540, 700].map((x) => <circle key={x} cx={x} cy={90 + (x % 3) * 40} r="46" opacity=".5" />)}
      </g>
      {/* hanging lamps */}
      {[150, 650].map((x) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2="90" {...S} strokeWidth={6} />
          <path d={`M${x - 55} 150 Q${x} 60 ${x + 55} 150 Z`} fill="var(--yellow)" {...S} />
          <circle cx={x} cy="156" r="12" fill="var(--text)" {...S} strokeWidth={5} />
        </g>
      ))}
      {/* shelf with jars */}
      <rect x="30" y="300" width="190" height="16" rx="6" fill="#c9a06a" {...S} strokeWidth={6} />
      {[["var(--lime)", 50], ["var(--pink)", 110], ["var(--yellow)", 165]].map(([c, x]) => (
        <rect key={String(x)} x={Number(x)} y="236" width="48" height="64" rx="12" fill={String(c)} {...S} strokeWidth={5} />
      ))}
      {/* tandoor */}
      <path d="M470 640 L470 470 Q470 380 580 380 Q690 380 690 470 L690 640 Z" fill="#c9a020" {...S} />
      <path d="M520 420 Q580 390 640 420" fill="none" {...S} strokeWidth={6} />
      <ellipse cx="580" cy="400" rx="62" ry="22" fill="var(--ink)" {...S} />
      <g className="sc-pulse" style={{ transformOrigin: "580px 400px" }}>
        <path d="M535 400 Q525 340 555 320 Q555 360 575 340 Q580 300 600 270 Q620 320 625 350 Q650 340 640 400 Z" fill="var(--yellow)" {...S} />
        <path d="M562 398 Q560 360 585 345 Q600 370 600 398 Z" fill="var(--pink)" {...S} strokeWidth={5} />
      </g>
      <path d="M500 520 Q580 560 660 520" fill="none" {...S} strokeWidth={6} />
      <rect x="520" y="560" width="120" height="40" rx="10" fill="var(--pink)" {...S} strokeWidth={6} />
      {/* counter + floor */}
      <rect x="0" y="640" width="800" height="120" fill="#2a1d55" />
      <rect x="0" y="640" width="800" height="22" fill="#c9a06a" {...S} />
      {/* skewers on tray */}
      <rect x="40" y="590" width="260" height="38" rx="10" fill="var(--text)" {...S} strokeWidth={6} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${70 + i * 78} 0)`}>
          <line x1="-6" y1="500" x2="40" y2="600" {...S} strokeWidth={6} stroke="#8a8f7e" />
          {[518, 546, 574].map((y, j) => <rect key={y} x={4 + j * 9} y={y - 14} width="34" height="28" rx="9" transform={`rotate(24 ${20 + j * 9} ${y})`} fill={j === 1 ? "var(--lime)" : "#e07b3c"} {...S} strokeWidth={5} />)}
        </g>
      ))}
      {/* chef body */}
      <path d="M270 640 L275 430 Q280 370 340 360 L460 360 Q520 370 525 430 L530 640 Z" fill="var(--text)" {...S} />
      <path d="M400 370 L400 640" {...S} strokeWidth={5} />
      {[430, 490, 550].map((y) => <circle key={y} cx="372" cy={y} r="9" fill="var(--ink)" />)}
      <path d="M340 362 L400 420 L460 362" fill="var(--pink)" {...S} strokeWidth={6} />
      {/* left arm hanging */}
      <Arm x1={285} y1={420} x2={272} y2={510} sleeve="var(--text)" skin="#c98a5a" thumb="up" />
      {/* right arm slapping naan */}
      <g className="sc-wave" style={{ transformOrigin: "515px 425px" }}>
        <Arm x1={515} y1={425} x2={590} y2={440} sleeve="var(--text)" skin="#c98a5a" thumb="up" />
        <path transform="translate(45 -42)" d="M545 480 Q520 450 570 445 Q620 450 605 490 Q590 520 555 505 Z" fill="#e0a878" {...S} strokeWidth={6} opacity=".9" />
      </g>
      {/* head */}
      <circle cx="400" cy="270" r="88" fill="#c98a5a" {...S} />
      <path d="M320 232 Q400 262 480 232" fill="none" {...S} strokeWidth={5} opacity=".0" />
      <path d="M358 268 Q372 252 386 268 M414 268 Q428 252 442 268" fill="none" {...S} strokeWidth={6} />
      <path d="M365 305 Q400 335 435 305" fill="none" {...S} />
      <path d="M355 290 Q400 275 445 290 Q440 300 400 296 Q360 300 355 290 Z" fill="#2a1a10" {...S} strokeWidth={5} opacity="0" />
      <path d="M345 292 Q375 280 395 292 Q375 300 345 292 Z M405 292 Q425 280 455 292 Q425 300 405 292 Z" fill="#2a1a10" {...S} strokeWidth={4} opacity="0" />
      <circle cx="350" cy="298" r="12" fill="var(--pink)" opacity=".7" />
      <circle cx="450" cy="298" r="12" fill="var(--pink)" opacity=".7" />
      <path d="M365 318 Q400 345 435 318 Q420 350 400 350 Q380 350 365 318 Z" fill="#2a1a10" opacity="0" />
      {/* chef hat */}
      <rect x="330" y="170" width="140" height="36" rx="10" fill="var(--text)" {...S} />
      <path d="M322 178 Q290 100 350 100 Q370 60 410 80 Q460 50 475 100 Q520 110 478 178 Z" fill="var(--text)" {...S} />
      {/* steam / sparkles */}
      <g className="sc-steam" fill="none" stroke="var(--text)" strokeWidth="8" strokeLinecap="round" opacity=".7">
        <path d="M540 250 C520 220 560 200 540 170" />
        <path d="M620 260 C600 230 640 210 620 180" />
      </g>
      <g className="sc-twinkle" fill="var(--yellow)" {...S} strokeWidth={5}>
        <path d="M110 430 l8 22 22 8 -22 8 -8 22 -8 -22 -22 -8 22 -8z" />
        <path d="M730 300 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" />
        <path d="M250 150 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
      </g>
      <text x="400" y="725" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="26" fill="var(--text)">FRESH NAAN!</text>
    </svg>
  );
}
