// Optional subtitles mirror prominent on-screen lines. Timing is in the director's
// original local seconds so exported captions follow scene duration changes.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { scenes, fps } = require('../src/timeline.json');
const marks = [
  [
    [3.26, 4.22, 0],
    [4.22, 5.86, 0, 1],
  ],
  [
    [2.23, 2.97, 0, 1],
    [2.97, 6.79, 'brand', 2],
  ],
  [[10.27, 11.62, 0]],
  [
    [12.27, 12.85, 0],
    [12.85, 14.99, 0, 1],
  ],
  [
    [7.53, 8.18, 0],
    [8.18, 9.7, 0, 1],
  ],
  [
    [9.78, 10.31, 0],
    [10.31, 12.42, 0, 1],
  ],
  [
    [10.13, 10.46, 0],
    [10.46, 11.84, 0, 1],
  ],
  [
    [0.15, 1.59, 0],
    [1.87, 3.31, 1],
    [3.59, 5.06, 2],
    [5.28, 6.68, 3],
  ],
  [
    [0.96, 1.6, 0],
    [1.6, 2.29, 0, 1],
    [2.29, 6, 0, 1, 2],
  ],
];
const clock = (f) => new Date(Math.round((1000 * f) / fps)).toISOString().slice(11, 23).replace('.', ',');
const lines = [];
let at = 0;
for (const [i, s] of scenes.entries()) {
  const stamp = (t) => clock(at + Math.round(((t * s.seconds) / s.base) * fps));
  for (const [a, b, ...fields] of marks[i]) {
    const text = fields.map((k) => (k === 'brand' ? s.copy.slice(0, 2).join(' ') : s.copy[k])).join('\n');
    lines.push([lines.length + 1, stamp(a) + ' --> ' + stamp(b), text].join('\n'));
  }
  at += Math.round(s.seconds * fps);
}
fs.mkdirSync('release', { recursive: true });
fs.writeFileSync('release/LinkMath.zh-Hans.srt', lines.join('\n\n') + '\n');
