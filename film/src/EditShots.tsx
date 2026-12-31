import {
  AnimatedCursor,
  CameraController,
  Caret,
  In,
  KeyboardShortcut,
  Type,
  curve,
  full,
  mid,
  pearl,
  pulse,
  ramp,
  red,
  script,
  xy,
} from './kit';
import { MacOSDesktop, WPSWriterSimulation } from './Workspace';
import { FormulaRenderer as Formula, mw } from './Formula';
import { LinkMathEditor, auxStart, lambdaX, switchTab, templateX, templateY, tabs } from './Editor';
const cam6 = [
  [0, 960, 540, 0.9],
  [0.96, 960, 565, 1.27],
  [1.47, 960, 565, 1.27],
  [2.36, 960, 540, 0.985],
  [2.66, 960, 540, 0.985],
  [3.64, 951, 653, 1.336],
  [4.6, 951, 653, 1.336],
  [5.72, 915, 653, 1.32],
  [6.77, 915, 653, 1.32],
  [7.77, 1154, 718, 1.67],
  [9.18, 1154, 718, 1.67],
  [10.27, 1340, 540, 0.8],
  [12.22, 1340, 540, 0.8],
  [13.17, 960, 572, 1.18],
  [14, 960, 572, 1.18],
];
const cam7 = [
  [0, 960, 572, 1.18],
  [0.69, 960, 576, 1.18],
  [1.46, 588, 280, 1.88],
  [1.73, 588, 280, 1.88],
  [2.46, 960, 540, 1],
  [2.59, 960, 540, 1],
  [3.1, 945, 391, 1.29],
  [5.61, 945, 391, 1.29],
  [6.22, 864, 461, 1.39],
  [6.41, 864, 461, 1.39],
  [6.97, 905, 662, 1.34],
  [8.34, 905, 662, 1.34],
  [9.02, 1001, 602, 1.1],
  [9.13, 1001, 602, 1.1],
  [9.83, 960, 640, 1.22],
  [10.03, 960, 640, 1.22],
  [10.84, 960, 540, 1],
  [12, 960, 540, 1],
];
const doc = (s: string, y: number) => (
  <div
    style={{
      ...xy(280, y),
      transform: 'translateY(-50%)',
      fontSize: 30,
      fontFamily: '"Songti SC","STSong","PingFang SC",serif',
      fontWeight: 500,
    }}
  >
    {s}
  </div>
);
function Draft({ t, create }: { t: number; create: boolean }) {
  const saved = create || t >= 12.55;
  const inserted = create && t >= 9.39;
  return (
    <>
      <div
        style={{
          ...xy(279, 357),
          fontFamily: '"Times New Roman",serif',
          fontSize: 50,
          fontWeight: 700,
          letterSpacing: '-.015em',
        }}
      >
        3.3 Multi-Task Learning
      </div>
      {doc('在联合训练中，我们将各任务的损失加权求和。目标函数可写为', 468)}
      {!saved && (
        <div
          style={{
            ...mid(960, 567),
            width: mw('loss', 53) + 24,
            height: 75,
            background: '#c7e1ff',
            border: '1.5px solid #509df9',
            opacity: ramp(t, 1.14, 1.23) * (1 - ramp(t, 1.52, 1.87)),
          }}
        />
      )}
      <Formula name={saved ? 'con' : 'loss'} x={960} y={567} em={53} />
      {doc('其中，各项权重用于平衡不同任务对模型参数更新的影响。', 670)}
      {doc('以两个任务为例，任务间的相关性可用下列矩阵表示。', 741)}
      {create && t >= 0.61 && !inserted && <Caret t={t - 0.61} x={959} y={857} h={43} />}
      {inserted && (
        <>
          <Formula name="matrix" x={960} y={857} em={46} />
          <Caret x={960 + mw('matrix', 46) / 2 + 5} y={857} h={57} t={t - 9.81} />
        </>
      )}
    </>
  );
}
const clicks6 = [1.15, 1.37, 3.73, 7.79],
  clicks7 = [0.61, 1.61, ...switchTab.map(([at]) => at), 6.34, 9.1];
