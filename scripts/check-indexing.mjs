import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';

const site = 'https://www.bhummivastu.com';
const dist = 'dist';
const read = (file) => readFileSync(join(dist, file), 'utf8');
const locations = (xml) => Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);

const sitemap = `${site}/sitemap-index.xml`;
assert.ok(read('robots.txt').split(/\r?\n/).includes(`Sitemap: ${sitemap}`), 'robots.txt should advertise the sitemap');
const children = locations(read('sitemap-index.xml'));
assert.ok(children.length > 0, 'The sitemap index should list at least one sitemap');
const listed = new Set();
for (const child of children) {
  const url = new URL(child);
  assert.equal(url.origin, site, 'Child sitemaps should be hosted on the production origin');
  for (const page of locations(read(basename(url.pathname)))) {
    assert.ok(!listed.has(page), `Duplicate sitemap entry: ${page}`);
    listed.add(page);
  }
}

const expected = new Set();
for (const file of readdirSync(dist, { recursive: true }).filter((file) => file.endsWith('.html'))) {
  const head = read(file).split('</head>', 1)[0];
  const robots = head.match(/<meta\b[^>]*\bname="robots"[^>]*>/i)?.[0] ?? '';
  if (file === '404.html' || file.startsWith('tag/')) {
    assert.match(robots, /\bnoindex\b/i, `${file} should be noindex`);
  }
  if (/\bnoindex\b/i.test(robots)) continue;

  const canonicalTag = head.match(/<link\b[^>]*\brel="canonical"[^>]*>/i)?.[0];
  const canonical = canonicalTag?.match(/\bhref="([^"]+)"/i)?.[1];
  assert.ok(canonical, `${file} is indexable and needs a canonical`);

  const page = `${site}/${file.replace(/index\.html$/, '')}`;
  if (canonical === page) {
    expected.add(page);
  } else {
    // A declared alternate canonical is allowed. A slash mismatch is a redirect to the same page.
    assert.notEqual(canonical.replace(/\/$/, ''), page.replace(/\/$/, ''), `${file} canonical should use its live URL`);
  }
}
assert.ok(expected.has(`${site}/`) && expected.has(`${site}/blog/`) && expected.has(`${site}/services/`));
assert.deepEqual(listed, expected, 'The sitemap should exactly match the self-canonical, indexable HTML pages');
console.log(`Indexing checks passed for ${listed.size} sitemap URLs.`);
