// Optional rebuild after changing the palette. Run with playwright-core and a local Chromium.
const {chromium} = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const web = path.resolve(__dirname, '../src/web');
(async () => {
  const browser = await chromium.launch({executablePath:process.argv[2]});
  try {
    const page = await browser.newPage();
    await page.addScriptTag({path:path.join(web, 'mathlive.min.js')});
    await page.addScriptTag({path:path.join(web, 'palette.js')});
    const previews = await page.evaluate(async () => {
      MathfieldElement.fontsDirectory = null;
      const expressions = [...new Set(Object.values(groups).flat().map(item => item.preview))];
      const samples = expressions.map(tex => {
        const sample = document.createElement('math-span');
        sample.textContent = tex;
        document.body.append(sample);
        return sample;
      });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return expressions.map((tex, i) => {
        const markup = samples[i].shadowRoot.querySelector('[part=render]').innerHTML;
        if (!markup || !markup.includes('ML__latex')) throw new Error('Missing preview for ' + tex);
        return [tex, markup];
      });
    });
    fs.writeFileSync(path.join(web, 'previews.js'),
      '// Generated from palette.js by scripts/build-previews.cjs\nconst previews = new Map(' +
      JSON.stringify(previews) + ');\n');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
