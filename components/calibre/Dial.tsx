import React, { useId } from "react";

export const SEASON_YEARS = ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"];

type DialProps = {
  /** Index into SEASON_YEARS the hour hand points at. */
  active: number;
  /** Text set around the chapter ring. */
  ring?: string;
  /** Photo shown in the centre aperture. */
  photo?: { src: string; alt: string; x: number; y: number; scale?: number; w: number; h: number };
  label: string;
  showYears?: boolean;
  /** Override hand angles (degrees) — used by the live time-zone dials. */
  hourDeg?: number;
  minuteDeg?: number;
  secondDeg?: number;
  sweep?: boolean;
  /** Large text set in the centre of the dial (seasons dial). */
  center?: string;
  className?: string;
};

/**
 * Titanium-bezel watch dial drawn in a 620×620 box.
 * The second hand is the one Perugia flame on the page.
 */
export const Dial: React.FC<DialProps> = ({
  active,
  ring,
  photo,
  label,
  showYears = true,
  hourDeg,
  minuteDeg,
  secondDeg,
  sweep = true,
  center,
  className,
}) => {
  const uid = useId().replace(/:/g, "");
  const C = 310;
  const r2d = (n: number) => Math.round(n * 100) / 100;
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i * 6 * Math.PI) / 180;
    const big = i % 5 === 0;
    const r1 = big ? 268 : 278;
    const r2 = 289;
    return { x1: r2d(C + r1 * Math.sin(a)), y1: r2d(C - r1 * Math.cos(a)), x2: r2d(C + r2 * Math.sin(a)), y2: r2d(C - r2 * Math.cos(a)), big };
  });
  const hDeg = hourDeg ?? active * 30;
  const mDeg = minuteDeg ?? active * 30 + 96;
  const apR = 150;
  const s = photo?.scale ?? 1;
  const inner = apR + 14;

  return (
    <svg viewBox="0 0 620 620" className={`c17-dial ${className ?? ""}`} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`ti${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1f2f3" />
          <stop offset=".42" stopColor="#a7acb0" />
          <stop offset=".52" stopColor="#dfe2e4" />
          <stop offset=".7" stopColor="#8d9398" />
          <stop offset="1" stopColor="#c9cdd0" />
        </linearGradient>
        <radialGradient id={`face${uid}`} cx=".5" cy=".42" r=".6">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f2f3f2" />
        </radialGradient>
        <linearGradient id={`fl${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffb000" />
          <stop offset=".55" stopColor="#ff3b1f" />
          <stop offset="1" stopColor="#ff3b1f" stopOpacity=".2" />
        </linearGradient>
        <path id={`arc${uid}`} d={`M${C},${C} m-232,0 a232,232 0 1,1 464,0 a232,232 0 1,1 -464,0`} />
        <clipPath id={`ap${uid}`}>
          <circle cx={C} cy={C} r={apR} />
        </clipPath>
      </defs>

      {/* bezel + case */}
      <circle cx={C} cy={C} r={303} fill="none" stroke={`url(#ti${uid})`} strokeWidth={16} />
      <circle cx={C} cy={C} r={294} fill={`url(#face${uid})`} stroke="#c6cacd" />

      {ticks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={t.big ? "#c39a45" : "#a9aeb2"} strokeWidth={t.big ? 4 : 1.4} strokeLinecap="round" />
      ))}

      {ring && (
        <text fontFamily="Onest, sans-serif" fontSize={11.5} letterSpacing={0.6} fill="#3b4045">
          <textPath href={`#arc${uid}`}>{ring}</textPath>
        </text>
      )}

      {showYears &&
        SEASON_YEARS.map((y, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const r = 196;
          return (
            <text
              key={y}
              className="yr num"
              x={r2d(C + r * Math.sin(a))}
              y={r2d(C - r * Math.cos(a) + 7)}
              textAnchor="middle"
              fontFamily="Forum, serif"
              fontSize={20}
              fill={i === active ? "#9c7a2e" : "#8a9095"}
            >
              {y}
            </text>
          );
        })}

      {photo ? (
        <g>
          <circle cx={C} cy={C} r={apR + 8} fill="#ffffff" stroke="#d5d8da" />
          <g clipPath={`url(#ap${uid})`}>
            <rect x={C - apR} y={C - apR} width={apR * 2} height={apR * 2} fill="#e9ebec" />
            <image href={photo.src} x={C - photo.x * s} y={C - photo.y * s} width={photo.w * s} height={photo.h * s} preserveAspectRatio="xMidYMid slice">
              <title>{photo.alt}</title>
            </image>
          </g>
          <circle cx={C} cy={C} r={apR} fill="none" stroke="rgba(23,25,27,.35)" />
        </g>
      ) : (
        <>
          <circle cx={C} cy={C} r={120} fill="none" stroke="#e3e5e7" />
        </>
      )}

      {/* hands */}
      {photo ? (
        // Date-style pointer outside the aperture: points at the current season without covering it.
        <g style={{ transform: `rotate(${hDeg}deg)`, transformOrigin: "310px 310px" }} className="hour">
          <path d={`M${C},${C - 166} L${C - 9},${C - 182} L${C + 9},${C - 182} Z`} fill="#c39a45" />
        </g>
      ) : (
        <g strokeLinecap="round">
          <line className="hour" x1={C} y1={C + 18} x2={C} y2={C - (minuteDeg === undefined ? 172 : 150)} stroke="#24272a" strokeWidth={11} style={{ transform: `rotate(${hDeg}deg)` }} />
          {minuteDeg !== undefined && (
            <line className="min" x1={C} y1={C + 24} x2={C} y2={C - 222} stroke="#656c72" strokeWidth={6} style={{ transform: `rotate(${mDeg}deg)` }} />
          )}
        </g>
      )}
      <g className={sweep ? "sec" : undefined} style={secondDeg !== undefined ? { transform: `rotate(${secondDeg}deg)`, transformOrigin: "310px 310px" } : undefined}>
        <path d={`M${C - 3},${photo ? C - inner : C + 34} L${C},${C - 250} L${C + 3},${photo ? C - inner : C + 34} Z`} fill={`url(#fl${uid})`} />
        <path d={`M${C},${C - 262} C${C - 13},${C - 232} ${C - 15},${C - 212} ${C},${C - 192} C${C + 15},${C - 212} ${C + 12},${C - 236} ${C},${C - 262} Z`} fill="#ff3b1f" />
        <path d={`M${C},${C - 238} C${C - 6},${C - 222} ${C - 6},${C - 210} ${C},${C - 200} C${C + 6},${C - 210} ${C + 5},${C - 224} ${C},${C - 238} Z`} fill="#ffb000" />
      </g>
      {center && (
        // Date window: sits over the hands like a watch's aperture plate.
        <g>
          <rect x={C - 66} y={C + 58} width={132} height={52} rx={26} fill="#ffffff" stroke="#d5d8da" />
          <text className="num" x={C} y={C + 97} textAnchor="middle" fontFamily="Forum, serif" fontSize={38} fill="#8a6a22">
            {center}
          </text>
        </g>
      )}
      {!photo && <circle cx={C} cy={C} r={12} fill="#c39a45" stroke="#ffffff" strokeWidth={3} />}
    </svg>
  );
};
