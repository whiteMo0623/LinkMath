// Deterministic, sample-accurate edit of the two Sound recordings. 48 kHz stereo.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { fps, scenes, music } = require('../src/timeline.json');
const cues = require('../src/cues.json');
const ff = process.env.FFMPEG ?? require('@ffmpeg-installer/ffmpeg').path;
const dir = 'public/audio',
  rate = 48000;
const length = scenes.reduce((s, x) => s + Math.round(x.seconds * fps), 0) / fps;
fs.mkdirSync(dir + '/fx', { recursive: true });
const decode = (name) => {
  const b = execFileSync(
    ff,
    ['-v', 'error', '-i', dir + '/' + name, '-ar', '48000', '-ac', '2', '-f', 'f32le', '-'],
    { maxBuffer: 256e6 }
  );
  return new Float32Array(b.buffer, b.byteOffset, b.length / 4);
};
function save(name, x, mp3 = false) {
  const buffer = Buffer.alloc(44 + x.length * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(buffer.length - 8, 4);
  buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(2, 22);
  buffer.writeUInt32LE(rate, 24);
  buffer.writeUInt32LE(4 * rate, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++)
    buffer.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32766), 44 + 2 * i);
  const file = dir + '/' + name;
  fs.writeFileSync(file + '.wav', buffer);
  if (mp3)
    execFileSync(ff, [
      '-v',
      'error',
      '-y',
      '-i',
      file + '.wav',
      '-codec:a',
      'libmp3lame',
      '-q:a',
      '2',
      file + '.mp3',
    ]);
}
const blank = (s) => new Float32Array(Math.round(rate * s) * 2);
const limit = (t) => Math.min(1, Math.max(0, t));
const sine = (v) => Math.sin(Math.PI * 0.5 * limit(v));
function add(dest, sound, t, g = 1, pan = 0) {
  const j = 2 * Math.round(t * rate);
  for (let i = Math.max(0, -j); i < sound.length && i + j < dest.length; i++)
    dest[i + j] += sound[i] * g * (1 + (i % 2 ? pan : -pan));
  return dest;
}
function part(x, a, b, speed = 1, fade = 0.002, tail = 0.02, reverse = false) {
  const y = blank((b - a) / speed);
  for (let i = 0; i < y.length / 2; i++) {
    const s = reverse ? b * rate - 2 - i * speed : a * rate + i * speed,
      n = Math.floor(s),
      v = s - n;
    const env = sine(i / rate / fade) * sine((y.length / 2 - i) / rate / tail);
    for (let c = 0; c < 2; c++)
      y[i * 2 + c] = ((x[2 * n + c] || 0) * (1 - v) + (x[2 * n + 2 + c] || 0) * v) * env;
  }
  return y;
}
const peak = (x) => x.reduce((p, v) => Math.max(Math.abs(v), p), 0);
function gain(x, db) {
  const g = 10 ** (db / 20) / (peak(x) || 1);
  for (let i = 0; i < x.length; i++) x[i] *= g;
  return x;
}
function low(x, hz) {
  const k = 1 - Math.exp((-2 * Math.PI * hz) / rate);
  for (let i = 2; i < x.length; i++) x[i] = x[i - 2] * (1 - k) + x[i] * k;
  return x;
}
// Diffuse the noise floor of the recorded keystrokes, shaping the stereo
// envelope and the low-pass cutoff independently for opening and closing.
function air(x, len, up) {
  const y = blank(len);
  let seed = up ? 38273 : 98257;
  const next = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const start = (3.37 * rate) | 0;
  const sample = () => Math.tanh(180 * x[2 * (start + ((next() * 0.84 * rate) | 0))]);
  const a = [0, 0],
    b = [0, 0],
    c = [0, 0],
    d = [0, 0];
  for (let i = 0; i < y.length / 2; i++) {
    const t = (2 * i) / y.length,
      v = up ? t : 1 - t;
    const k = 1 - Math.exp((-2 * Math.PI * (275 + 1320 * v * v)) / rate);
    const env = Math.sin(Math.PI * Math.pow(t, up ? 1.38 : 0.72)) ** 2.5;
    const sum = sample() + sample() + sample() + sample();
    for (let side = 0; side < 2; side++) {
      a[side] += (sum + sample() * 1.15 - a[side]) * k;
      b[side] += (a[side] - b[side]) * k;
      c[side] += (b[side] - c[side]) * k;
      d[side] += (c[side] - d[side]) * 0.017;
      y[2 * i + side] = (c[side] - d[side]) * env;
    }
  }
  return y;
}
const tape = decode('Foley.wav'),
  src = decode(music);
