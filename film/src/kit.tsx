import { type CSSProperties as CSS, type ReactNode as Children } from 'react';
import { Easing, Img, spring, staticFile } from 'remotion';
import timeline from './timeline.json';
export const script = timeline.scenes;
export const clip = (v: number) => Math.max(0, Math.min(v, 1));
export const lerp = (a: number, b: number, v: number) => a + (b - a) * v;
export const lin = (t: number, a: number, b: number) => clip((t - a) / (b - a));
export const ease = Easing.bezier(0.65, 0, 0.22, 1);
export const smooth = Easing.bezier(0.42, 0, 0.3, 1);
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const In = (t: number, a: number, b: number) => ease(lin(t, a, b));
export const ramp = (t: number, a: number, b: number) => smooth(lin(t, a, b));
export const fall = (t: number, a: number, b: number) => out(lin(t, a, b));
export const pulse = (t: number, c: number, len = 0.28) => Math.sin(Math.PI * lin(t, c, c + len));
export const pop = (t: number, c: number, speed = 1) =>
  spring({
    frame: Math.max(0, (t - c) * 60 * speed),
    fps: 60,
    config: { mass: 0.9, stiffness: 136, damping: 19 },
  });
export const curve = (t: number, points: number[][]) => {
  let v = points[0].slice(1);
  for (let i = 1; i < points.length; i++) {
    const [a, ...from] = points[i - 1],
      [b, ...to] = points[i];
    if (t < a) break;
    v = from.map((f, k) => lerp(f, to[k], ramp(t, a, b)));
  }
  return v;
};
export const ink = '#1d1d1f',
  blue = '#0879ed',
  pearl = '#f5f5f7',
  mono = '"Menlo","SF Mono",monospace';
