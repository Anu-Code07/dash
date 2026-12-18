/**
 * Full-bleed vector illustration of a lunch-rush kitchen, in the Dash sticker style.
 * Pure SVG, so it stays sharp at any screen size. Steam and flames move via CSS.
 */
const INK = "var(--ink)";
const S = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function KitchenScene() {
  return (
    <svg className="kscene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a busy restaurant kitchen at lunch rush: a chef at the tandoor, steaming pots and order tickets">
      {/* wall + tiles */}
      <rect width="1600" height="1000" fill="#1a1c17" />
      <g stroke="#24271f" strokeWidth="3">
        {Array.from({ length: 21 }, (_, i) => <line key={"v" + i} x1={i * 80} y1="0" x2={i * 80} y2="700" />)}
        {Array.from({ length: 9 }, (_, i) => <line key={"h" + i} x1="0" y1={i * 80} x2="1600" y2={i * 80} />)}
      </g>

      {/* hanging lamps */}
      {[260, 800, 1340].map((x, i) => (
        <g key={x} className="lamp" style={{ animationDelay: `${i * -1.3}s`, transformOrigin: `${x}px 0px` }}>
          <line x1={x} y1="0" x2={x} y2="120" stroke="#3a3f30" strokeWidth="6" />
          <circle cx={x} cy="190" r="120" fill="var(--yellow)" opacity=".08" />
          <path d={`M${x - 70} 190 Q${x} 90 ${x + 70} 190 Z`} fill="var(--yellow)" {...S} />
          <circle cx={x} cy="196" r="16" fill="#fff6c9" {...S} strokeWidth={5} />
        </g>
      ))}

      {/* ticket rail with orders */}
      <rect x="980" y="300" width="520" height="16" rx="8" fill="#3a3f30" />
      {[
        { x: 1000, r: -4, t: "TABLE 4", hot: false },
        { x: 1130, r: 3, t: "PARCEL x6", hot: false },
        { x: 1260, r: -2, t: "2 COOKS?", hot: true },
        { x: 1390, r: 5, t: "TABLE 9", hot: false },
      ].map((k) => (
        <g key={k.x} transform={`rotate(${k.r} ${k.x + 50} 300)`}>
          <rect x={k.x} y="296" width="100" height="130" rx="6" fill={k.hot ? "var(--pink)" : "var(--text)"} {...S} strokeWidth={5} />
          <text x={k.x + 50} y="332" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontWeight="700" fontSize="12" fill={INK}>{k.t}</text>
          {[352, 372, 392].map((y) => <line key={y} x1={k.x + 16} y1={y} x2={k.x + 84 - (y % 3) * 8} y2={y} stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".55" />)}
        </g>
      ))}

      {/* shelf with jars */}
      <rect x="90" y="360" width="520" height="22" rx="6" fill="#3a3f30" />
      {[
        { x: 120, h: 80, c: "var(--lime)" },
        { x: 210, h: 110, c: "var(--pink)" },
        { x: 310, h: 70, c: "var(--yellow)" },
        { x: 400, h: 95, c: "var(--purple)" },
        { x: 500, h: 75, c: "var(--lime)" },
      ].map((j) => (
        <g key={j.x}>
          <rect x={j.x} y={360 - j.h} width="70" height={j.h} rx="14" fill={j.c} {...S} strokeWidth={5} />
          <rect x={j.x + 10} y={360 - j.h - 16} width="50" height="20" rx="5" fill="var(--text)" {...S} strokeWidth={5} />
        </g>
      ))}

      {/* steam (behind pots) */}
      <g className="steam" fill="none" stroke="var(--text)" strokeWidth="14" strokeLinecap="round" opacity=".55">
        <path d="M250 560 C 210 500, 300 470, 255 410 S 300 320, 260 270" />
        <path d="M380 560 C 340 490, 430 460, 385 395 S 430 300, 390 240" style={{ animationDelay: "-1.2s" }} />
        <path d="M520 560 C 480 505, 560 470, 520 420 S 560 340, 525 300" style={{ animationDelay: "-2.1s" }} />
      </g>

      {/* counter */}
      <rect x="-20" y="690" width="1640" height="330" fill="var(--lime)" {...S} />
      <rect x="-20" y="690" width="1640" height="44" fill="#9ccf2c" {...S} />

      {/* big pot */}
      <g>
        <path d="M170 560 h420 v120 a40 40 0 0 1 -40 40 h-340 a40 40 0 0 1 -40 -40 z" fill="var(--pink)" {...S} />
        <rect x="150" y="540" width="460" height="38" rx="14" fill="#c2338a" {...S} />
        <rect x="120" y="590" width="50" height="26" rx="10" fill="#c2338a" {...S} />
        <rect x="590" y="590" width="50" height="26" rx="10" fill="#c2338a" {...S} />
        <path d="M470 545 L560 380" stroke="#c9a06a" strokeWidth="22" strokeLinecap="round" />
        <path d="M470 545 L560 380" fill="none" {...S} strokeWidth={6} />
      </g>

      {/* tandoor */}
      <g>
        <path d="M720 720 C 700 560, 740 470, 860 470 C 980 470, 1020 560, 1000 720 Z" fill="var(--purple)" {...S} />
        <ellipse cx="860" cy="478" rx="110" ry="30" fill="#2a1d55" {...S} />
        <g className="flame">
          <path d="M800 480 C 800 430, 840 440, 830 400 C 870 420, 880 450, 880 480 Z" fill="var(--yellow)" {...S} strokeWidth={5} />
          <path d="M850 480 C 850 440, 890 430, 900 395 C 930 430, 925 460, 915 480 Z" fill="var(--pink)" {...S} strokeWidth={5} />
        </g>
        {/* naan on the wall of the tandoor */}
        <ellipse cx="860" cy="610" rx="70" ry="38" fill="#f3d38b" {...S} strokeWidth={5} transform="rotate(-8 860 610)" />
        {[[835, 600], [870, 620], [890, 598]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="#b07a2c" />)}
      </g>

      {/* chef */}
      <g className="chef">
        {/* body */}
        <path d="M1080 1010 C 1080 820, 1120 760, 1230 760 C 1340 760, 1380 820, 1380 1010 Z" fill="var(--text)" {...S} />
        <path d="M1170 800 L1230 860 L1290 800" fill="none" {...S} />
        {[880, 930].map((y) => <circle key={y} cx="1230" cy={y} r="9" fill={INK} />)}
        {/* arm with skewer toward the tandoor */}
        <g className="arm">
          <path d="M1110 840 C 1060 800, 1030 760, 1000 700" fill="none" stroke="var(--text)" strokeWidth="58" strokeLinecap="round" />
          <path d="M1110 840 C 1060 800, 1030 760, 1000 700" fill="none" {...S} strokeWidth={7} opacity=".0" />
          <circle cx="995" cy="690" r="30" fill="#c98a5a" {...S} />
          <line x1="995" y1="690" x2="900" y2="520" stroke="#8a8f7e" strokeWidth="10" strokeLinecap="round" />
        </g>
        {/* head */}
        <circle cx="1230" cy="690" r="78" fill="#c98a5a" {...S} />
        <path d="M1185 700 q12 10 24 0 M1250 700 q12 10 24 0" fill="none" {...S} strokeWidth={6} />
        <path d="M1205 735 q25 18 50 0" fill="none" {...S} strokeWidth={6} />
        <path d="M1180 655 q50 -20 100 0" fill="none" stroke="#3a2416" strokeWidth="10" strokeLinecap="round" />
        {/* hat */}
        <path d="M1160 640 v-40 h140 v40 z" fill="var(--text)" {...S} />
        <path d="M1150 610 C 1110 560, 1160 500, 1200 530 C 1210 480, 1270 480, 1270 530 C 1320 500, 1360 570, 1310 610 Z" fill="var(--text)" {...S} />
        {/* sweat drop: it's lunch rush */}
        <path className="drop" d="M1320 640 c-14 20 -14 34 0 34 c14 0 14 -14 0 -34 z" fill="#7fd4ff" {...S} strokeWidth={4} />
      </g>

      {/* sparkles */}
      {[[640, 120, "var(--lime)"], [1520, 520, "var(--pink)"], [700, 300, "var(--yellow)"], [60, 520, "var(--purple)"]].map(([x, y, c], i) => (
        <path key={i} className="spark" style={{ animationDelay: `${i * -0.7}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${+y - 30} L${+x + 8} ${+y - 8} L${+x + 30} ${y} L${+x + 8} ${+y + 8} L${x} ${+y + 30} L${+x - 8} ${+y + 8} L${+x - 30} ${y} L${+x - 8} ${+y - 8} Z`} fill={c as string} {...S} strokeWidth={4} />
      ))}
    </svg>
  );
}
