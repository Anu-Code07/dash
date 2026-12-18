/**
 * Shared body parts so every character's arms and hands look the same:
 * an outlined sleeve tube ending in a simple cartoon mitten (palm + thumb).
 */
const INK = "var(--ink)";

export const SKIN = { light: "#e0a878", mid: "#c98a5a", deep: "#8d5a3b" } as const;

interface ArmProps {
  /** shoulder */
  x1: number;
  y1: number;
  /** wrist: where the hand starts */
  x2: number;
  y2: number;
  /** sleeve colour */
  sleeve: string;
  skin?: string;
  /** which side the thumb sits on (flip for the other arm) */
  thumb?: "up" | "down";
  /** optional elbow control point for a gentle curve */
  bend?: [number, number];
  className?: string;
  /** rotate pivot for animation, defaults to the shoulder */
  style?: React.CSSProperties;
}

/** Hand drawn in local space pointing along +x, wrist at the origin. */
function HandShape({ skin, t, cuff }: { skin: string; t: number; cuff: string }) {
  return (
    <>
      {/* cuff breaks up the sleeve so the arm never reads as a plain tube */}
      <rect x={-10} y={-25} width={16} height={50} rx={6} fill={cuff} stroke={INK} strokeWidth={5} />
      {/* thumb */}
      <rect x={10} y={t < 0 ? -36 : 14} width={18} height={24} rx={9} fill={skin} stroke={INK} strokeWidth={5} transform={`rotate(${28 * t} 19 ${t < 0 ? -24 : 26})`} />
      {/* palm + fingers: a wide rounded mitten */}
      <rect x={4} y={-21} width={44} height={42} rx={14} fill={skin} stroke={INK} strokeWidth={5} />
      <path d="M32 -7 H47 M32 7 H47" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </>
  );
}

export function Arm({ x1, y1, x2, y2, sleeve, skin = SKIN.mid, thumb = "up", bend, className, style }: ArmProps) {
  const d = bend ? `M${x1} ${y1} Q${bend[0]} ${bend[1]} ${x2} ${y2}` : `M${x1} ${y1} L${x2} ${y2}`;
  const [fx, fy] = bend ?? [x1, y1];
  const angle = (Math.atan2(y2 - fy, x2 - fx) * 180) / Math.PI;
  const t = thumb === "up" ? -1 : 1;
  return (
    <g className={`arm ${className ?? ""}`} style={{ transformOrigin: `${x1}px ${y1}px`, ...style }}>
      <path d={d} fill="none" stroke={INK} strokeWidth={52} strokeLinecap="round" />
      <path d={d} fill="none" stroke={sleeve} strokeWidth={38} strokeLinecap="round" />
      <g transform={`translate(${x2} ${y2}) rotate(${angle})`}>
        <HandShape skin={skin} t={t} cuff="var(--text)" />
      </g>
    </g>
  );
}

/** Same hand on its own, for when the arm is hidden behind something. */
export function Hand({ x, y, angle = 0, skin = SKIN.mid, thumb = "up", cuff = "var(--text)" }: { x: number; y: number; angle?: number; skin?: string; thumb?: "up" | "down"; cuff?: string }) {
  return (
    <g className="arm" transform={`translate(${x} ${y}) rotate(${angle})`}>
      <HandShape skin={skin} t={thumb === "up" ? -1 : 1} cuff={cuff} />
    </g>
  );
}
