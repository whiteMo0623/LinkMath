// Use the same TeX packages, font paths and dimensions as LinkMath's render-equations.cjs.
const fs = require('node:fs'),
  vm = require('node:vm');
const bounds = require('svg-path-bounds'),
  svgpath = require('svgpath');
const { mathjax } = require('mathjax-full/js/mathjax.js');
const { TeX } = require('mathjax-full/js/input/tex.js');
const { SVG } = require('mathjax-full/js/output/svg.js');
const adaptor = require('mathjax-full/js/adaptors/liteAdaptor.js').liteAdaptor();
require('mathjax-full/js/handlers/html.js').RegisterHTMLHandler(adaptor);
for (const p of ['ams', 'color', 'boldsymbol'])
  require('mathjax-full/js/input/tex/' + p + '/' + p[0].toUpperCase() + p.slice(1) + 'Configuration.js');
const tex = new TeX({
  packages: ['base', 'ams', 'color', 'boldsymbol'],
  formatError(_, e) {
    throw e;
  },
});
const doc = mathjax.document('', { InputJax: tex, OutputJax: new SVG({ fontCache: 'none' }) });
const T = String.raw;
const formulas = {
  intro: T`\mathcal{L}(\theta)=\frac{1}{N}\sum_{i=1}^{N}\left(y_i-f_\theta(x_i)\right)^2`,
  space: T`X \in \mathbb{R}^{N \times D}`,
  n: 'N',
  d: 'D',
  dk: 'd_k',
  qkv: T`Q=XW_Q,\quad K=XW_K,\quad V=XW_V`,
  attention: T`\mathrm{Attention}(Q,K,V)=\mathrm{softmax}\left(\frac{QK^{\mathrm T}}{\sqrt{d_k}}\right)V`,
  reverse: T`\operatorname{Attention}(Q,K,V)=\operatorname{softmax}\left(\frac{QK^{\mathrm{T}}}{\sqrt{d_{k}}}\right)V`,
  integral: T`\int_0^\infty e^{-x^2}dx=\frac{\sqrt{\pi}}{2}`,
  probability: T`p(x)=\frac{1}{\sqrt{2\pi\sigma^2}}\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)`,
  ce: T`\mathcal{L}_{CE}=-\sum_{i=1}^{C}y_i\log p_i`,
  matrix: T`A=\begin{bmatrix}a&b\\c&d\end{bmatrix}`,
  a: 'A',
  eq: 'A=',
  logoMath: T`\mathcal{L}`,
};
const loss = T`\mathcal{L}=\mathcal{L}_{cls}+\lambda`,
  reg = T`\mathcal{L}_{reg}`;
formulas.loss = loss + reg;
formulas.loss1 = loss + '_1' + reg;
formulas.plus = formulas.loss1 + '+';
formulas.lambda = formulas.plus + T`\lambda`;
formulas.lambda2 = formulas.lambda + '_2';
formulas.aux0 = formulas.lambda2 + T`\mathcal{L}`;
for (const s of ['a', 'au', 'aux', 'c', 'co', 'con'])
  formulas[s === 'a' ? 'aux1' : s] = formulas.aux0 + '_{' + s + '}';
const round = (x) => Math.round(x * 100) / 100;
function toGlyphs(latex, display) {
  tex.reset();
  const svg = adaptor.tags(doc.convert(latex, { display }), 'svg')[0];
  const [x, y, w, h] = adaptor.getAttribute(svg, 'viewBox').split(/\s+/).map(Number);
  const glyphs = [];
  function walk(el, tx, ty, sx, sy, kind) {
    const get = (k) => adaptor.getAttribute(el, k),
      tag = adaptor.kind(el);
    kind = get('data-mml-node') || kind;
    for (const [_, fn, params] of (get('transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const [a, b] = params
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      if (fn === 'translate') {
        tx += a * sx;
        ty += (b || 0) * sy;
      } else if (fn === 'scale') {
        sx *= a;
        sy *= b ?? a;
      } else throw Error(fn);
    }
    if (tag === 'path' || tag === 'rect') {
      let d = get('d'),
        c =
          tag === 'rect'
            ? kind === 'msqrt'
              ? 'bar'
              : 'frac'
            : String.fromCodePoint(parseInt(get('data-c'), 16)).normalize('NFKD');
      if (tag === 'rect')
        d =
          'M' +
          (+get('x') || 0) +
          ' ' +
          (+get('y') || 0) +
          'h' +
          get('width') +
          'v' +
          get('height') +
          'h-' +
          get('width') +
          'Z';
      if (!d) {
        console.log('space', get('data-c'));
        return;
      }
      let placed = svgpath(d).matrix([sx, 0, 0, sy, tx, ty]).round(2).toString();
      if (!placed) {
        console.log(get('data-c'), d);
        throw Error('missing');
      }
      const [l, t, r, b] = bounds(placed),
        cx = round((l + r) / 2),
        cy = round((t + b) / 2);
      glyphs.push({
        c,
        x: cx,
        y: cy,
        w: round(r - l),
        h: round(b - t),
        path: svgpath(placed).translate(-cx, -cy).round(2).toString(),
      });
    } else if (tag === 'text') throw Error('Unexpected system glyph in ' + latex);
    else adaptor.childNodes(el).forEach((n) => walk(n, tx, ty, sx, sy, kind));
  }
  walk(svg, -w / 2 - x, -h / 2 - y, 1, 1, '');
  return { latex, w, h, baseline: -y - h / 2, glyphs };
}
let all = {};
for (const [name, latex] of Object.entries(formulas)) {
  const display = !['space', 'n', 'd', 'dk', 'loss', 'con'].includes(name);
  const f = toGlyphs(latex, display);
  all[name] = f;
  console.log(name, f.w, f.h, f.glyphs.map((g) => g.c).join(' '));
}
fs.writeFileSync('src/formulas.json', JSON.stringify(all));
const palette = vm.runInNewContext(
  ['palette.js', 'previews.js'].map((x) => fs.readFileSync('src/' + x, 'utf8')).join('\n') +
    '\nObject.entries(groups).map(([title,items])=>({title,items:items.map(i=>({...i,html:previews.get(i.preview)}))}))'
);
if (palette.some((p) => p.items.some((i) => !i.html))) throw Error('Incomplete MathLive preview pack');
fs.writeFileSync('src/palette.json', JSON.stringify(palette));
