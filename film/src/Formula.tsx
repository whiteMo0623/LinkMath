import { type CSSProperties } from 'react';
import equations from './formulas.json';
import { fall, ink, lerp, lin, mono, ramp, xy } from './kit';
export const math = equations;
export type Name = keyof typeof equations;
export const mw = (k: Name, em: number) => (math[k].w * em) / 1000;
export const raw = (k: Name) =>
  k === 'intro'
    ? math[k].latex
    : k === 'reverse'
      ? '\\[' + math[k].latex + '\\]'
      : (k === 'attention' || k === 'qkv' ? '$$' : '$') +
        math[k].latex +
        (k === 'attention' || k === 'qkv' ? '$$' : '$');
export const codeWidth = (k: Name, px: number) => raw(k).length * px * 0.602;
export function FormulaRenderer({
  name,
  x,
  y,
  em,
  color = ink,
  style,
  build = 1,
  hide = [],
  tint = [],
  tintColor = '#0774e8',
  collapse = 0,
}: {
  name: Name;
  x: number;
  y: number;
  em: number;
  color?: string;
  style?: CSSProperties;
  build?: number;
  hide?: number[];
  tint?: number[];
  tintColor?: string;
  collapse?: number;
}) {
  const f = math[name],
    z = em / 1000;
  return (
    <svg
      width={f.w * z}
      height={f.h * z}
      viewBox={[-f.w / 2, -f.h / 2, f.w, f.h].join(' ')}
      style={{ ...xy(x - (f.w * z) / 2, y - (f.h * z) / 2), overflow: 'visible', fill: color, ...style }}
    >
      {f.glyphs.map(({ c, x: gx, y: gy, path }, i) => {
        if (hide.includes(i)) return null;
        const variable = /[Lyfxθ]/.test(c) && [0, 2, 14, 17, 20].includes(i);
        const bracket = '()'.includes(c);
        const phase =
          name === 'intro'
            ? variable
              ? 0
              : bracket
                ? 0.51
                : c === 'frac'
                  ? 0.36
                  : c === '∑'
                    ? 0.43
                    : 0.19
            : 0;
        const a = fall(build, phase + i * 0.006, phase + i * 0.006 + 0.34),
          b = ramp(collapse, (i % 4) * 0.035, 0.98);
        return (
          <path
            key={i}
            fill={tint.includes(i) ? tintColor : undefined}
            opacity={a * (1 - b * b)}
            transform={`translate(${gx * (1 - b) * (1 + (1 - a) * 0.05)} ${(gy * (0.42 + 0.58 * a) + 100 * (1 - a)) * (1 - b)}) scale(${(c === 'frac' ? a : 0.86 + 0.14 * a) * (1 - b * 0.75)} ${(bracket ? a : 0.86 + 0.14 * a) * (1 - b * 0.75)})`}
            d={path}
          />
        );
      })}
    </svg>
  );
}
// Keep the matching independent of TeX command spelling. The extra markup travels
// towards its own nearest glyph; only the visible atoms complete the transition.
function mapSource(name: Name) {
  const chars = raw(name),
    tokens: { c: string; idx: number }[] = [];
  const op: Record<string, string> = {
    '\\theta': 'θ',
    '\\sum': '∑',
    '\\in': '∈',
    '\\times': '×',
    '\\sqrt': '√',
    '\\frac': 'frac',
    '-': '−',
  };
  for (const m of chars.matchAll(/\\[a-zA-Z]+|[a-zA-Z0-9(),=\-]/g)) {
    const c = op[m[0]] ?? (m[0].length === 1 ? m[0] : '');
    if (c) tokens.push({ c, idx: m.index! + Math.floor((m[0].length - 1) / 2) });
  }
  const target = math[name].glyphs.map((g) => {
    if (g.c === 'bar') return chars.indexOf('\\sqrt') + 4;
    const i = tokens.findIndex((v) => v.c === g.c);
    if (i < 0) throw Error(name + ' missing LaTeX source for ' + g.c);
    return tokens.splice(i, 1)[0].idx;
  });
  const near = Array.from(chars, (_, j) =>
    target.reduce((best, pos, i) => (Math.abs(pos - j) < Math.abs(target[best] - j) ? i : best), 0)
  );
  return { target, near, chars };
}
const maps = new Map<Name, ReturnType<typeof mapSource>>();
for (const name of ['intro', 'attention', 'reverse', 'space', 'qkv', 'n', 'd', 'dk'] as Name[])
  maps.set(name, mapSource(name));
