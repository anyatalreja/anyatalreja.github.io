import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { parse } from 'smol-toml';

const settings = parse(readFileSync('site.toml', 'utf8'));
const feedEnabled = settings.rss?.enabled ?? false;
const pages = readdirSync('dist', { recursive: true })
  .filter(file => file.endsWith('.html'))
  .map(file => file.split(sep).join('/'));
const origin = new URL(settings.site.url).origin;

assert(pages.includes('index.html'), 'Missing homepage');
assert(pages.includes('blog/index.html'), 'Missing blog');
assert(existsSync('.pages.yml'), 'Missing Pages CMS configuration');
assert(pages.includes('admin/index.html'), 'Missing editor shortcut');
assert.equal(existsSync('dist/rss.xml'), feedEnabled, 'RSS output differs from site.toml');

for (const file of pages) {
  const html = readFileSync(join('dist', file), 'utf8');
  if (file === 'admin/index.html') {
    const editor = 'https://app.pagescms.org/github/anyatalreja/anyatalreja.github.io';
    assert(html.includes(`content="0;url=${editor}"`), 'Incorrect Pages CMS destination');
    assert(html.includes('content="noindex"'), 'Editor shortcut should not be indexed');
    continue;
  }
  const url = new URL(file.replace(/index\.html$/, ''), origin);
  if (file !== '404.html') {
    assert(html.includes(`rel="canonical" href="${url.href}"`), `Incorrect canonical URL on ${url.pathname}`);
  }
  const discovery = /<link [^>]*type="application\/rss\+xml"[^>]*href="\/rss\.xml"/.test(html);
  assert.equal(discovery, feedEnabled, `RSS discovery on ${url.pathname}`);
  if (file === 'blog/index.html') {
    assert.equal(/<a [^>]*href="\/rss\.xml"/.test(html), feedEnabled, 'Blog RSS link');
  }

  const buttons = [...html.matchAll(/ data-project="([^"]+)"/g)].map(match => match[1]);
  const details = [...html.matchAll(/<article [^>]*id="item-([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(buttons, details, `Project viewer order on ${url.pathname}`);

  for (const [, value] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
    const target = new URL(value.replaceAll('&amp;', '&'), url);
    if (target.origin !== origin) continue;
    const path = join('dist', decodeURIComponent(target.pathname));
    const output = target.pathname.endsWith('/') ? join(path, 'index.html') : path;
    assert(existsSync(output) || existsSync(join(output, 'index.html')),
      `Broken link or asset on ${url.pathname} → ${value}`);
  }
}

console.log(`Checked ${pages.length} pages, their links, images and project viewers. RSS is ${feedEnabled ? 'on' : 'off'}.`);
