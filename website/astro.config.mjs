import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://whitemo0623.github.io',
  base: '/LinkMath',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false }
});
