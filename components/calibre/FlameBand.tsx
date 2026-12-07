import React from "react";

/*
 * The Perugia flame: jagged flame tongues traced as stacked colour contours,
 * after the pattern on Sir Safety Perugia's shorts. Drawn from a seed so the
 * server and client render identical paths.
 */

const CONTOURS = ["#ffd200", "#ff3b1f", "#18b85a", "#1e6bff", "#ff3fa4", "#22c7e8"];

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const r1 = (n: number) => Math.round(n * 10) / 10;

type Props = {
  seed?: number;
  /** Height of the drawing in viewBox units; width is always 1600. */
  height?: number;
  /** Fill colour under the last contour (the band's base). */
  base?: string;
  className?: string;
};

export const FlameBand: React.FC<Props> = ({ seed = 17, height = 220, base = "#17191b", className }) => {
  const rand = rng(seed);
  const W = 1600;
  const step = 13; // gap between contours: black shows between the colours, as on the shorts
  const stroke = 6;
  const colors = CONTOURS;
  const depth = step * (colors.length + 1);
  const floor = height - depth - 12; // lowest valley of the top contour

  // Flame tongues: tall thin peaks, uneven, with occasional small shoulders.
  const pts: [number, number][] = [[-40, floor]];
  let x = -40;
  while (x < W + 40) {
    const w = 26 + rand() * 46;
    const peak = height * 0.14 + rand() * (floor - height * 0.14) * 0.8;
    x += w * 0.55;
    pts.push([r1(x), r1(peak)]);
    if (w > 48 && rand() > 0.55) {
      x += w * 0.18;
      pts.push([r1(x), r1(peak + (floor - peak) * (0.35 + rand() * 0.25))]);
      x += w * 0.14;
      pts.push([r1(x), r1(peak + 18 + rand() * 30)]);
    }
    x += w * 0.45;
    pts.push([r1(x), r1(floor - rand() * 18)]);
  }

  const line = (dy: number) => "M" + pts.map(([px, py]) => `${px},${r1(py + dy)}`).join(" L");

  return (
    <svg className={`c17-flameband ${className ?? ""}`} viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {/* the dark flame body, then the colour contours inside it */}
      <path d={`${line(0)} L${W + 40},${height + 2} L-40,${height + 2} Z`} fill={base} />
      {colors.map((c, i) => (
        <path key={c} d={line((i + 1) * step)} fill="none" stroke={c} strokeWidth={stroke} strokeLinejoin="miter" strokeMiterlimit={10} />
      ))}
    </svg>
  );
};
