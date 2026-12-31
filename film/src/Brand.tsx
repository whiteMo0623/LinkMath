import {
  In,
  ProductLogo,
  Type,
  blur,
  fall,
  full,
  lin,
  mid,
  pearl,
  pop,
  ramp,
  red,
  scale,
  script,
  xy,
} from './kit';
import { FormulaRenderer as Formula, FormulaTransition as Morph, type Name } from './Formula';

export function Opening({ t }: { t: number }) {
  const txt = script[0].copy,
    a = lin(t, 2.25, 3.6),
    m = In(t, 2.6, 3.8);
  return (
    <div style={{ ...full, background: '#000' }}>
      {t <= 2.25 ? (
        <Formula
          name="intro"
          x={960}
          y={540}
          em={94 + 6 * lin(t, 0, 2.25)}
          color="white"
          build={lin(t, 0.05, 1.76)}
        />
      ) : (
        <Morph
          name="intro"
          x={960}
          y={540 - 215 * m}
          fromY={540 - 215 * m}
          em={100}
          px={30}
          p={1 - a}
          color="white"
          codeColor="#b5b5be"
          warm={false}
        />
      )}
      <Type text={txt[0]} x={979} t={t} at={3.17} y={501} size={79} color="#fff" tracking={-0.035} />
      <Type text={txt[1]} x={979} t={t} at={4.18} y={621} size={79} color="#fff" tracking={-0.035} />
      <div style={{ ...full, background: 'black', opacity: ramp(t, 5.56, 6), top: 398 }} />
    </div>
  );
}
export function Introducing({ t }: { t: number }) {
  const txt = script[1].copy,
    a = In(t, 0.04, 1.18),
    h = In(t, 1.28, 2.67),
    s = In(t, 6.35, 7);
  const lift = Math.sin(Math.PI * lin(t, 2.65, 6.8)) * 6;
  return (
    <div style={{ ...full, background: pearl }}>
      <div style={{ ...full, opacity: 1 - a, background: 'black' }} />
      {t < 1.2 && (
        <Morph
          name="intro"
          x={960}
          y={325}
          em={100}
          px={30}
          p={0}
          color="#b5b5be"
          coalesce={t / 1.14}
          warm={false}
        />
      )}
      <div style={{ ...full, opacity: 1 - s, transform: scale(1 - 0.12 * s), filter: blur(9 * s) }}>
        <ProductLogo
          y={540 - 250 * h - lift}
          size={475 - 151 * h}
          fog={13 * (1 - fall(t, 0.44, 1.65))}
          opacity={ramp(t, 0.38, 1.15)}
          shine={lin(t, 1.05, 2.78)}
          pose={`perspective(1300px) rotateX(${(1 - a) * 13}deg) rotateY(${-31 * (1 - fall(t, 0.4, 2.23))}deg) scale(${0.62 + 0.38 * pop(t, 0.45, 0.66)})`}
        />
        <Type
          text={txt[0]}
          y={502}
          size={43}
          weight={500}
          tracking={-0.014}
          color="#717179"
          at={1.86}
          t={t}
        />
        <Type text={txt[1]} y={632} size={172} weight={650} tracking={-0.032} at={2.08} span={1.21} t={t} />
        <Type text={txt[2]} x={971} y={809} size={48} weight={500} at={2.84} tracking={0.005} t={t} />
      </div>
    </div>
  );
}
const forms: Name[] = ['integral', 'probability', 'ce', 'space'];
const sizes = [113, 84, 104, 142];
export function Research({ t }: { t: number }) {
  const txt = script[7].copy;
  return (
    <div style={{ ...full, background: '#000' }}>
      {forms.map((name, i) => {
        const start = [0, 1.72, 3.44, 5.13][i],
          u = t - start;
        if (u < 0 || u > 2.23) return null;
        const arrive = fall(u, 0, 0.82),
          exit = i === 3 ? 0 : In(u, 1.57, 2.14);
        const depth = 1 - arrive + exit,
          z = 0.68 + 0.32 * arrive + 0.034 * u + exit * 0.77;
        const last = i === 3 ? lin(t, 6.36, 7) : 0;
        const a = ramp(u, 0, 0.35) * (1 - ramp(exit, 0, 0.91));
        return (
          <div
            key={name}
            style={{
              ...full,
              opacity: a,
              transformOrigin: '960px 415px',
              transform: `perspective(2300px) translateY(${depth * (1 - arrive) * 135 - exit * 135}px) rotateX(${(1 - arrive) * -29 + exit * 19}deg) rotateY(${(1 - arrive) * (i % 2 ? 9 : -9)}deg) scale(${z})`,
              filter: blur(depth * 8),
            }}
          >
            <Formula name={name} x={960} y={413 + last * 112} em={sizes[i]} color="#fbfbfd" collapse={last} />
            <div style={{ ...full, opacity: 1 - ramp(u, 1.29, 1.69) }}>
              <Type
                text={
                  <span style={{ ...red, backgroundImage: 'linear-gradient(105deg,#ff6042,#ffac42)' }}>
                    {txt[i]}
                  </span>
                }
                y={752}
                size={87}
                weight={600}
                tracking={-0.026}
                at={0.12}
                t={u}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function EndCard({ t }: { t: number }) {
  const txt = script[8].copy,
    v = In(t, 0.06, 1.13);
  return (
    <div style={{ ...full, background: 'white' }}>
      <div style={{ ...full, background: '#000', opacity: 1 - v }} />
      <ProductLogo
        y={296 + 198 * (1 - fall(t, 0.06, 1.46))}
        size={328}
        opacity={ramp(t, 0.21, 0.95)}
        pose={scale(0.62 + 0.38 * pop(t, 0.13, 0.7))}
        shine={lin(t, 0.77, 2.23)}
      />
      <Type text={txt[0]} y={552} size={141} weight={650} tracking={-0.032} at={0.75} t={t} />
      <Type text={txt[1]} x={974} y={710} size={58} tracking={-0.018} weight={540} at={1.48} t={t} />
      <Type text={txt[2]} y={883} size={32} weight={460} color="#737379" tracking={-0.012} at={2.14} t={t} />
    </div>
  );
}
export function Cover() {
  return (
    <div style={{ ...full, background: 'radial-gradient(ellipse at 67% 50%,white 15%,#f5f5f7 73%,#eeeef1)' }}>
      <div
        style={{ ...full, background: 'radial-gradient(ellipse 36% 52% at 79% 54%,#ffb76c28,transparent)' }}
      />
      <div
        style={{ ...xy(136, 170), fontSize: 40, fontWeight: 500, letterSpacing: '-.014em', color: '#626267' }}
      >
        macOS · WPS Office
      </div>
      <div style={{ ...xy(122, 269), fontSize: 198, fontWeight: 650, letterSpacing: '-.032em' }}>
        LinkMath
      </div>
      <div style={{ ...xy(135, 545), fontSize: 72, fontWeight: 600, letterSpacing: '-.014em' }}>
        让公式，<span style={red}>回归简单。</span>
      </div>
      <div style={{ ...xy(139, 752), fontWeight: 500, letterSpacing: '-.012em', fontSize: 46 }}>
        LaTeX <span style={red}>⇄</span> MathType
      </div>
      <div
        style={{
          ...mid(1440, 531, 'perspective(2300px) rotateY(-15deg) rotateX(8deg) rotateZ(-7deg)'),
          width: 800,
          height: 850,
        }}
      >
        <Formula name="space" x={396} y={64} em={81} color="#afb0b7" />
        <ProductLogo x={393} y={418} size={583} />
        <Formula name="integral" x={395} y={779} em={69} color="#777980" />
      </div>
    </div>
  );
}