const move6 = [
  [0, 1352, 784],
  [0.98, 1004, 561, -43],
  [1.62, 1004, 561],
  [2.61, 996, 609, 27],
  [3.55, lambdaX - 17, 645, 44],
  [3.73, lambdaX - 17, 645],
  [4.01, lambdaX + 18, 645],
  [4.06, lambdaX + 18, 645],
  [4.43, 719, 715, 12],
  [6.69, 719, 715],
  [7.64, auxStart, 848, -66],
  [7.79, auxStart, 848],
  [8.1, auxStart + 42, 848],
  [8.28, auxStart + 42, 848],
  [8.81, 1536, 882, 7],
];
const move7 = [
  [0, 1333, 785],
  [0.48, 959, 857, 31],
  [0.73, 959, 857],
  [1.5, 216, 218, -97],
  [1.83, 216, 218],
  [2.73, tabs[1], 176, -31],
  ...switchTab.flatMap(([at, id], i) => [
    [at - 0.095, tabs[id], 176, i ? 20 : 0],
    [at + 0.078, tabs[id], 176],
  ]),
  [6.18, templateX, templateY, 54],
  [6.48, templateX, templateY],
  [7.09, 822, 609, 62],
  [8.26, 822, 609],
  [8.98, 1532, 967, -78],
  [9.35, 1532, 967],
];
function Studio({ t, create }: { t: number; create: boolean }) {
  const cam = curve(t, create ? cam7 : cam6);
  const open = create ? 1.73 : 1.47,
    close = create ? 9.17 : 12.25;
  const show = In(t, open, open + 0.74),
    hide = In(t, close, close + 0.67),
    visible = show * (1 - hide);
  const glass = ramp(t, open, open + 0.61) * (1 - ramp(t, close + 0.03, close + 0.68));
  const shift = create ? In(t, 9.72, 10.72) : 0;
  const clean = create ? shift : ramp(t, 9.22, 10.04) * (1 - ramp(t, 12.22, 13.1));
  const clickPoints = create ? move7 : move6;
  const block = create ? script[6].copy : script[5].copy;
  const pose = create ? 1 - 0.4 * shift : 1;
  const cursor = create
    ? ramp(t, 0, 0.23) * (1 - ramp(t, 9.18, 9.53))
    : ramp(t, 0.19, 0.53) * (1 - ramp(t, 8.8, 9.4));
  const ox = create ? 959 : 960,
    oy = create ? 857 : 567;
  return (
    <div style={{ ...full, background: pearl }}>
      <div style={{ ...full, opacity: 1 - clean }}>
        <MacOSDesktop />
      </div>
      <CameraController cam={cam}>
        <div
          style={{
            ...full,
            transform: `translateX(${394 * shift}px) scale(${pose})`,
            opacity: create ? 1 : 1 - clean,
          }}
        >
          <WPSWriterSimulation
            active
            hover={create && t > 1.43 && t < 1.93 ? 'insert' : ''}
            press={pulse(t, 1.58, 0.17)}
            section={3}
          >
            <Draft create={create} t={t} />
          </WPSWriterSimulation>
        </div>
        {glass > 0 && (
          <div
            style={{
              ...xy(-1900, -1600, 5600, 4800),
              background: '#1e293e',
              opacity: 0.18 * glass * (1 - clean),
            }}
          />
        )}
        {visible > 0 && (
          <div
            style={{
              ...full,
              opacity: ramp(visible, 0, 0.72),
              transformOrigin: '960px 540px',
              transform: `translate(${(ox - 960) * (1 - visible)}px,${(oy - 540) * (1 - visible)}px) scale(${0.14 + 0.86 * visible})`,
            }}
          >
            <LinkMathEditor t={t} create={create} />
          </div>
        )}
        <AnimatedCursor
          t={t}
          points={clickPoints}
          clicks={create ? clicks7 : clicks6}
          opacity={cursor}
          beam={create ? t < 0.8 : (t >= 3.37 && t < 4.21) || (t >= 7.48 && t < 8.64)}
          size={1.05 / Math.sqrt(cam[2])}
        />
      </CameraController>
      {!create ? (
        <div style={{ ...full, opacity: 1 - ramp(t, 12.2, 12.68) }}>
          <Type text={block[0]} t={t} at={9.67} y={470} x={1556} size={65} weight={600} tracking={-0.032} />
          <Type
            text={
              <>
                {block[1].slice(0, 3)}
                <span style={red}>{block[1].slice(3)}</span>
              </>
            }
            t={t}
            at={10.18}
            y={570}
            x={1556}
            size={65}
            tracking={-0.032}
          />
          <KeyboardShortcut label="⌘|+|回车" t={t} a={11.66} b={12.45} x={1540} y={727} />
        </div>
      ) : (
        <>
          <Type text={block[0]} t={t} at={9.99} x={427} y={463} size={55} weight={570} tracking={-0.027} />
          <Type
            text={<span style={red}>{block[1]}</span>}
            t={t}
            at={10.34}
            x={427}
            y={574}
            size={73}
            tracking={-0.026}
          />
        </>
      )}
      {!create && <div style={{ ...full, background: pearl, opacity: 1 - ramp(t, 0, 0.57) }} />}
      {create && <div style={{ ...full, background: '#000', opacity: In(t, 11.6, 12) }} />}
    </div>
  );
}
export const DoubleClick = ({ t }: { t: number }) => <Studio t={t} create={false} />;
export const Create = ({ t }: { t: number }) => <Studio t={t} create />;
