import { Arm } from "./parts";
const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function SalonScene() {
  return (
    <svg className="scene" viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a stylist cutting a smiling customer's hair in a salon chair with a round bulb mirror, hair dryer and plants">
      <rect width="800" height="760" fill="var(--lime)" />
      <g fill="#6e9a16" opacity=".5">
        {[100, 300, 500, 700].map((x) => <circle key={x} cx={x} cy={70 + (x % 3) * 30} r="44" />)}
      </g>
      {/* round mirror with bulbs */}
      <circle cx="400" cy="250" r="190" fill="var(--text)" {...S} />
      <circle cx="400" cy="250" r="160" fill="var(--purple)" {...S} />
      <path d="M300 180 Q340 130 400 120" fill="none" stroke="var(--text)" strokeWidth="12" strokeLinecap="round" opacity=".6" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={400 + Math.cos(a) * 175} cy={250 + Math.sin(a) * 175} r="11" fill="var(--yellow)" {...S} strokeWidth={5} />;
      })}
      {/* plants */}
      <path d="M90 600 L100 520 L170 520 L180 600 Z" fill="var(--pink)" {...S} />
      <path d="M135 520 Q70 450 90 380 Q140 430 135 520 M135 520 Q150 420 190 360 Q200 440 135 520 M135 520 Q210 470 240 430 Q230 500 135 520" fill="#6e9a16" {...S} strokeWidth={6} />
      <path d="M640 600 L650 530 L720 530 L730 600 Z" fill="var(--yellow)" {...S} />
      <path d="M685 530 Q640 460 660 400 Q700 450 685 530 M685 530 Q720 440 760 410 Q760 490 685 530" fill="#6e9a16" {...S} strokeWidth={6} />
      {/* floor */}
      <rect x="0" y="600" width="800" height="160" fill="#2a1d55" />
      <rect x="0" y="600" width="800" height="20" fill="var(--pink)" {...S} />
      {[100, 300, 500, 700].map((x) => <path key={x} d={`M${x} 640 l60 0 M${x - 30} 690 l60 0`} stroke="#4a33b0" strokeWidth="8" strokeLinecap="round" />)}
      {/* chair */}
      <rect x="320" y="560" width="160" height="24" rx="8" fill="#8a8f7e" {...S} />
      <rect x="388" y="584" width="24" height="60" fill="#8a8f7e" {...S} strokeWidth={6} />
      <ellipse cx="400" cy="660" rx="90" ry="22" fill="var(--ink)" {...S} />
      <path d="M290 570 Q280 460 330 440 L470 440 Q520 460 510 570 Z" fill="var(--pink)" {...S} />
      {/* customer */}
      <path d="M320 560 L330 400 Q335 360 400 355 Q465 360 470 400 L480 560 Z" fill="var(--yellow)" {...S} />
      <path d="M290 380 L510 380 L540 560 L260 560 Z" fill="var(--text)" {...S} opacity="0" />
      <path d="M300 395 Q400 440 500 395 L520 600 L280 600 Z" fill="var(--text)" {...S} />
      <circle cx="400" cy="270" r="76" fill="#e0a878" {...S} />
      <path d="M324 270 Q310 180 400 178 Q490 180 476 270 Q440 215 400 220 Q360 215 324 270 Z" fill="#2a1a10" {...S} />
      <path d="M362 282 Q374 268 386 282 M414 282 Q426 268 438 282" fill="none" {...S} strokeWidth={6} />
      <path d="M372 308 Q400 332 428 308" fill="none" {...S} />
      <circle cx="352" cy="304" r="11" fill="var(--pink)" opacity=".7" />
      <circle cx="448" cy="304" r="11" fill="var(--pink)" opacity=".7" />
      {/* stylist (left, big) */}
      <path d="M40 640 L50 450 Q60 400 120 395 L200 395 Q250 400 255 450 L265 640 Z" fill="var(--purple)" {...S} />
      <path d="M120 395 L150 450 L185 395" fill="var(--text)" {...S} strokeWidth={6} />
      <circle cx="150" cy="300" r="70" fill="#c98a5a" {...S} />
      <path d="M80 300 Q70 210 150 208 Q235 210 222 300 Q200 245 150 250 Q100 245 80 300 Z" fill="#2a1a10" {...S} />
      <path d="M118 312 Q130 298 142 312 M162 312 Q174 298 186 312" fill="none" {...S} strokeWidth={6} />
      <path d="M126 335 Q152 355 178 335" fill="none" {...S} />
      {/* stylist arm with scissors */}
      <Arm x1={60} y1={440} x2={60} y2={540} sleeve="var(--purple)" skin="#c98a5a" thumb="up" />
      <g className="sc-wave" style={{ transformOrigin: "245px 430px" }}>
        <Arm x1={245} y1={430} x2={310} y2={340} sleeve="var(--purple)" skin="#c98a5a" thumb="down" />
        <path d="M335 305 L365 225 M342 308 L388 245" {...S} stroke="#8a8f7e" strokeWidth={9} />
        <circle cx="330" cy="322" r="9" fill="none" {...S} strokeWidth={5} />
      </g>
      {/* hair dryer */}
      <g className="sc-sway" style={{ transformOrigin: "640px 330px" }}>
        <path d="M600 300 Q600 260 650 260 L720 270 L720 320 L650 330 Q600 340 600 300 Z" fill="var(--pink)" {...S} />
        <path d="M640 330 L650 400 L680 400 L675 325 Z" fill="var(--purple)" {...S} />
      </g>
      <g className="sc-twinkle" fill="var(--yellow)" {...S} strokeWidth={5}>
        <path d="M560 120 l8 22 22 8 -22 8 -8 22 -8 -22 -22 -8 22 -8z" />
        <path d="M70 160 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" />
        <path d="M740 200 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
      </g>
      <text x="400" y="725" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="26" fill="var(--text)">FRESH CUT</text>
    </svg>
  );
}
