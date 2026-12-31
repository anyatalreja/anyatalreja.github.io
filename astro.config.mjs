import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { parse } from 'smol-toml';

const { site } = parse(readFileSync(new URL('./site.toml', import.meta.url), 'utf8'));

export default defineConfig({
  site: site.url,
  output: 'static',
  redirects: {
    '/admin': 'https://app.pagescms.org/github/anyatalreja/anyatalreja.github.io',
  },
  devToolbar: { enabled: false },
  server: { port: 3000 },
  vite: { server: { strictPort: true } }
});
