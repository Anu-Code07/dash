import { Arm } from "./parts";

const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Star = ({ x, y, c, d = 0 }: { x: number; y: number; c: string; d?: number }) => (
  <path className="sc-twinkle" style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 26} L${x + 7} ${y - 7} L${x + 26} ${y} L${x + 7} ${y + 7} L${x} ${y + 26} L${x - 7} ${y + 7} L${x - 26} ${y} L${x - 7} ${y - 7} Z`} fill={c} {...S} strokeWidth={4} />
);

export function ElectronicsScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a store sales associate demonstrating a big TV beside a wall of screens and a table of phones">
      <rect width="800" height="760" fill="var(--pink)" />
      {/* wall of screens */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={30 + i * 190} y={50} width="160" height="100" rx="10" fill={["var(--purple)", "var(--lime)", "var(--yellow)", "var(--purple)"][i]} {...S} strokeWidth={6} />
      ))}
      <circle cx="110" cy="100" r="22" fill="var(--text)" {...S} strokeWidth={5} />
      <path d="M470 80 h100 M470 110 h60" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      {/* big TV */}
      <rect x="170" y="190" width="460" height="260" rx="20" fill="#2a1d55" {...S} />
      <rect x="190" y="208" width="420" height="224" rx="10" fill="var(--yellow)" {...S} strokeWidth={5} />
      <circle className="sc-pulse" style={{ transformOrigin: "400px 320px" }} cx="400" cy="320" r="46" fill="var(--pink)" {...S} />
      <path d="M385 295 L425 320 L385 345 Z" fill="var(--text)" {...S} strokeWidth={5} />
      <path d="M230 400 l60 -50 l50 30 l70 -60" fill="none" stroke="var(--purple)" strokeWidth="8" strokeLinecap="round" />
      <rect x="340" y="450" width="120" height="20" fill="#8a8f7e" {...S} />
      {/* floor + table */}
      <rect x="-10" y="610" width="820" height="160" fill="var(--purple)" {...S} />
      <rect x="-10" y="610" width="820" height="26" fill="#4a33b0" {...S} />
      {/* associate */}
      <path d="M290 640 C280 500 320 450 400 450 C480 450 520 500 510 640 Z" fill="var(--lime)" {...S} />
      <path d="M365 455 L400 495 L435 455" fill="var(--text)" {...S} />
      <rect x="440" y="520" width="44" height="24" rx="6" fill="var(--ink)" />
      <circle cx="400" cy="370" r="82" fill="#e0a878" {...S} />
      <path d="M322 360 C320 270 480 270 478 360 C455 320 345 320 322 360 Z" fill="#2a1a10" {...S} />
      <path d="M355 380 q13 -13 26 0 M420 380 q13 -13 26 0" fill="none" {...S} strokeWidth={6} />
      <path d="M368 412 q32 28 64 0" fill="none" {...S} strokeWidth={6} />
      {/* right arm pointing up at the TV */}
      <Arm className="sc-wave" x1={485} y1={495} x2={575} y2={415} sleeve="var(--lime)" skin="#e0a878" thumb="up" />
      {/* left arm resting toward the phone table */}
      <Arm x1={315} y1={495} x2={272} y2={558} sleeve="var(--lime)" skin="#e0a878" thumb="down" />
      {/* phone table */}
      <rect x="40" y="600" width="210" height="30" rx="8" fill="#c9a06a" {...S} />
      <path d="M70 630 v110 M220 630 v110" {...S} />
      {[0, 1, 2].map((i) => <rect key={i} x={65 + i * 60} y={540} width="42" height="62" rx="8" fill={["var(--text)", "var(--yellow)", "var(--lime)"][i]} {...S} strokeWidth={5} />)}
      {/* price tags */}
      <g className="sc-sway" style={{ transformOrigin: "660px 560px" }}>
        <rect x="610" y="560" width="140" height="80" rx="10" fill="var(--yellow)" {...S} />
        <text x="680" y="610" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="26" fill={INK}>SALE</text>
      </g>
      <Star x={90} y={300} c="var(--yellow)" />
      <Star x={720} y={260} c="var(--lime)" d={-0.9} />
      <Star x={680} y={470} c="var(--text)" d={-1.6} />
      <circle cx="60" cy="440" r="8" fill="var(--lime)" />
    </svg>
  );
}
