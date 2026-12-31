// Decode every frame, check that the two exports start at zero and have gapless PTS.
// A compact luma pass catches sustained blank frames and unexpected cuts.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const { scenes, fps } = require('../src/timeline.json');
const formula = require('../src/formulas.json');
const ff = process.env.FFMPEG ?? require('@ffmpeg-installer/ffmpeg').path;
const probe = process.env.FFPROBE ?? require('@ffprobe-installer/ffprobe').path;
const n = scenes.reduce((a, s) => a + Math.round(s.seconds * fps), 0);
const wav = fs.readFileSync('public/audio/Mix.wav');
const run = (bin, ...args) => execFileSync(bin, ['-v', 'error', ...args], { maxBuffer: 150e6 });
assert.equal(wav.readUInt32LE(24), 48000);
assert.equal(wav.readUInt32LE(40), ((4 * n) / fps) * 48000);
const pixels = 160 * 90;
const sounds = [];
for (const [res, w, h] of [
  ['4K60', 3840, 2160],
  ['1080p60', 1920, 1080],
]) {
  const file = 'release/LinkMath-' + res + '.mp4';
  const meta = JSON.parse(run(probe, '-show_streams', '-of', 'json', file));
  const [v, a] = meta.streams;
  assert.equal(v.codec_name, 'h264');
  assert.equal(v.width, w);
  assert.equal(v.height, h);
  assert.equal(v.r_frame_rate, fps + '/1');
  assert.equal(v.avg_frame_rate, fps + '/1');
  assert.equal(v.color_space, 'bt709');
  assert.equal(v.pix_fmt, 'yuv420p');
  assert.equal(+v.nb_frames, n);
  assert.equal(+v.start_time, 0);
  assert.equal(+a.start_time, 0);
  assert.ok(Math.abs(+a.duration - n / fps) < 0.023);
  assert.equal(a.codec_name, 'aac');
  assert.equal(a.channels, 2);
  assert.equal(+a.sample_rate, 48000);
  const frames = run(
    probe,
    '-select_streams',
    'v:0',
    '-show_packets',
    '-show_entries',
    'packet=pts_time',
    '-of',
    'csv=p=0',
    file
  )
    .toString()
    .trim()
    .split(/\s+/)
    .map(Number)
    .sort((a, b) => a - b);
  assert.equal(frames.length, n);
  assert.ok(frames.every((p, i) => Math.abs(p - i / fps) < 0.00001));
  console.log(res, v.width, v.height, 'frames', frames.length, 'audio', a.duration, 'continuous PTS');
  const sound = run(ff, '-xerror', '-i', file, '-vn', '-f', 's16le', '-');
  sounds.push(sound);
  let dot = 0,
    src = 0,
    dest = 0;
  for (let i = 0; i < wav.length - 44; i += 8) {
    const a = wav.readInt16LE(i + 44),
      b = sound.readInt16LE(i);
    dot += a * b;
    src += a * a;
    dest += b * b;
  }
  console.log('decoded audio correlation with mix', dot / Math.sqrt(src * dest));
  assert.ok(dot / Math.sqrt(src * dest) > 0.98);
  const bytes = run(
    ff,
    '-xerror',
    '-i',
    file,
    '-an',
    '-vf',
    'scale=160:90:flags=fast_bilinear,format=gray',
    '-vsync',
    '0',
    '-f',
    'rawvideo',
    '-'
  );
  assert.equal(bytes.length, pixels * n);
  let step = 0,
    at = 0,
    blank = 0,
    blankMax = 0,
    tail = 0,
    still = 0;
  for (let i = 0; i < n; i++) {
    let delta = 0,
      white = 0,
      black = 0;
    for (let j = i * pixels; j < (i + 1) * pixels; j++) {
      if (i) delta += Math.abs(bytes[j] - bytes[j - pixels]);
      white += bytes[j] > 250 ? 1 : 0;
      black += bytes[j] < 5 ? 1 : 0;
    }
    if (delta / pixels > step) {
      step = delta / pixels;
      at = i;
    }
    const uniform = Math.max(white, black) > pixels * 0.9997;
    blank = uniform ? blank + 1 : 0;
    blankMax = Math.max(blankMax, blank);
    if (i >= n - 2.5 * fps && delta / pixels > tail) tail = delta / pixels;
    if (i >= n - 2.5 * fps && delta / pixels < 0.25) still++;
  }
  console.log({
    largestChangeFrame: at,
    maxLumaStep: step.toFixed(2),
    maxUniformFrames: blankMax,
    endCardDelta: tail.toFixed(4),
    stableFramesInLast2point5s: still,
  });
  assert.ok(blankMax < fps * 0.55);
  assert.ok(still >= 2.5 * fps - 1);
}
assert.deepEqual(sounds[0], sounds[1]);
for (const key of ['Score', 'Effects', 'Mix']) {
  const data = run(ff, '-xerror', '-i', 'public/audio/' + key + '.mp3', '-f', 's16le', '-');
  assert.ok(Math.abs(data.length - wav.length + 44) <= 4608);
}
assert.equal(formula.attention.w, formula.reverse.w);
assert.deepEqual(formula.attention.glyphs, formula.reverse.glyphs);
assert.equal(formula.matrix.glyphs.map((g) => g.c).join(''), 'A=[abcd]');
assert.ok(formula.con.latex.includes('_{con}'));
assert.ok(formula.aux.latex.includes('_{aux}'));
for (const f of Object.values(formula))
  for (const g of f.glyphs) assert.ok(g.path && g.w > 0 && g.h > 0 && !g.path.includes('NaN'));
console.log('PASS');
