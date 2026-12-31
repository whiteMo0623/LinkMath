import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { bundle } from '@remotion/bundler';
import { getCompositions, openBrowser, renderFrames, renderMedia, renderStill } from '@remotion/renderer';
const require = createRequire(import.meta.url);
const timing = require('../src/timeline.json');
const scenes = timing.scenes;
const work = path.resolve(process.env.WORK ?? '../back_up/linkmath-film');
const release = path.resolve('release');
const ffmpeg = process.env.FFMPEG ?? require('@ffmpeg-installer/ffmpeg').path;
for (const dir of ['check', 'renders', 'tmp']) fs.mkdirSync(work + '/' + dir, { recursive: true });
fs.mkdirSync(release, { recursive: true });
process.env.TMPDIR = work + '/tmp/';
const args = process.argv.slice(2);
const mode = args[0] || 'all';
const wanted = (args[1] || '1,2,3,4,5,6,7,8,9').split(',').map(Number);
const scale = Number(
  process.env.SCALE ?? (mode === 'quick' ? 0.25 : mode === 'check' ? 0.3333333333333333 : 1)
);
const usePng = scale === 1 || Boolean(process.env.PNG);
const scenePath = (n) => path.join(work, 'renders', n + '-' + scale + '.mp4');
const run = (...args) =>
  execFileSync(ffmpeg, ['-hide_banner', '-v', 'error', '-y', ...args], { stdio: 'inherit' });
const master = release + '/LinkMath-4K60.mp4';
const preview = release + '/LinkMath-1080p60.mp4';
function join() {
  const manifest = work + '/renders/join.txt';
  fs.writeFileSync(manifest, scenes.map((_, i) => "file '" + scenePath(i + 1) + "'").join('\n'));
  const dst = scale === 1 ? master : work + '/check/quick.mp4';
  run(
    '-f',
    'concat',
    '-safe',
    '0',
    '-i',
    manifest,
    '-i',
    'public/audio/Mix.wav',
    '-map',
    '0:v',
    '-map',
    '1:a',
    '-c:v',
    'copy',
    '-c:a',
    'aac',
    '-b:a',
    '320k',
    '-ar',
    '48000',
    '-movflags',
    '+faststart',
    '-metadata',
    'title=LinkMath · 让公式，回归简单。',
    dst
  );
  console.log(dst);
}
function downsample() {
  run(
    '-i',
    master,
    '-vf',
    'scale=1920:1080:flags=lanczos+accurate_rnd',
    '-c:v',
    'libx264',
    '-crf',
    '15',
    '-preset',
    'veryfast',
    '-pix_fmt',
    'yuv420p',
    '-colorspace',
    'bt709',
    '-color_trc',
    'bt709',
    '-color_primaries',
    'bt709',
    '-c:a',
    'copy',
    '-movflags',
    '+faststart',
    preview
  );
  console.log(preview);
}
async function render() {
  const shell = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  const local = fs.existsSync(shell)
    ? fs
        .readdirSync(shell)
        .filter((s) => s.startsWith('chromium_headless_shell-'))
        .sort()
        .reverse()
        .map((s) => shell + '/' + s + '/chrome-headless-shell-mac-' + process.arch + '/chrome-headless-shell')
        .find((f) => fs.existsSync(f))
    : undefined;
  const browserExecutable = process.env.CHROME || local || null;
  const serveUrl = await bundle({
    entryPoint: path.resolve('src/index.ts'),
    outDir: fs.mkdtempSync(work + '/tmp/bundle-'),
    enableCaching: false,
  });
  const puppeteerInstance = await openBrowser('chrome', { browserExecutable });
  try {
    const base = {
      serveUrl,
      browserExecutable,
      puppeteerInstance,
      inputProps: { silent: true },
      logLevel: 'error',
      timeoutInMilliseconds: 120000,
    };
    const comps = await getCompositions(serveUrl, base);
    const comp = (id) => comps.find((c) => c.id === id);
    if (mode === 'sample') {
      const frames = scenes.map((s, i) =>
        Math.round((scenes.slice(0, i).reduce((a, b) => a + b.seconds, 0) + s.seconds * 0.55) * timing.fps)
      );
      await renderFrames({
        ...base,
        composition: comp('Launch'),
        scale: 0.25,
        concurrency: 3,
        frames,
        outputDir: null,
        imageFormat: 'png',
        onFrameUpdate: () => {},
        onFrameBuffer: (buf, f) => fs.writeFileSync(work + '/check/launch-' + f + '.png', buf),
      });
      return;
    }
    if (mode === 'cover' || mode === 'all') {
      await renderStill({
        ...base,
        composition: comp('Poster'),
        output: release + '/LinkMath-Cover.png',
        imageFormat: 'png',
        frame: 0,
      });
      await renderStill({
        ...base,
        composition: comp('Poster'),
        output: release + '/LinkMath-Cover.jpg',
        imageFormat: 'jpeg',
        jpegQuality: 96,
        frame: 0,
      });
      if (mode === 'cover') return;
    }
    for (const n of wanted) {
      const composition = comp(scenes[n - 1].id),
        then = Date.now();
      const shared = { ...base, composition, scale, concurrency: Number(process.env.JOBS ?? 6), muted: true };
      console.log('Start', n, composition.id, new Date().toLocaleTimeString(), scale);
      if (mode === 'check') {
        const frames = (args[2] || '0.5,1,2,3,4,5')
          .split(',')
          .map(Number)
          .map((s) => Math.min(composition.durationInFrames - 1, Math.round(s * timing.fps)));
        await renderFrames({
          ...shared,
          frames: [...new Set(frames)],
          imageFormat: 'png',
          outputDir: null,
          onFrameUpdate: () => {},
          onFrameBuffer: (buf, f) => {
            fs.writeFileSync(work + '/check/' + n + '-' + f + '.png', buf);
          },
        });
      } else {
        let prev = 0;
        const out = scenePath(n);
        await renderMedia({
          ...shared,
          outputLocation: out,
          codec: 'h264',
          colorSpace: 'bt709',
          pixelFormat: 'yuv420p',
          crf: scale === 1 ? 14 : 17,
          x264Preset: 'veryfast',
          imageFormat: usePng ? 'png' : 'jpeg',
          jpegQuality: usePng ? undefined : 96,
          overwrite: true,
          onProgress: ({ renderedFrames: f }) => {
            if (f - prev >= 90) {
              prev = f;
              console.log(n, f, Math.round((Date.now() - then) / 100) / 10 + 's');
            }
          },
        });
      }
      console.log('Done', n, (Date.now() - then) / 1000);
    }
  } finally {
    await puppeteerInstance.close({ silent: true });
  }
}
if (mode === 'remux') {
  for (const source of [master, preview]) {
    const out = source.replace('.mp4', '-NewAudio.mp4');
    run(
      '-i',
      source,
      '-i',
      'public/audio/Mix.wav',
      '-map',
      '0:v',
      '-map',
      '1:a',
      '-c:v',
      'copy',
      '-c:a',
      'aac',
      '-b:a',
      '320k',
      '-ar',
      '48000',
      '-movflags',
      '+faststart',
      out
    );
    console.log(out);
  }
}
if (!['join', 'preview', 'remux'].includes(mode)) await render();
if (['all', 'quick', 'join'].includes(mode)) join();
if (['all', 'preview'].includes(mode)) downsample();