const cut = (...p) => part(tape, ...p);
const click = gain(low(cut(0.131, 0.301, 0.97, 0.002, 0.046), 9600), -17);
const release = gain(cut(1.6, 1.82, 1.21), -23);
const tick = gain(cut(8.049, 8.34, 1.22), -22);
const double = add(add(blank(0.46), click, 0, 0.93), cut(0.131, 0.31, 1.06), 0.22, 0.56);
const fx = {
  click,
  release,
  tick,
  double,
  key: gain(cut(3.078, 3.251, 0.98), -21),
  key2: gain(cut(3.649, 3.785, 1.07), -21.7),
  typing: gain(cut(3.078, 4.234, 1.13, 0.003, 0.045), -24),
  tab: gain(cut(6.6, 6.83, 0.86), -19),
  in: gain(air(tape, 0.53, true), -26.5),
  out: gain(air(tape, 0.45, false), -27),
  inhale: gain(air(tape, 1.24, true), -31),
  switch: gain(add(cut(9.048, 9.417, 1.07), click, 0, 0.039), -18.5),
  convert: gain(low(cut(10.023, 10.72, 0.78, 0.002, 0.135), 8500), -19),
  unfold: gain(low(cut(10.023, 10.43, 0.71, 0.039, 0.036, true), 6100), -21),
  settle: gain(low(cut(11.987, 13.02, 1, 0.002, 0.17), 6600), -23),
  logo: gain(low(cut(11.986, 13.07, 0.5, 0.003, 0.29), 4900), -18.5),
};
for (const [id, sound] of Object.entries(fx)) save('fx/' + id, sound);
const effects = blank(length);
let offset = 0;
const sheet = [];
for (const [s, scene] of scenes.entries()) {
  for (const [t, id, amplitude = 1] of cues[s]) {
    if (!fx[id]) throw Error('Unmapped foley ' + id);
    const frame = offset + Math.round((t / scene.base) * scene.seconds * fps);
    add(effects, fx[id], frame / fps, amplitude);
    sheet.push([frame, (frame / fps).toFixed(4), scene.id, id, amplitude]);
  }
  offset += Math.round(scene.seconds * fps);
}
fs.writeFileSync(
  dir + '/cues.csv',
  'frame,seconds,scene,sound,gain\n' + sheet.map((r) => r.join(',')).join('\n') + '\n'
);
// Keep original bar alignments for unchanged scenes. For a re-timed
// scene, stretch only that part of the original bed and preserve pitch.
function retime(original) {
  const result = blank(length);
  let srcStart = 0,
    dstStart = 0;
  for (const scene of scenes) {
    const oldDuration = scene.base,
      newDuration = Math.round(scene.seconds * fps) / fps;
    let segment = original.subarray(
      Math.round(srcStart * rate) * 2,
      Math.round((srcStart + oldDuration) * rate) * 2
    );
    if (Math.abs(newDuration - oldDuration) > 0.00001) {
      const stages = [];
      let tempo = oldDuration / newDuration;
      while (tempo < 0.5) {
        stages.push('atempo=0.5');
        tempo /= 0.5;
      }
      while (tempo > 2) {
        stages.push('atempo=2');
        tempo /= 2;
      }
      stages.push(
        'atempo=' + tempo,
        'apad',
        'atrim=duration=' + newDuration,
        'afade=t=in:d=0.006',
        'afade=t=out:st=' + Math.max(0, newDuration - 0.018) + ':d=0.018'
      );
      const b = execFileSync(
        ff,
        [
          '-v',
          'error',
          '-f',
          'f32le',
          '-ar',
          '48000',
          '-ac',
          '2',
          '-i',
          '-',
          '-af',
          stages.join(','),
          '-f',
          'f32le',
          '-',
        ],
        { input: Buffer.from(segment.buffer, segment.byteOffset, segment.byteLength), maxBuffer: 256e6 }
      );
      segment = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
    }
    add(result, segment, dstStart);
    srcStart += oldDuration;
    dstStart += newDuration;
  }
  return result;
}
let score = blank(music === 'Music.wav' ? 90 : length);
if (music === 'Music.wav') {
  // The downbeats at 32.785 and 83.89 move to the click and the closing cut.
  add(score, src, 7 / 60);
  add(score, gain(low(part(src, 3.96, 6.01, 0.64, 0.61, 1.54), 970), -26), 0.05);
  add(score, gain(low(part(src, 4.44, 5.98, 0.89, 0.37, 1.24, true), 800), -34), 1.44);
  add(score, part(src, 84.29, 87.8, 0.999, 0.74, 1.13), 85.06, 0.23, 0.21);
  add(score, part(src, 84.29, 87.8, 0.999, 0.94, 1.25), 85.65, 0.11, -0.23);
  if (scenes.some((s) => s.base !== s.seconds)) score = retime(score);
} else {
  const seconds = src.length / rate / 2;
  if (seconds < length - 0.02)
    throw Error('The replacement soundtrack needs ' + length + ' s. Received ' + seconds.toFixed(3) + ' s.');
  add(score, part(src, 0, length, 1, 0.025, 1.2), 0);
}
const result = blank(length);
for (let i = 0; i < result.length; i++) result[i] = score[i] + effects[i];
const g = Math.min(1.245, 0.87 / peak(result));
for (let i = 0; i < result.length; i++) {
  result[i] *= g;
  score[i] *= g;
  effects[i] *= g;
}
save('Score', score, true);
save('Effects', effects, true);
save('Mix', result, true);
console.log(
  'Duration',
  length,
  'cues',
  sheet.length,
  'gain',
  20 * Math.log10(g),
  'dB. Peak',
  20 * Math.log10(peak(result)),
  'dBFS.'
);
