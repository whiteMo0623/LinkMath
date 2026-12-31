import { ArrowRightLeft } from 'lucide-react';
import {
  AnimatedCursor,
  CameraController,
  Caret,
  In,
  KeyboardShortcut,
  Type,
  center,
  curve,
  fall,
  full,
  lerp,
  lin,
  mid,
  pearl,
  pulse,
  ramp,
  red,
  scale,
  script,
  xy,
} from './kit';
import { MacOSDesktop, WPSWriterSimulation, paper } from './Workspace';
import { PaperHeading } from './Chat';
import { FormulaTransition as Morph, FormulaRenderer as Formula, codeWidth, mw, type Name } from './Formula';
const startX = 280;
const typ = 30;
const body = (s: string, x: number, y: number) => (
  <div
    style={{
      ...xy(x, y),
      transform: 'translateY(-50%)',
      fontSize: typ,
      whiteSpace: 'pre',
      fontFamily: '"Songti SC","STSong","PingFang SC",serif',
      fontWeight: 500,
      lineHeight: '1.25',
      letterSpacing: 0,
    }}
  >
    {s}
  </div>
);
const at = 8.7,
  step = 5 / 60,
  em = 36;
const y0 = [467, 522, 577, 648, 719, 795, 876];
const Xs = [280, 280, 280, 960 - codeWidth('qkv', 27) / 2, 280, 960 - codeWidth('attention', 24) / 2, 280];
const widths = [
  8 * typ + 9 + codeWidth('space', 27) + typ,
  2 * typ + 9 + codeWidth('n', 27) + 9 + typ * 7 + codeWidth('d', 27) + 9 + typ * 7,
  29 * typ,
  codeWidth('qkv', 27),
  25 * typ,
  codeWidth('attention', 24),
  3 * typ + codeWidth('dk', 27) + 9 + 9 * typ,
];
const endX = Xs[6] + widths[6],
  endY = y0[6];