export function FormulaTransition({
  name,
  x,
  y,
  em,
  px,
  p,
  fromX = x,
  fromY = y,
  color = ink,
  codeColor = color,
  coalesce = 0,
  warm = true,
}: {
  name: Name;
  x: number;
  y: number;
  em: number;
  px: number;
  p: number;
  fromX?: number;
  fromY?: number;
  color?: string;
  codeColor?: string;
  coalesce?: number;
  warm?: boolean;
}) {
  const { target, near, chars } = maps.get(name)!;
  const step = px * 0.602,
    f = math[name],
    z = em / 1000;
  if (p >= 1) return <FormulaRenderer name={name} x={x} y={y} em={em} color={color} />;
  const loc = (j: number) => fromX + (j - (chars.length - 1) / 2) * step;
  const placed = f.glyphs.map((g, i) => {
    const q =
      name === 'intro'
        ? lin(p, (0.1 * target[i]) / chars.length, 0.86 + (0.14 * target[i]) / chars.length)
        : p;
    const move = ramp(q, 0.05, 1),
      arch = Math.sin(Math.PI * move) * px * (Math.abs(g.y) > 450 ? Math.sign(g.y) * 0.26 : 0);
    return { x: lerp(loc(target[i]), x + z * g.x, move), y: lerp(fromY, y + z * g.y, move) + arch, q, move };
  });
  return (
    <svg style={{ ...xy(0, 0, 1, 1), overflow: 'visible' }}>
      {Array.from(chars, (s, j) => {
        if (s === ' ') return null;
        const i = near[j],
          g = placed[i],
          matched = target[i] === j;
        const u = matched ? ramp(g.q, 0.18, 0.54) : ramp(g.q, 0.11, 0.41);
        const k = ramp(coalesce, Math.abs(j / chars.length - 0.5) * 0.48, 0.96);
        if (u >= 1 || k >= 1) return null;
        const cx = matched ? g.x : lerp(loc(j), g.x, 0.42 * u),
          cy = matched ? g.y : lerp(fromY, g.y, 0.48 * u);
        return (
          <text
            key={j}
            textAnchor="middle"
            y={px * 0.34}
            fontFamily={mono}
            fontSize={px}
            transform={`translate(${lerp(cx, 960, k)} ${lerp(cy, 540, k) + Math.sin(k * Math.PI) * Math.sin(j * 2.2) * 32}) scale(${(1 - 0.73 * k) * (1 - u * (matched ? 0.04 : 0.38))})`}
            opacity={(1 - u) * (1 - k * k)}
            fill={
              warm && !matched && g.q > 0
                ? 'color-mix(in srgb,#f85812 ' +
                  Math.round(ramp(g.q, 0, 0.24) * 100) +
                  '%, ' +
                  codeColor +
                  ')'
                : codeColor
            }
          >
            {s}
          </text>
        );
      })}
      {p > 0 &&
        f.glyphs.map((g, i) => {
          const { x: gx, y: gy, q, move } = placed[i];
          const rise = lerp(Math.min(0.94, (px / em) * 0.82), 1, move);
          const line = g.c === 'frac' || g.c === 'bar',
            bracket = '()'.includes(g.c);
          let sx = line ? ramp(q, g.c === 'frac' ? 0.42 : 0.68, 0.96) : rise;
          let sy = bracket ? lerp(Math.min(1, px / (g.h * z)), 1, ramp(q, 0.24, 0.97)) : line ? 1 : rise;
          const o = ramp(q, 0.135, 0.51);
          if (!o) return null;
          const special = g.c === '√' || line || Math.abs(g.y) > 450;
          const accent = warm && special ? Math.sin(Math.PI * lin(q, 0.15, 0.98)) ** 2 : 0;
          const attr = { d: g.path, transform: `translate(${gx} ${gy}) scale(${sx * z} ${sy * z})` };
          const root = g.c === '√' && q < 0.88;
          return (
            <g key={'g' + i} opacity={o}>
              {root ? (
                <path
                  {...attr}
                  pathLength={1}
                  fill="none"
                  strokeWidth={34}
                  stroke={warm ? '#f86513' : color}
                  strokeDasharray={ramp(q, 0.22, 0.88) + ' 1'}
                />
              ) : (
                <path {...attr} fill={color} />
              )}
              {accent > 0.001 && !root && <path {...attr} fill="#f85812" opacity={accent} />}
            </g>
          );
        })}
    </svg>
  );
}
