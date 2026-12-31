import { type CSSProperties } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import palette from './palette.json';
import './mathlive-static.css';
import {
  Caret,
  MacOSWindow,
  center,
  clip,
  fall,
  full,
  lights,
  mid,
  mono,
  pop,
  pulse,
  ramp,
  scale,
  xy,
} from './kit';
import { FormulaRenderer as Formula, math, mw, type Name } from './Formula';
export const tabs = [361.8, 498.4, 646, 793.6, 930.2, 1033.8, 1170.4, 1329, 1454.6, 1558.2];
export const switchTab = [
  [2.9, 1],
  [3.6, 2],
  [4.27, 4],
  [4.96, 7],
  [5.62, 4],
];
export const keyTimes = [6.78, 7.31, 7.8, 8.34],
  tabTimes = [7.06, 7.55, 8.07];
export const edits: [number, Name][] = [
  [0, 'loss'],
  [4.31, 'loss1'],
  [5.19, 'plus'],
  [5.47, 'lambda'],
  [5.76, 'lambda2'],
  [6.04, 'aux0'],
  [6.25, 'aux1'],
  [6.46, 'au'],
  [6.68, 'aux'],
  [8.39, 'c'],
  [8.6, 'co'],
  [8.81, 'con'],
];
const ui = '#1c2c42',
  hint = '#52647a',
  focus = '#286fd3',
  muted = '#d6dfe9';
const control: CSSProperties = {
  ...center,
  border: '1.5px solid #d5dce5',
  borderRadius: 10,
  background: 'white',
  height: 48,
};
const box = (active: boolean): CSSProperties => ({
  background: 'white',
  border: '1.8px solid ' + (active ? focus : '#ccd6e2'),
  boxShadow: active ? '0 0 0 3px #dceaff' : undefined,
  borderRadius: 14,
});
const fe = 58,
  fieldX = 339,
  fieldY = 652,
  sourceX = 324,
  sourceY = 849,
  fontSize = 23.35,
  step = fontSize * 0.602;
export const auxStart = sourceX + math.aux.latex.indexOf('aux') * step;
export const lambdaX = fieldX + ((math.loss.glyphs[7].x + math.loss.w / 2) * fe) / 1000;
export const templateX = 395,
  templateY = 273;
