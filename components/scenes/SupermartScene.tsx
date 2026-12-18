import { Arm } from "./parts";
const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Star = ({ x, y, c, d = 0 }: { x: number; y: number; c: string; d?: number }) => (
  <path className="sc-twinkle" style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 26} L${x + 7} ${y - 7} L${x + 26} ${y} L${x + 7} ${y + 7} L${x} ${y + 26} L${x - 7} ${y + 7} L${x - 26} ${y} L${x - 7} ${y - 7} Z`} fill={c} {...S} strokeWidth={4} />
);

export function SupermartScene() {
  const cols = ["var(--pink)", "var(--lime)", "var(--yellow)", "var(--text)", "var(--purple)"];
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a smiling supermarket cashier scanning groceries at the billing counter">
      <rect width="800" height="760" fill="var(--purple)" />
      {/* shelves */}
      {[150, 270].map((y, r) => (
        <g key={y}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={20 + i * 110} y={y - 70 + (i % 3) * 8} width="80" height={70 - (i % 3) * 8} rx="10" fill={cols[(i + r * 2) % 5]} {...S} strokeWidth={6} />
          ))}
          <rect x="-10" y={y} width="820" height="20" rx="6" fill="#c9a06a" {...S} strokeWidth={6} />
        </g>
      ))}
      <rect x="250" y="20" width="300" height="60" rx="14" fill="var(--yellow)" {...S} />
      <text x="400" y="62" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="28" fill={INK}>BILLING</text>
      {/* floor band */}
      <rect x="-10" y="600" width="820" height="170" fill="var(--lime)" {...S} />
      <rect x="-10" y="600" width="820" height="30" fill="#6e9a16" {...S} />
      {/* cashier */}
      <path d="M270 600 C270 440 310 390 400 390 C490 390 530 440 530 600 Z" fill="var(--pink)" {...S} />
      <path d="M350 400 L400 450 L450 400" fill="var(--text)" {...S} />
      <rect x="415" y="470" width="70" height="40" rx="8" fill="var(--text)" {...S} strokeWidth={5} />
      <circle cx="400" cy="300" r="95" fill="#c98a5a" {...S} />
      <path d="M305 290 C300 190 500 190 495 290 C470 240 330 240 305 290 Z" fill="#2a1a10" {...S} />
      <path d="M350 305 q14 -14 28 0 M424 305 q14 -14 28 0" fill="none" {...S} strokeWidth={6} />
      <path d="M365 340 q35 30 70 0" fill="none" {...S} strokeWidth={6} />
      <circle cx="338" cy="335" r="10" fill="var(--pink)" opacity=".6" />
      <circle cx="462" cy="335" r="10" fill="var(--pink)" opacity=".6" />
      {/* scanning arm */}
      <Arm x1={510} y1={460} x2={545} y2={540} sleeve="var(--pink)" skin="#c98a5a" thumb="up" />
      <Arm className="sc-wave" x1={290} y1={460} x2={200} y2={520} sleeve="var(--pink)" skin="#c98a5a" thumb="down" bend={[235, 475]} />
      {/* counter + conveyor */}
      <rect x="-10" y="590" width="820" height="170" rx="10" fill="var(--yellow)" {...S} />
      <rect x="-10" y="590" width="820" height="26" fill="#c9a020" {...S} />
      <rect x="20" y="540" width="330" height="56" rx="20" fill="#2a1d55" {...S} />
      {[60, 120, 180, 240, 300].map((x) => <line key={x} x1={x} y1="556" x2={x} y2="580" stroke="#8a8f7e" strokeWidth="6" strokeLinecap="round" />)}
      <g className="sc-bob">
        <path d="M45 540 L50 470 Q95 450 140 470 L145 540 Z" fill="var(--text)" {...S} />
        <text x="95" y="515" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="22" fill={INK}>ATTA</text>
        <rect x="170" y="470" width="50" height="70" rx="8" fill="var(--text)" {...S} />
        <rect x="170" y="470" width="50" height="24" rx="6" fill="var(--purple)" {...S} strokeWidth={5} />
        <circle cx="270" cy="510" r="30" fill="var(--pink)" {...S} />
        <circle cx="318" cy="522" r="24" fill="var(--lime)" {...S} />
        <path d="M270 480 q4 -18 16 -20" fill="none" {...S} strokeWidth={5} />
      </g>
      {/* scanner + screen */}
      <rect x="560" y="470" width="150" height="100" rx="12" fill="#2a1d55" {...S} />
      <rect x="575" y="484" width="120" height="60" rx="6" fill="var(--lime)" {...S} strokeWidth={5} />
      <path d="M590 520 h30 M590 504 h60" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M170 585 L200 570 L250 580" fill="none" stroke="#8a8f7e" strokeWidth="8" />
      <path className="sc-pulse" style={{ transformOrigin: "190px 600px" }} d="M170 600 h40" stroke="var(--pink)" strokeWidth="8" strokeLinecap="round" />
      <Star x={90} y={400} c="var(--yellow)" />
      <Star x={700} y={380} c="var(--lime)" d={-0.8} />
      <Star x={620} y={230} c="var(--pink)" d={-1.5} />
      <circle cx="740" cy="440" r="8" fill="var(--text)" /><circle cx="60" cy="340" r="8" fill="var(--pink)" />
    </svg>
  );
}