export const font = '-apple-system,BlinkMacSystemFont,"Helvetica Neue","PingFang SC",sans-serif';
export const brand = 'linear-gradient(106deg,#ed2010 4%,#ff4305 48%,#ff8900 98%)';
export const red: CSS = {
  backgroundImage: brand,
  WebkitBackgroundClip: 'text',
  color: 'transparent',
  display: 'inline-block',
  padding: '0 .035em',
};
export const full: CSS = { position: 'absolute', inset: 0 };
export const xy = (left: number, top: number, width?: number, height?: number): CSS => ({
  position: 'absolute',
  left,
  top,
  width,
  height,
});
export const mid = (x: number, y: number, transform = ''): CSS => ({
  ...xy(x, y),
  transform: 'translate(-50%,-50%) ' + transform,
  whiteSpace: 'nowrap',
});
export const center: CSS = { display: 'flex', alignItems: 'center', justifyContent: 'center' };
export const scale = (z: number) => 'scale(' + z + ')';
export const blur = (v: number) => (v > 0.08 ? 'blur(' + v.toFixed(2) + 'px)' : undefined);
export const lights = () => (
  <div style={{ display: 'flex', gap: 10 }}>
    {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
      <i
        key={c}
        style={{
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: c,
          boxShadow: 'inset 0 0 0 1px #00000012',
        }}
      />
    ))}
  </div>
);
export function ProductLogo({
  x = 960,
  y,
  size,
  pose = '',
  shine = 0,
  opacity = 1,
  fog = 0,
}: {
  x?: number;
  y: number;
  size: number;
  pose?: string;
  shine?: number;
  opacity?: number;
  fog?: number;
}) {
  return (
    <div style={{ ...mid(x, y, pose), width: size, height: size, opacity, filter: blur(fog) }}>
      <div
        style={{
          ...xy(0.126 * size, 0.14 * size, size * 0.748, size * 0.738),
          borderRadius: '23%',
          boxShadow: '0 ' + size * 0.077 + 'px ' + size * 0.127 + 'px rgba(74,34,15,.13)',
        }}
      />
      <Img src={staticFile('brand/LinkMath.svg')} style={{ ...full, width: '100%', height: '100%' }} />
      {shine > 0 && shine < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: '10%',
            borderRadius: '24%',
            background:
              'linear-gradient(115deg,transparent ' +
              (shine * 170 - 60) +
              '%, #ffffff68 ' +
              (shine * 170 - 35) +
              '%,transparent ' +
              (shine * 170 - 12) +
              '%)',
          }}
        />
      )}
    </div>
  );
}
export function Type({
  text,
  x = 960,
  y,
  size,
  t,
  at,
  color = ink,
  weight = 600,
  tracking = -0.045,
  style,
  dy = 34,
  span = 0.82,
}: {
  text: Children;
  x?: number;
  y: number;
  size: number;
  t: number;
  at: number;
  color?: string;
  weight?: number;
  tracking?: number;
  style?: CSS;
  dy?: number;
  span?: number;
}) {
  const v = fall(t, at, at + span);
  if (v <= 0) return null;
  return (
    <div
      style={{
        ...mid(x, y + dy * (1 - v), scale(0.982 + 0.018 * v)),
        fontSize: size,
        fontWeight: weight,
        opacity: ramp(t, at, at + span * 0.66),
        lineHeight: 1.25,
        letterSpacing: tracking + 'em',
        filter: blur(5 * (1 - v)),
        color,
        ...style,
      }}
    >
      {text}
    </div>
  );
}
export function CameraController({ cam: [x, y, z], children }: { cam: number[]; children: Children }) {
  return (
    <div
      style={{
        ...full,
        transformOrigin: '0 0',
        transform: `translate(${960 - z * x}px,${540 - z * y}px) scale(${z})`,
      }}
    >
      {children}
    </div>
  );
}
export function MacOSWindow({
  x,
  y,
  w,
  h,
  children,
  style,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children: Children;
  style?: CSS;
}) {
  return (
    <div
      style={{
        ...xy(x, y, w, h),
        background: 'white',
        borderRadius: 23,
        overflow: 'hidden',
        outline: '1px solid #26212c30',
        boxShadow: '0 48px 100px -24px #1a244e3a,0 16px 38px -12px #33304b28,0 2px 6px #2528440b',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
export function AnimatedCursor({
  t,
  points,
  clicks = [],
  opacity = 1,
  size = 1,
  drag = false,
  beam = false,
}: {
  t: number;
  points: number[][];
  clicks?: number[];
  opacity?: number;
  size?: number;
  drag?: boolean;
  beam?: boolean;
}) {
  let [x, y] = points[0].slice(1);
  for (let i = 1; i < points.length; i++) {
    const [a, px, py] = points[i - 1],
      [b, qx, qy, bend = 0] = points[i];
    if (t < a) break;
    const v = ramp(t, a, b),
      dist = Math.max(1, Math.hypot(qx - px, qy - py)),
      arc = Math.sin(Math.PI * v) * bend;
    x = lerp(px, qx, v) - ((qy - py) / dist) * arc;
    y = lerp(py, qy, v) + ((qx - px) / dist) * arc;
  }
  let d = drag ? 0.8 : 0;
  for (const c of clicks) d = Math.max(d, pulse(t, c - 0.018, 0.16));
  if (opacity <= 0) return null;
  return (
    <div style={{ ...xy(x, y, 0, 0), opacity, pointerEvents: 'none', transform: scale(size) }}>
      {clicks.map((c, i) => {
        const v = lin(t, c, c + 0.34);
        return v > 0 && v < 1 ? (
          <div
            key={i}
            style={{
              ...mid(0, 0, scale(0.1 + 0.94 * out(v))),
              width: 77,
              height: 77,
              borderRadius: 99,
              border: '2.6px solid #087aff',
              background: '#007aff18',
              opacity: (1 - v) * 0.74,
            }}
          />
        ) : null;
      })}
      <svg
        width={38}
        height={50}
        viewBox="0 0 38 50"
        style={{
          ...xy(beam ? -19 : -4, beam ? -25 : -4),
          filter: 'drop-shadow(0 2px 2px #0004)',
          transformOrigin: beam ? 'center' : '4px 4px',
          transform: scale(1 - d * 0.14),
        }}
      >
        <path
          d={beam ? 'M11 8H27M19 8V42M11 42H27' : 'M4 4V39L13.6 29.5L20.7 45.5L27 42.7L19.9 27.8H33Z'}
          stroke="white"
          strokeLinejoin="round"
          strokeWidth={beam ? 6 : 2.6}
          fill="#101014"
        />
        {beam && <path d="M11 8H27M19 8V42M11 42H27" stroke="#161619" strokeWidth={3} />}
      </svg>
    </div>
  );
}
export function KeyboardShortcut({
  t,
  a,
  b,
  label,
  x = 960,
  y = 907,
}: {
  t: number;
  a: number;
  b: number;
  label: string;
  x?: number;
  y?: number;
}) {
  const o = ramp(t, a, a + 0.14) * (1 - ramp(t, b - 0.19, b));
  return o > 0 ? (
    <div
      style={{
        ...mid(x, y + 16 * (1 - o), scale(0.86 + pop(t, a, 1.7) * 0.14)),
        ...center,
        background: '#18191eea',
        borderRadius: 24,
        boxShadow: '0 12px 32px #20222c26,inset 0 1px 2px #fff3',
        fontWeight: 500,
        color: 'white',
        fontSize: 41,
        padding: '15px 28px',
        gap: 16,
        opacity: o,
      }}
    >
      {label.split('|').map((l, i) => (
        <span key={i}>{l}</span>
      ))}
    </div>
  ) : null;
}
export const Caret = ({ x, y, h, t }: { x: number; y: number; h: number; t: number }) => (
  <div
    style={{
      ...xy(x, y - h / 2, 2.5, h),
      background: '#087bff',
      opacity: 0.14 + 0.86 * ramp(Math.cos(t * 6.58), -0.65, -0.1),
    }}
  />
);