function Palette({ t, create }: { t: number; create: boolean }) {
  const [at, id] = create ? (switchTab.filter(([a]) => a <= t).at(-1) ?? [0, 0]) : [0, 0];
  const group = palette[id],
    compact = group.items.length > 20,
    n = id === 4 ? 8 : 10,
    h = compact ? 74 : 113;
  const s = create && at !== 0 ? fall(t, at, at + 0.28) : 1;
  return (
    <>
      <div
        style={{
          ...xy(302, 144, 1316, 333),
          borderRadius: 17,
          background: 'white',
          border: '1.5px solid ' + muted,
          overflow: 'hidden',
        }}
      >
        <div style={{ ...xy(0, 0, 1316, 64), background: '#e9eff7' }} />
        {palette.map(({ title }, i) => {
          const selected = i === id;
          return (
            <div
              key={i}
              style={{
                ...mid(tabs[i] - 303, 32),
                ...center,
                width: 55 + 22 * title.length,
                height: 50,
                fontSize: 21.2,
                borderRadius: 10,
                fontWeight: selected ? 600 : 450,
                background: selected ? 'white' : 'transparent',
                color: selected ? '#1557af' : ui,
                boxShadow: selected ? '0 1px 4px #1233' : '',
              }}
            >
              {title}
            </div>
          );
        })}
        <div style={{ ...xy(13, 77, 1288, 241), overflow: 'hidden' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(' + n + ',1fr)',
              gap: 9,
              opacity: 0.66 + 0.34 * s,
              transform: 'translateY(' + (1 - s) * 7 + 'px)',
            }}
          >
            {group.items.slice(0, compact ? 30 : 20).map((item, i) => {
              const hit = create && id === 4 && i === 0 && t > 6.17 && t < 6.61;
              return (
                <div
                  key={item.name}
                  aria-label={item.name}
                  style={{
                    ...control,
                    minWidth: 0,
                    height: h,
                    fontSize: id === 4 ? 23.5 : 30,
                    borderColor: hit ? '#73a6f1' : '#e1e7ef',
                    background: hit ? '#e7f1ff' : '#fff',
                    color: hit ? '#154eab' : ui,
                    transform: hit ? scale(1 - 0.055 * pulse(t, 6.31, 0.19)) : undefined,
                  }}
                  dangerouslySetInnerHTML={{ __html: item.html }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
function Controls() {
  return (
    <>
      <b style={{ ...mid(365, 519), fontWeight: 600 }}>可视化编辑</b>
      {['↶', '↷', '←', '→', '⌫', '下一空位'].map((k, i) => (
        <div
          key={i}
          style={{ ...control, ...xy(446 + i * 61, 496, i === 5 ? 126 : 54, 46), fontSize: i < 5 ? 25 : 20 }}
        >
          {k}
        </div>
      ))}
      <div style={{ ...mid(1032, 519), fontSize: 19, color: hint }}>Tab 切换空位</div>
      <div style={{ ...control, ...xy(1145, 495, 177, 48), gap: 14 }}>
        行内公式
        <ChevronDown size={20} />
      </div>
      <div style={{ ...mid(1487, 519), ...center, gap: 18 }}>
        字号 <div style={{ ...control, width: 101, justifyContent: 'flex-start', paddingLeft: 17 }}>11</div>{' '}
        pt
      </div>
    </>
  );
}
function VisualLoss({ t, name }: { t: number; name: Name }) {
  const width = mw(name, fe),
    sel = ramp(t, 3.72, 4.01) * (1 - ramp(t, 4.26, 4.34)),
    source = t >= 7.78;
  const n = math[name].glyphs.length;
  const editedAt = edits.filter(([a]) => t >= a).at(-1)![0];
  const change = editedAt ? 1 - ramp(t, editedAt + 0.06, editedAt + 0.49) : 0;
  const highlight =
    change > 0
      ? name === 'loss1'
        ? [8]
        : t >= 8.39
          ? Array.from({ length: n - 17 }, (_, i) => 17 + i)
          : [n - 1]
      : [];
  const end = t < 4.32 ? lambdaX - 17 : lambdaX + 41;
  const bar =
    t < 3.71 ? fieldX + width + 2 : t < 4.31 ? lambdaX - 17 + sel * 35 : t < 4.9 ? end : fieldX + width + 3;
  return (
    <>
      <div
        style={{ ...xy(lambdaX - 18, fieldY - 39, 37 * sel, 64), background: '#b3d7ff', borderRadius: 4 }}
      />
      <Formula
        name={name}
        x={fieldX + width / 2}
        y={fieldY}
        em={fe}
        color="#152337"
        tint={highlight}
        tintColor="#1669cd"
      />
      {!source && (
        <Caret
          t={t - editedAt}
          x={bar}
          y={fieldY + ((t >= 4.31 && t < 4.9) || (t >= 6.2 && t < 7.2) ? 9 : -5)}
          h={t >= 6.2 && t < 7.2 ? 41 : 65}
        />
      )}
    </>
  );
}
function VisualMatrix({ t, filled }: { t: number; filled: number }) {
  const chars = filled,
    slot = tabTimes.filter((a) => t >= a).length,
    x = fieldX,
    y = fieldY,
    m = 55;
  const v = pop(t, 6.34, 2.22);
  const positions = [
    [x + 158, y - 38],
    [x + 241, y - 38],
    [x + 158, y + 38],
    [x + 241, y + 38],
  ];
  if (t < 6.34) {
    const name = t >= 5.98 ? 'eq' : t >= 5.78 ? 'a' : null;
    return (
      <>
        {name && <Formula name={name} x={x + mw(name, m) / 2} y={y} em={m} />}
        <Caret t={t - 2.26} x={x + (name ? mw(name, m) : 0) + 4} y={y} h={59} />
      </>
    );
  }
  const labels = [
    ...keyTimes.map((a, i) => [a, 'abcd'[i]] as const),
    ...tabTimes.map((a) => [a, 'Tab'] as const),
  ].sort((a, b) => a[0] - b[0]);
  const [at, key] = labels.filter(([a]) => t >= a).at(-1) ?? [0, ''];
  const visible = key ? ramp(t, at, at + 0.055) * (1 - ramp(t, at + 0.17, at + 0.34)) : 0;
  return (
    <>
      <div
        style={{
          ...full,
          transformOrigin: `${x + 191}px ${y}px`,
          transform: scale(0.93 + 0.07 * v),
          opacity: clip(0.76 + v * 0.24),
        }}
      >
        <Formula
          name="matrix"
          x={x + mw('matrix', m) / 2}
          y={y}
          em={m}
          color="#152337"
          hide={[3, 4, 5, 6].slice(chars)}
          tint={chars > 0 && t < keyTimes[chars - 1] + 0.16 ? [2 + chars] : []}
        />
        {positions.map(([px, py], i) =>
          i < chars ? null : (
            <div
              key={i}
              style={{
                ...mid(px, py, scale(i === slot ? 1 + 0.08 * pulse(t, i ? tabTimes[i - 1] : 6.34, 0.21) : 1)),
                width: 37,
                height: 46,
                borderRadius: 5,
                border: slot === i ? '2.5px solid #3687eb' : '2px dashed #99acc1',
                background: i === slot ? '#dbeeff' : '#f2f6fc',
              }}
            />
          )
        )}
        {chars === slot + 1 && (
          <Caret t={t - keyTimes[chars - 1]} x={positions[slot][0] + 20} y={positions[slot][1]} h={50} />
        )}
      </div>
      {visible > 0 && (
        <div
          style={{
            ...mid(1354, 652, scale(0.86 + 0.14 * pop(t, at, 3))),
            opacity: visible,
            ...center,
            minWidth: 77,
            height: 73,
            padding: '0 21px',
            fontSize: 33,
            fontWeight: 520,
            color: '#fff',
            background: '#202127ee',
            borderRadius: 18,
            boxShadow: '0 6px 18px #11223923',
          }}
        >
          {key}
        </div>
      )}
    </>
  );
}
function matrixSource(t: number, filled: number) {
  if (t < 5.78) return '';
  if (t < 5.98) return 'A';
  if (t < 6.34) return 'A=';
  const cells = Array.from('abcd', (s, i) => (i < filled ? s : '\\placeholder{}'));
  return (
    'A=\\begin{bmatrix}' + cells.slice(0, 2).join('&') + '\\\\' + cells.slice(2).join('&') + '\\end{bmatrix}'
  );
}
export function LinkMathEditor({ t, create }: { t: number; create: boolean }) {
  const edit = edits.filter(([a]) => t >= a).at(-1)!,
    name = edit[1];
  const filled = keyTimes.filter((a) => t >= a).length;
  const html = create ? matrixSource(t, filled) : math[name].latex;
  const source = !create && t >= 7.78;
  const selecting = source && t < 8.39,
    sel = ramp(t, 7.79, 8.1);
  const selX = selecting ? auxStart + 3 * step * sel : sourceX + (html.length - 1) * step;
  const valid = !!html && !html.includes('\\placeholder');
  const hintText =
    create && !html
      ? '直接输入，或选择上方模板。'
      : !valid
        ? '请填完公式中的空位。'
        : '⌘ + 回车 保存，Esc 取消';
  const hover = create && t > 8.98;
  const mark = !create && t >= 4.31 && t < 7.48;
  const srcEnd = name === 'loss1' ? math.loss1.latex.indexOf('_1') + 2 : html.length;
  const srcIndex = name === 'loss1' ? math.loss1.latex.indexOf('_1') : math.loss1.latex.length;
  return (
    <MacOSWindow x={274} y={58} w={1372} h={964} style={{ background: '#f5f7fa', borderRadius: 22 }}>
      <div style={{ ...xy(-274, -58, 1920, 1080), color: ui, fontSize: 22 }}>
        <div
          style={{
            ...xy(274, 58, 1372, 65),
            ...center,
            fontSize: 23,
            background: 'linear-gradient(#fff,#f3f5f7)',
            borderBottom: '1px solid #d9dfe6',
            fontWeight: 570,
            color: '#30333b',
          }}
        >
          <div style={xy(28, 25)}>{lights()}</div>LinkMath · {create ? '插入公式' : '公式编辑器'}
        </div>
        <Palette t={t} create={create} />
        <Controls />
        <div style={{ ...xy(302, 560, 1316, 184), ...box(!source) }} />
        <Menu size={26} style={xy(1566, 637)} strokeWidth={1.6} color="#596f85" />
        {create ? <VisualMatrix t={t} filled={filled} /> : <VisualLoss name={name} t={t} />}
        <strong style={{ ...xy(303, 761), fontWeight: 600 }}>LaTeX 源码</strong>
        <span style={{ ...xy(0, 764), right: 303, textAlign: 'right', color: hint, fontSize: 19 }}>
          实时同步，无需输入 $ 或 $$
        </span>
        <div style={{ ...xy(302, 806, 1316, 114), ...box(source) }} />
        {selecting && (
          <div style={{ ...xy(auxStart - 1, sourceY - 18, 3 * step * sel, 36), background: '#b0d5ff' }} />
        )}
        <div
          style={{
            ...xy(sourceX, sourceY),
            transform: 'translateY(-50%)',
            whiteSpace: 'pre',
            fontSize: html.length > 89 ? 21.6 : fontSize,
            fontFamily: mono,
            color: html ? '#192d45' : '#7b8797',
            fontVariantLigatures: 'none',
          }}
        >
          {mark ? (
            <>
              {html.slice(0, srcIndex)}
              <span style={{ color: '#1264c2' }}>{html.slice(srcIndex, srcEnd)}</span>
              {html.slice(srcEnd)}
            </>
          ) : (
            html || '输入 LaTeX，例如 \\frac{a}{b}'
          )}
        </div>
        {source && <Caret x={selX} y={sourceY} t={t - edit[0]} h={33} />}
        <div style={{ ...xy(303, 954), color: !valid && html ? '#b23227' : hint, fontSize: 20 }}>
          {hintText}
        </div>
        {[create ? '清空' : '还原', '取消', create ? '插入公式' : '保存公式'].map((k, i) => (
          <div
            key={i}
            style={{
              ...control,
              ...mid(
                [1235, 1362, 1537][i],
                968,
                scale(1 - (i === 2 ? 0.035 * pulse(t, create ? 9.08 : 12.15, 0.17) : 0))
              ),
              width: i === 2 ? 162 : 111,
              height: 54,
              background: i === 2 ? (hover ? '#1053aa' : '#1763c2') : 'white',
              color: i === 2 ? '#fff' : ui,
              borderColor: i === 2 ? '#1763c2' : '#d5dce5',
              opacity: i === 2 && !valid ? 0.5 : 1,
            }}
          >
            {k}
          </div>
        ))}
      </div>
    </MacOSWindow>
  );
}
