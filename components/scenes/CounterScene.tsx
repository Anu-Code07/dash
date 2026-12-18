import { Arm } from "./parts";

const S = { stroke: "var(--ink)", strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T = { fontFamily: "var(--font-pixel), monospace", fontWeight: 700 as const, fill: "var(--ink)" };

function Cup({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y} h46 l-6 56 h-34z`} fill="var(--text)" opacity=".85" {...S} strokeWidth={5} />
      <path d={`M${x + 3} ${y + 20} h40 l-3 36 h-34z`} fill="#c9a06a" />
    </g>
  );
}

export function CounterScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a smiling chai stall worker handing over a takeaway bag, with glass chai cups, samosas in a display and a menu board">
      <rect width="800" height="760" fill="var(--lime)" />
      <path d="M0 0 H800 V90 Q760 130 720 90 Q680 130 640 90 Q600 130 560 90 Q520 130 480 90 Q440 130 400 90 Q360 130 320 90 Q280 130 240 90 Q200 130 160 90 Q120 130 80 90 Q40 130 0 90Z" fill="var(--pink)" {...S} />
      {/* menu board */}
      <g transform="translate(40 150)">
        <rect width="200" height="230" rx="14" fill="var(--ink)" {...S} />
        <text x="100" y="52" textAnchor="middle" fontSize="28" {...T} fill="var(--yellow)" style={{ fill: "var(--yellow)" }}>MENU</text>
        {[90, 130, 170, 205].map((y, i) => (
          <g key={y}>
            <rect x="24" y={y - 10} width={100 - i * 8} height="10" rx="5" fill="var(--text)" />
            <circle cx="165" cy={y - 5} r="8" fill={i % 2 ? "var(--pink)" : "var(--lime)"} />
          </g>
        ))}
      </g>
      {/* steam over kettle */}
      <g transform="translate(600 230)">
        <path d="M-70 50 h140 v50 a70 70 0 0 1 -140 0z" fill="#8a8f7e" {...S} />
        <path d="M70 70 q40 0 40 40" fill="none" {...S} />
        <rect x="-26" y="30" width="52" height="24" rx="8" fill="var(--yellow)" {...S} />
        <g className="sc-steam" fill="none" stroke="var(--text)" strokeWidth="10" strokeLinecap="round" opacity=".85">
          <path d="M-20 10 C-40 -20, 0 -40, -20 -70" />
          <path d="M20 10 C0 -20, 40 -40, 20 -70" />
        </g>
      </g>
      {/* counter back */}
      <rect y="570" width="800" height="190" fill="var(--yellow)" />
      <rect y="560" width="800" height="30" fill="#c9a06a" {...S} />
      {/* worker */}
      <g className="sc-bob">
        <rect x="310" y="330" width="180" height="270" rx="50" fill="var(--purple)" {...S} />
        <rect x="335" y="440" width="130" height="160" rx="12" fill="var(--text)" {...S} />
        <path d="M385 335 L400 380 L415 335" fill="var(--yellow)" {...S} strokeWidth={5} />
        <circle cx="400" cy="215" r="80" fill="#c98a5a" {...S} />
        <path d="M322 195 Q320 115 400 112 Q480 115 478 195 Q440 150 400 156 Q360 150 322 195Z" fill="#2a1a10" {...S} />
        <path d="M360 232 Q370 222 380 232 M420 232 Q430 222 440 232" fill="none" {...S} strokeWidth={6} />
        <path d="M366 256 Q400 296 434 256 Z" fill="var(--text)" {...S} strokeWidth={6} />
        <circle cx="345" cy="258" r="10" fill="var(--pink)" opacity=".7" />
        <circle cx="455" cy="258" r="10" fill="var(--pink)" opacity=".7" />
        <Arm x1={320} y1={372} x2={285} y2={455} sleeve="var(--purple)" skin="#c98a5a" thumb="up" />
      </g>
      {/* arm handing bag */}
      <g className="sc-sway" style={{ transformOrigin: "480px 420px" }}>
        <Arm x1={482} y1={375} x2={565} y2={448} bend={[530, 420]} sleeve="var(--purple)" skin="#c98a5a" thumb="up" />
        <path d="M590 500 h110 l-10 -110 h-90z" fill="var(--pink)" {...S} />
        <path d="M620 390 q0 -40 25 -40 q25 0 25 40" fill="none" {...S} />
        <circle cx="645" cy="450" r="22" fill="var(--text)" {...S} strokeWidth={5} />
      </g>
      {/* glass display */}
      <g transform="translate(40 440)">
        <rect x="0" y="0" width="210" height="130" rx="12" fill="var(--text)" opacity=".4" {...S} />
        <rect x="10" y="95" width="190" height="20" rx="6" fill="#c9a06a" {...S} strokeWidth={5} />
        {[28, 82, 136].map((x) => <path key={x} d={`M${x} 90 l26 0 -13 -50z`} fill="#c9a020" {...S} strokeWidth={5} />)}
        {[55, 109].map((x) => <path key={x} d={`M${x} 40 l26 0 -13 -26z`} fill="var(--yellow)" {...S} strokeWidth={4} />)}
        <path d="M150 20 l20 20 M170 20 l-20 20" stroke="var(--text)" strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* chai cups + tray */}
      <Cup x={280} y={505} />
      <Cup x={330} y={505} />
      <g className="sc-steam" fill="none" stroke="var(--text)" strokeWidth="7" strokeLinecap="round">
        <path d="M303 495 q-10 -16 0 -30 M353 495 q-10 -16 0 -30" />
      </g>
      <rect y="590" width="800" height="170" fill="#c9a06a" />
      <rect y="590" width="800" height="12" fill="var(--ink)" />
      <rect x="0" y="650" width="800" height="10" fill="#a8236f" opacity=".0" />
      <g className="sc-twinkle" fill="var(--yellow)" {...S} strokeWidth={4}>
        <path d="M290 150 l7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7z" />
        <path d="M740 380 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
        <circle cx="720" cy="620" r="9" />
        <circle cx="90" cy="650" r="9" fill="var(--pink)" />
      </g>
    </svg>
  );
}