const pointer = [
  [2.25, 1295, 618],
  [2.77, 1004, 627, -37],
  [3.51, 280, 467, 45],
  [3.67, 280, 467],
  [4.94, endX + 4, endY],
  [5.16, endX + 4, endY],
  [6.06, 1011, 151, 79],
  [6.48, 1011, 151],
  [7.48, 418, 222, 49],
  [8.04, 418, 222],
  [8.84, 1294, 435, -53],
];
function TextSelection({ t }: { t: number }) {
  const [x, y] = curve(t, [
    [3.67, 280, 467],
    [4.94, endX + 4, endY],
  ]);
  const alpha = ramp(t, 3.58, 3.71) * (1 - ramp(t, 8.38, 8.86));
  if (!alpha) return null;
  return (
    <div style={{ ...full, opacity: alpha }}>
      {y0.map((yc, i) => {
        const past = (yc + y0[i + 1]) / 2,
          pre = i ? (yc + y0[i - 1]) / 2 : yc - 26;
        const w = y >= past ? widths[i] : y >= pre ? Math.min(widths[i], Math.max(0, x - Xs[i])) : 0;
        return <div key={i} style={{ ...xy(Xs[i] - 1, yc - 22, w, 45), background: '#b1d6ff' }} />;
      })}
    </div>
  );
}
function Paper({ t, isolated }: { t: number; isolated: boolean }) {
  const p = (i: number) => lin(t, at + i * step, at + 1.55 + i * step);
  const textWidth = (k: Name, i: number) => lerp(codeWidth(k, 27), mw(k, em), ramp(p(i), 0.05, 1));
  const renderInline = (k: Name, x: number, y: number, i: number) => (
    <Morph
      name={k}
      x={x + mw(k, em) / 2}
      fromX={x + codeWidth(k, 27) / 2}
      y={y - 1}
      fromY={y}
      em={em}
      px={27}
      p={p(i)}
    />
  );
  const nx = startX + 69,
    afterN = nx + textWidth('n', 1) + 9,
    dx = afterN + 210;
  const by = 795 + 9 * ramp(p(4), 0, 1),
    ey = endY + 22 * ramp(p(4), 0, 1);
  return (
    <>
      <PaperHeading />
      {t < 1.14 ? (
        <Caret t={t} x={startX} y={467} h={39} />
      ) : (
        <>
          <TextSelection t={t} />
          {body(paper.intro, startX, 467)}
          {renderInline('space', 529, 467, 0)}
          {body('，', 529 + textWidth('space', 0), 467)}
          {body('其中', startX, 522)}
          {renderInline('n', nx, 522, 1)}
          {body(paper.seq, afterN, 522)}
          {renderInline('d', dx, 522, 2)}
          {body(paper.dim, dx + textWidth('d', 2) + 9, 522)}
          {body(paper.transform, 280, 577)}
          <Morph name="qkv" x={960} y={648} p={p(3)} em={40} px={27} />
          {body(paper.attention, 280, 719)}
          {!isolated && <Morph name="attention" x={960} y={by} p={p(4)} em={42} px={24} />}
          {body('其中，', 280, ey)}
          {renderInline('dk', 370, ey, 5)}
          {body(paper.tail, 379 + textWidth('dk', 5), ey)}
          {t < 3.57 && <Caret x={endX} y={endY} t={t - 1.14} h={39} />}
        </>
      )}
    </>
  );
}
const cam4 = [
  [0, 960, 540, 1],
  [0.91, 784, 489, 1.65],
  [1.14, 784, 489, 1.65],
  [1.91, 960, 649, 1.285],
  [4.97, 960, 649, 1.285],
  [6.03, 867, 281, 1.92],
  [6.38, 867, 281, 1.92],
  [7.55, 491, 235, 2.55],
  [7.99, 491, 235, 2.55],
  [8.79, 960, 664, 1.286],
  [9.08, 960, 664, 1.286],
  [10.76, 960, 671, 1.325],
  [11.38, 960, 671, 1.325],
  [12.61, 960, 540, 1],
];
export function OneClick({ t }: { t: number }) {
  const cam = curve(t, cam4);
  const side = In(t, 11.66, 12.92),
    iso = In(t, 14.86, 16);
  const z = 1 - side * 0.38,
    offset = side * 376;
  const hover = t >= 5.97 && t < 6.56 ? 'tab' : t >= 7.33 && t < 8.13 ? 'toggle' : '';
  return (
    <div style={{ ...full, background: 'white' }}>
      <div style={{ ...full, background: pearl, opacity: 1 - ramp(t, 14.86, 15.52) }}>
        <div style={{ ...full, opacity: 1 - side }}>
          <MacOSDesktop />
        </div>
        <div style={{ ...full, transform: `translateX(${offset}px) scale(${z})` }}>
          <CameraController cam={cam}>
            <WPSWriterSimulation active={t >= 6.23} hover={hover} press={pulse(t, 7.875, 0.2)}>
              <Paper t={t} isolated={t >= 14.86} />
            </WPSWriterSimulation>
            <div
              style={{
                ...full,
                background:
                  'linear-gradient(white 0%,white 28%,transparent 32%,transparent 86%,white 91%,white 100%)',
                opacity:
                  ramp(t, 1.14, 1.98) * (1 - ramp(t, 4.98, 5.46)) +
                  ramp(t, 8.44, 8.92) * (1 - ramp(t, 11.38, 12.04)),
              }}
            />
            <AnimatedCursor
              t={t}
              points={pointer}
              beam={t < 5.17}
              clicks={[3.6, 6.23, 7.9]}
              size={1 / Math.pow(cam[2], 0.57)}
              opacity={ramp(t, 2.21, 2.64) * (1 - ramp(t, 8.1, 8.6))}
              drag={t >= 3.62 && t <= 4.94}
            />
          </CameraController>
        </div>
        <KeyboardShortcut t={t} a={0.84} b={1.86} label="⌘|V" y={913} />
        <div style={{ ...full, opacity: 1 - ramp(t, 14.74, 15.24) }}>
          <Type text={script[3].copy[0]} x={410} y={473} t={t} at={12.15} size={79} tracking={-0.035} />
          <Type
            text={
              <span>
                {script[3].copy[1].slice(0, 5)}
                <span style={red}>{script[3].copy[1].slice(5)}</span>
              </span>
            }
            x={410}
            y={592}
            t={t}
            at={12.65}
            size={65}
            tracking={-0.032}
          />
        </div>
      </div>
      {t >= 14.86 && (
        <Formula
          name="attention"
          x={lerp(1336, 960, iso)}
          y={lerp(540 + (804 - 540) * 0.62, 509, iso)}
          em={lerp(42 * 0.62, 76, iso)}
        />
      )}
    </div>
  );
}
const rx = codeWidth('reverse', 25.6) / 2;
const move5 = [
  [0, 1587, 791],
  [0.93, 1238, 516, -75],
  [1.28, 1238, 516],
  [1.97, 973, 231, 36],
  [2.42, 973, 231],
  [3.38, 960 - rx, 509, 57],
  [3.65, 960 - rx, 509],
  [4.28, 960 + rx, 509],
  [4.4, 960 + rx, 509],
  [5.08, 973, 231, -86],
  [5.48, 973, 231],
  [6.27, 1197, 777, -45],
];
function Toggle({ t }: { t: number }) {
  const hover = (t > 1.87 && t < 2.55) || (t > 5 && t < 5.6);
  const v = fall(t, 0, 0.65),
    a = pulse(t, 2.11, 0.19) + pulse(t, 5.24, 0.19);
  return (
    <div
      style={{
        ...mid(960, 229 - 15 * (1 - v), scale(0.96 + 0.04 * v - 0.03 * a)),
        ...center,
        gap: 22,
        fontSize: 35,
        fontWeight: 540,
        letterSpacing: '-.01em',
        width: 450,
        height: 100,
        borderRadius: 24,
        boxShadow: '0 10px 32px #1c2b5011,0 1px 4px #1c2b5011',
        background: hover ? '#edf4ff' : '#fafafa',
        border: '1.5px solid ' + (hover ? '#98bcf2' : '#dfe1e6'),
        opacity: v,
      }}
    >
      <ArrowRightLeft size={39} color="#2366c2" />
      LaTeX ⇄ MathType
    </div>
  );
}
export function BothWays({ t }: { t: number }) {
  const a = ramp(t, 1.05, 1.25) * (1 - ramp(t, 2.15, 2.42));
  const b = ramp(t, 3.55, 3.7) * (1 - ramp(t, 5.27, 5.48));
  const p = 1 - lin(t, 2.15, 3.38) + lin(t, 5.28, 6.59),
    leave = In(t, 6.55, 7.53),
    v = In(t, 7, 7.83);
  const sel = ramp(t, 3.65, 4.28),
    ar = In(t, 7.18, 8.16),
    txt = script[4].copy;
  return (
    <div style={{ ...full, background: 'white' }}>
      <div style={{ ...full, opacity: 1 - leave }}>
        <Toggle t={t} />
        <div
          style={{
            ...xy(960 - mw('attention', 76) / 2 - 20, 396, mw('attention', 76) + 40, 226),
            background: '#c7e1ff',
            borderRadius: 9,
            opacity: a,
          }}
        />
        <div
          style={{ ...xy(960 - rx - 2, 483, (2 * rx + 4) * sel, 52), background: '#b3d6ff', opacity: b }}
        />
      </div>
      {t < 7.69 && (
        <div
          style={{
            ...full,
            opacity: 1 - ramp(t, 6.64, 7.24),
            transform: `translateY(${-125 * leave}px) scale(${1 - 0.28 * leave})`,
          }}
        >
          <Morph name={t < 2.135 ? 'attention' : 'reverse'} x={960} y={509} em={76} px={25.6} p={p} />
        </div>
      )}
      <AnimatedCursor
        t={t}
        points={move5}
        clicks={[1.07, 2.13, 3.58, 5.26]}
        opacity={ramp(t, 0.02, 0.42) * (1 - ramp(t, 5.74, 6.19))}
        beam={t > 3.23 && t < 4.44}
        drag={t > 3.58 && t < 4.3}
        size={1.14}
      />
      <div style={{ ...full, opacity: v }}>
        <div
          style={{
            ...mid(960, 432, scale(0.91 + v * 0.09)),
            width: 1450,
            height: 240,
            fontWeight: 600,
            letterSpacing: '-.035em',
            fontSize: 134,
          }}
        >
          <span style={{ ...mid(351 + 20 * (1 - v) - 11 * Math.sin(ar * Math.PI), 120) }}>LaTeX</span>
          <svg width={185} height={116} viewBox="0 0 185 116" style={mid(694, 120)}>
            <defs>
              <linearGradient id="exchange">
                <stop stopColor="#ff2305" />
                <stop offset="1" stopColor="#ff8b00" />
              </linearGradient>
            </defs>
            <g
              stroke="url(#exchange)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path pathLength="1" strokeDasharray={ar + ' 1'} d="M12 37H171L141 8" />
              <path pathLength="1" strokeDasharray={ar + ' 1'} d="M171 79H12L42 108" />
            </g>
          </svg>
          <span style={{ ...mid(1129 - 20 * (1 - v) + 11 * Math.sin(ar * Math.PI), 120) }}>MathType</span>
        </div>
        <Type
          text={
            <>
              {txt[0]}
              <span style={{ opacity: ramp(t, 8, 8.42) }}>{txt[1]}</span>
            </>
          }
          x={975}
          y={661}
          size={65}
          t={t}
          at={7.42}
          tracking={-0.02}
          weight={530}
        />
      </div>
      <div style={{ ...full, background: pearl, opacity: In(t, 9.46, 10) }} />
    </div>
  );
}
