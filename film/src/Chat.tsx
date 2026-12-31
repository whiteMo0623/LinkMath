import {
  ArrowUp,
  AudioLines,
  Check,
  ChevronDown,
  Copy,
  Ellipsis,
  Mic,
  PanelLeft,
  Plus,
  RefreshCw,
  Share,
  SquarePen,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  AnimatedCursor,
  CameraController,
  Caret,
  In,
  KeyboardShortcut,
  MacOSWindow,
  Type,
  blue,
  center,
  curve,
  fall,
  full,
  ink,
  lerp,
  lights,
  lin,
  mid,
  mono,
  pearl,
  pop,
  ramp,
  scale,
  script,
  xy,
} from './kit';
import { batch, MacOSDesktop, WPSWriterSimulation } from './Workspace';
import timing from './timeline.json';
const prompt = timing.prompt;
function Answer({ t }: { t: number }) {
  const start = [4.43, 4.96, 5.49, 5.97, 6.56, 7.0, 8.08],
    end = [4.96, 5.49, 5.97, 6.56, 7, 8.08, 8.52];
  return (
    <div style={{ ...xy(0, 0, 1920, 1080) }}>
      {batch.map((line, i) => {
        const n = line.join('').length,
          progress = lin(t, start[i], end[i]);
        const count = Math.floor(n * progress);
        return (
          <div
            key={i}
            style={{
              ...xy(300, [305, 361, 417, 493, 568, 644, 720][i]),
              fontSize: 28,
              lineHeight: '46px',
              whiteSpace: 'pre',
              color: '#141416',
            }}
          >
            {line.map((piece, j) => {
              const offset = line.slice(0, j).join('').length,
                raw = piece.startsWith('$');
              return (
                <span
                  key={j}
                  style={{ fontFamily: raw ? mono : undefined, fontSize: raw ? (i === 5 ? 23.3 : 25) : 28 }}
                >
                  {piece.slice(0, Math.max(0, count - offset))}
                </span>
              );
            })}
            {t >= start[i] && progress < 1 && (
              <span
                style={{
                  display: 'inline-block',
                  width: 14,
                  height: 14,
                  margin: '0 0 2px 7px',
                  borderRadius: 20,
                  background: ink,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
export function ChatGPTSimulation({ t }: { t: number }) {
  const v = In(t, 3.47, 4.33),
    ready = t >= 3.47;
  const title = 1 - ramp(t, 3.36, 3.84),
    copied = t >= 9.48;
  const input = prompt.slice(0, Math.floor(lin(t, 0.74, 2.98) * prompt.length));
  const actions = [Copy, ThumbsUp, ThumbsDown, RefreshCw, Share, Ellipsis];
  return (
    <MacOSWindow x={131} y={62} w={1658} h={956} style={{ background: '#fff' }}>
      <div style={xy(-131, -62, 1920, 1080)}>
        <div style={xy(162, 100)}>{lights()}</div>
        <PanelLeft size={27} style={xy(284, 95)} strokeWidth={1.8} />
        <SquarePen size={26} style={xy(342, 95)} strokeWidth={1.8} />
        <div
          style={{
            ...xy(415, 90),
            ...center,
            fontWeight: 560,
            fontSize: 28,
            letterSpacing: '-.01em',
            gap: 8,
          }}
        >
          ChatGPT <ChevronDown size={19} color="#828285" />
        </div>
        <div style={{ ...mid(1640, 108), ...center, fontSize: 21, gap: 10 }}>
          <Share size={23} />
          分享
        </div>
        <Ellipsis size={27} style={xy(1719, 95)} />
        <Type
          text="有什么可以帮忙的？"
          t={t}
          at={0.18}
          y={374}
          size={54}
          weight={560}
          style={{ opacity: title }}
        />
        <div
          style={{
            ...mid(960, lerp(562, 909, v)),
            width: lerp(1144, 1342, v),
            height: lerp(187, 96, v),
            border: '1.6px solid #0002',
            borderRadius: lerp(42, 49, v),
            boxShadow: '0 5px 27px #1417260d,0 2px 6px #1111',
            background: '#fff',
          }}
        >
          {!ready && (
            <div style={{ ...xy(33, 25, 1066), whiteSpace: 'normal', fontSize: 29, lineHeight: 1.55 }}>
              {input}
              <span
                style={{
                  display: 'inline-block',
                  width: 2.5,
                  height: 33,
                  background: blue,
                  verticalAlign: '-.17em',
                  marginLeft: 2,
                }}
              />
            </div>
          )}
          <Plus
            size={33}
            style={{ position: 'absolute', left: 30, bottom: lerp(29, 31, v) }}
            strokeWidth={1.9}
          />
          {ready && (
            <span style={{ ...xy(86, 29), fontSize: 26, color: '#8a8a90', opacity: v }}>询问任何问题</span>
          )}
          <Mic size={29} style={{ position: 'absolute', right: 110, bottom: lerp(30, 34, v) }} />
          <div
            style={{
              position: 'absolute',
              right: 18,
              bottom: 16,
              width: 61,
              height: 61,
              borderRadius: 99,
              ...center,
              background: '#09090b',
              color: 'white',
              transform: scale(1 - 0.14 * lin(t, 3.39, 3.46) * (1 - ramp(t, 3.47, 3.61))),
            }}
          >
            {ready ? (
              t < 8.52 ? (
                <div style={{ width: 20, height: 20, borderRadius: 3, background: 'white' }} />
              ) : (
                <AudioLines size={32} />
              )
            ) : (
              <ArrowUp size={35} strokeWidth={2.4} />
            )}
          </div>
        </div>
        {ready && (
          <div
            style={{
              ...xy(lerp(414, 638, v), lerp(491, 165, v), 1006),
              background: '#f1f1f2',
              padding: '21px 34px',
              fontSize: 27,
              borderRadius: 33,
              lineHeight: 1.48,
              opacity: ramp(t, 3.47, 3.64),
            }}
          >
            {prompt}
          </div>
        )}
        <Answer t={t} />
        <div style={{ ...xy(0, 0), opacity: ramp(t, 8.49, 8.79) }}>
          {actions.map((Icon, i) => (
            <div
              key={i}
              style={{
                ...mid(319 + 54 * i, 802),
                ...center,
                width: 47,
                height: 47,
                borderRadius: 12,
                background: i === 0 && t >= 9.15 ? '#f0f0f2' : 'transparent',
                color: '#67676b',
              }}
            >
              {i === 0 && copied ? (
                <Check
                  size={28}
                  strokeWidth={2.5}
                  style={{ transform: scale(0.55 + pop(t, 9.48, 2) * 0.45) }}
                />
              ) : (
                <Icon size={24} strokeWidth={1.75} />
              )}
            </div>
          ))}
        </div>
        <div style={{ ...mid(960, 983), opacity: v, fontSize: 16, color: '#73737b' }}>
          ChatGPT 也可能会犯错。请核查重要信息。
        </div>
      </div>
    </MacOSWindow>
  );
}
export function FromAI({ t }: { t: number }) {
  const show = fall(t, 0.02, 0.99),
    shift = In(t, 10.01, 10.99),
    arrive = In(t, 10.97, 12);
  const cam = curve(t, [
    [0, 960, 540, 0.9],
    [1.25, 960, 540, 1],
    [2.87, 960, 542, 1.16],
    [4.38, 960, 523, 1.06],
    [7.88, 960, 576, 1.18],
    [8.71, 960, 576, 1.18],
    [9.33, 789, 645, 1.4],
    [9.96, 789, 645, 1.4],
    [10.95, 960, 540, 0.85],
  ]);
  const cursor = [
    [2.35, 1355, 734],
    [3.28, 1481, 607, -20],
    [3.59, 1481, 607],
    [4.46, 1513, 384, 34],
    [6.88, 1532, 415],
    [8.37, 1472, 488, 21],
    [9.29, 322, 800, -122],
    [9.55, 322, 800],
    [9.98, 375, 834, 8],
  ];
  return (
    <div style={{ ...full, background: pearl }}>
      <div style={{ ...full, opacity: ramp(t, 0, 0.71) * (1 - shift + arrive) }}>
        <MacOSDesktop shift={30 * (1 - t / 12)} />
      </div>
      {t < 11 && (
        <div
          style={{
            ...full,
            opacity: show * (1 - shift),
            transform: `translate(${-shift * 780}px,${(1 - show) * 139}px) perspective(2500px) rotateY(${shift * 13}deg)`,
          }}
        >
          <CameraController cam={cam}>
            <ChatGPTSimulation t={t} />
            <AnimatedCursor
              t={t}
              points={cursor}
              size={0.96}
              clicks={[3.47, 9.48]}
              opacity={ramp(t, 2.3, 2.66) * (1 - ramp(t, 9.9, 10.18))}
            />
          </CameraController>
          <KeyboardShortcut t={t} a={9.48} b={10.4} label="⌘|C" y={845} />
        </div>
      )}
      {arrive > 0 && (
        <div
          style={{
            ...full,
            opacity: arrive,
            transform: `translateX(${(1 - arrive) * 771}px) scale(${0.82 + 0.18 * arrive})`,
          }}
        >
          <WPSWriterSimulation active={false}>
            <PaperHeading />
            <Caret t={t - 12} h={39} x={280} y={467} />
          </WPSWriterSimulation>
        </div>
      )}
      <div
        style={{ ...full, opacity: ramp(t, 10.12, 10.56) * (1 - ramp(t, 11.36, 11.83)), background: pearl }}
      >
        <Type
          text={script[2].copy[0]}
          t={t}
          at={10.04}
          span={0.68}
          size={97}
          x={980}
          y={540}
          weight={600}
          tracking={-0.021}
        />
      </div>
    </div>
  );
}
export const PaperHeading = () => (
  <div
    style={{
      ...xy(279, 357),
      fontFamily: '"Times New Roman",serif',
      fontWeight: 700,
      fontSize: 50,
      letterSpacing: '-.015em',
    }}
  >
    {timing.heading}
  </div>
);
