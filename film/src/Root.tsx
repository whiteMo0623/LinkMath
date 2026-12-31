import { Audio, Composition, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { script, font, ink, xy } from './kit';
import { Opening, Introducing, Research, EndCard, Cover } from './Brand';
import timing from './timeline.json';
import { FromAI, OneClick, BothWays, DoubleClick, Create } from './Demo';
import './style.css';
const fps = timing.fps;
const shots = [Opening, Introducing, FromAI, OneClick, BothWays, DoubleClick, Create, Research, EndCard];
const lengths = script.map((s) => Math.round(s.seconds * fps));
const start = (i: number) => lengths.slice(0, i).reduce((a, b) => a + b, 0);
const length = start(shots.length);
function Paint({ index }: { index: number }) {
  const f = useCurrentFrame(),
    Scene = shots[index];
  return <Scene t={((f / fps) * script[index].base) / script[index].seconds} />;
}
function AudioTimeline({ index }: { index: number }) {
  return <Audio src={staticFile('audio/Mix.wav')} trimBefore={index >= 0 ? start(index) : 0} />;
}
function Stage({ index, silent = false }: { index: number; silent?: boolean }) {
  const { width } = useVideoConfig();
  return (
    <div
      style={{
        ...xy(0, 0, 1920, 1080),
        overflow: 'hidden',
        background: '#000',
        transformOrigin: '0 0',
        transform: 'scale(' + width / 1920 + ')',
        fontFamily: font,
        color: ink,
      }}
    >
      {index === -2 ? (
        <Cover />
      ) : index >= 0 ? (
        <Paint index={index} />
      ) : (
        script.map((s, i) => (
          <Sequence key={s.id} name={s.id} from={start(i)} durationInFrames={lengths[i]}>
            <Paint index={i} />
          </Sequence>
        ))
      )}
      {!silent && index !== -2 && <AudioTimeline index={index} />}
    </div>
  );
}
export function Root() {
  return (
    <>
      {[
        ...script.map((s, i) => ({ id: s.id, i, n: lengths[i] })),
        { id: 'Launch', i: -1, n: length },
        { id: 'Poster', i: -2, n: 1 },
      ].map(({ id, i, n }) => (
        <Composition
          key={id}
          id={id}
          component={Stage}
          fps={fps}
          durationInFrames={n}
          width={3840}
          height={2160}
          defaultProps={{ index: i, silent: false }}
        />
      ))}
    </>
  );
}
