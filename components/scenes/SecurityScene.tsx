import { Arm } from "./parts";

const S = { stroke: "var(--ink)", strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function SecurityScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a friendly security guard in uniform at a residential gate with a boom barrier and guard cabin under a night sky">
      <rect width="800" height="760" fill="#2a1d55" />
      <circle cx="140" cy="130" r="62" fill="var(--yellow)" {...S} />
      <circle cx="165" cy="115" r="52" fill="#2a1d55" />
      <g className="sc-twinkle" fill="var(--text)" {...S} strokeWidth={4}>
        <path d="M360 90 l7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7z" />
        <path d="M560 160 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
        <path d="M700 70 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z" />
        <path d="M260 220 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z" />
      </g>
      {/* buildings */}
      <rect x="560" y="260" width="240" height="380" rx="8" fill="var(--purple)" {...S} />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => <rect key={r + "" + k} x={590 + k * 65} y={290 + r * 80} width="38" height="48" rx="5" fill={(r + k) % 2 ? "var(--yellow)" : "#4a33b0"} {...S} strokeWidth={5} />))}
      <rect x="0" y="320" width="150" height="320" rx="8" fill="var(--pink)" {...S} />
      {[0, 1, 2].map((r) => <rect key={r} x="50" y={350 + r * 90} width="40" height="50" rx="5" fill="var(--yellow)" {...S} strokeWidth={5} />)}
      {/* ground */}
      <rect y="640" width="800" height="120" fill="#4a33b0" />
      <rect y="640" width="800" height="14" fill="var(--ink)" />
      {[50, 250, 450, 650].map((x) => <rect key={x} x={x} y="705" width="100" height="14" rx="7" fill="var(--text)" opacity=".7" />)}
      {/* cabin */}
      <g transform="translate(20 430)">
        <rect x="0" y="40" width="190" height="170" rx="10" fill="var(--lime)" {...S} />
        <path d="M-14 50 L95 -10 L204 50 Z" fill="#6e9a16" {...S} />
        <rect x="26" y="76" width="80" height="62" rx="8" fill="var(--yellow)" {...S} />
        <rect x="124" y="90" width="40" height="120" rx="6" fill="#6e9a16" {...S} strokeWidth={5} />
      </g>
      {/* boom barrier */}
      <rect x="650" y="540" width="60" height="100" rx="10" fill="var(--yellow)" {...S} />
      <g className="sc-sway" style={{ transformOrigin: "670px 560px" }}>
        <rect x="380" y="540" width="300" height="34" rx="12" fill="var(--text)" {...S} />
        {[410, 470, 530, 590].map((x) => <path key={x} d={`M${x} 542 l24 0 -16 30 -24 0z`} fill="var(--pink)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />)}
      </g>
      <circle cx="680" cy="600" r="9" fill="var(--pink)" {...S} strokeWidth={4} />
      {/* guard */}
      <g className="sc-bob">
        <rect x="345" y="570" width="46" height="100" rx="16" fill="#2a1d55" {...S} />
        <rect x="410" y="570" width="46" height="100" rx="16" fill="#2a1d55" {...S} />
        <rect x="325" y="650" width="76" height="40" rx="18" fill="var(--ink)" {...S} />
        <rect x="405" y="650" width="76" height="40" rx="18" fill="var(--ink)" {...S} />
        <rect x="312" y="330" width="176" height="270" rx="44" fill="var(--purple)" {...S} />
        <path d="M385 335 L400 395 L415 335" fill="var(--text)" {...S} strokeWidth={5} />
        <rect x="425" y="400" width="42" height="30" rx="5" fill="var(--yellow)" {...S} strokeWidth={5} />
        <rect x="312" y="520" width="176" height="22" fill="var(--ink)" />
        <rect x="380" y="516" width="40" height="30" rx="5" fill="var(--yellow)" {...S} strokeWidth={5} />
        <path d="M335 380 h40" stroke="var(--yellow)" strokeWidth="8" strokeLinecap="round" />
        <circle cx="400" cy="215" r="80" fill="#e0a878" {...S} />
        <path d="M312 190 Q310 105 400 105 Q490 105 488 190 Z" fill="var(--purple)" {...S} />
        <rect x="296" y="180" width="208" height="24" rx="12" fill="#4a33b0" {...S} />
        <circle cx="400" cy="145" r="14" fill="var(--yellow)" {...S} strokeWidth={5} />
        <path d="M360 235 Q370 225 380 235 M420 235 Q430 225 440 235" fill="none" {...S} strokeWidth={6} />
        <path d="M368 258 Q400 292 432 258" fill="var(--text)" {...S} strokeWidth={6} />
        <circle cx="345" cy="258" r="10" fill="var(--pink)" opacity=".6" />
        <circle cx="455" cy="258" r="10" fill="var(--pink)" opacity=".6" />
        {/* left arm resting at side */}
        <Arm x1={322} y1={372} x2={303} y2={472} sleeve="var(--purple)" skin="#e0a878" thumb="up" />
      </g>
      {/* torch arm + beam, held out to the right */}
      <g className="sc-sway" style={{ transformOrigin: "478px 372px" }}>
        <path d="M560 452 L780 380 L780 540 Z" fill="var(--yellow)" opacity=".35" />
        <Arm x1={482} y1={372} x2={540} y2={430} sleeve="var(--purple)" skin="#e0a878" thumb="up" />
        <rect x="528" y="436" width="54" height="30" rx="8" fill="#8a8f7e" {...S} strokeWidth={5} />
        <rect x="576" y="430" width="16" height="42" rx="5" fill="var(--yellow)" {...S} strokeWidth={5} />
      </g>
    </svg>
  );
}
