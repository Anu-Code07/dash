import { Arm } from "./parts";

const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Star = ({ x, y, c, d = 0 }: { x: number; y: number; c: string; d?: number }) => (
  <path className="sc-twinkle" style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 26} L${x + 7} ${y - 7} L${x + 26} ${y} L${x + 7} ${y + 7} L${x} ${y + 26} L${x - 7} ${y + 7} L${x - 26} ${y} L${x - 7} ${y - 7} Z`} fill={c} {...S} strokeWidth={4} />
);

export function MaidScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a home-help worker in a saree mopping a sparkling floor in a bright apartment">
      <rect width="800" height="760" fill="var(--yellow)" />
      {/* window with sun */}
      <rect x="470" y="70" width="260" height="240" rx="18" fill="var(--text)" {...S} />
      <path d="M600 70 V310 M470 190 H730" {...S} />
      <g className="sc-spin" style={{ transformOrigin: "535px 130px" }}>
        {[0, 45, 90, 135].map((a) => <line key={a} x1="535" y1="95" x2="535" y2="165" stroke="var(--pink)" strokeWidth="8" strokeLinecap="round" transform={`rotate(${a} 535 130)`} />)}
      </g>
      <circle cx="535" cy="130" r="26" fill="var(--yellow)" {...S} strokeWidth={6} />
      {/* picture + plant */}
      <rect x="70" y="100" width="170" height="120" rx="10" fill="var(--purple)" {...S} />
      <circle cx="155" cy="160" r="30" fill="var(--pink)" {...S} strokeWidth={5} />
      <g className="sc-sway" style={{ transformOrigin: "680px 560px" }}>
        <path d="M680 560 C640 480 620 440 640 400 C680 440 690 500 680 560 Z" fill="var(--lime)" {...S} />
        <path d="M680 560 C710 490 750 470 770 440 C760 500 720 540 680 560 Z" fill="#6e9a16" {...S} />
      </g>
      <path d="M635 550 h90 l-12 90 h-66 z" fill="var(--pink)" {...S} />
      {/* floor */}
      <rect x="-10" y="560" width="820" height="210" fill="var(--text)" {...S} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 200 - 40} 760 L${i * 200 + 60} 566`} stroke="#c9a020" strokeWidth="4" opacity=".5" />)}
      <ellipse cx="400" cy="680" rx="260" ry="50" fill="var(--lime)" opacity=".4" />
      {/* bucket */}
      <path d="M90 610 h120 l-14 110 h-92 z" fill="var(--purple)" {...S} />
      <ellipse cx="150" cy="610" rx="60" ry="14" fill="#7fd4ff" {...S} />
      <path d="M95 600 Q150 520 205 600" fill="none" stroke="#8a8f7e" strokeWidth="7" strokeLinecap="round" />
      {/* maid */}
      <path d="M300 720 C290 520 330 410 400 410 C470 410 510 520 500 720 Z" fill="var(--pink)" {...S} />
      <path d="M340 430 C390 520 470 560 540 470 L500 420 C470 470 430 450 400 410 Z" fill="var(--yellow)" {...S} />
      <path d="M310 640 q40 -30 90 0 t90 0" fill="none" stroke="#a8236f" strokeWidth="8" strokeLinecap="round" />
      <circle cx="400" cy="330" r="82" fill="#8d5a3b" {...S} />
      <path d="M318 320 C310 230 490 230 482 320 C460 270 340 270 318 320 Z" fill="#2a1a10" {...S} />
      <circle cx="400" cy="235" r="30" fill="#2a1a10" {...S} />
      <circle cx="400" cy="345" r="5" fill={INK} opacity="0" />
      <path d="M355 335 q13 -13 26 0 M420 335 q13 -13 26 0" fill="none" {...S} strokeWidth={6} />
      <path d="M368 370 q32 28 64 0" fill="none" {...S} strokeWidth={6} />
      <circle cx="400" cy="318" r="6" fill="var(--yellow)" {...S} strokeWidth={3} />
      <Arm x1={338} y1={455} x2={300} y2={550} sleeve="var(--pink)" skin="#8d5a3b" thumb="up" />
      <Arm x1={462} y1={460} x2={350} y2={495} sleeve="var(--pink)" skin="#8d5a3b" thumb="down" />
      {/* mop */}
      <g className="sc-sway" style={{ transformOrigin: "300px 520px" }}>
        <path d="M340 480 L246 660" stroke="#c9a06a" strokeWidth="12" strokeLinecap="round" />
        <path d="M185 660 h110 l12 50 h-134 z" fill="var(--lime)" {...S} />
      </g>
      <Star x={520} y={650} c="var(--purple)" />
      <Star x={220} y={720} c="var(--pink)" d={-0.7} />
      <Star x={620} y={720} c="var(--lime)" d={-1.4} />
      <Star x={360} y={625} c="var(--yellow)" d={-2} />
      <circle cx="90" cy="430" r="8" fill="var(--purple)" />
    </svg>
  );
}
