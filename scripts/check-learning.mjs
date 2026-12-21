// 只检查静态产物，构建和 GitHub Actions 都不读取外部资料。
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import config from '../astro.config.mjs';

const base = config.base.replace(/\/$/, '') + '/';
const root = 'dist';
const learn = join(root, 'learn');
for (const [name, minimum] of Object.entries({ concepts: 30, topics: 5, guides: 10, routes: 3 })) {
  const count = readdirSync(join(learn, name), { withFileTypes: true }).filter(entry => entry.isDirectory()).length;
  assert.ok(count >= minimum, name + ': expected at least ' + minimum + ' pages');
}
assert.ok(existsSync(join(learn, 'lab', 'index.html')));
assert.ok(existsSync(join(learn, 'map', 'index.html')));
assert.ok(!existsSync(join(learn, 'guides', 'template', 'index.html')), 'Draft template must stay private');
const pages = readdirSync(learn, { recursive: true }).filter(file => file.endsWith('index.html'));
for (const page of pages) {
  const html = readFileSync(join(learn, page), 'utf8');
  assert.equal(html.match(/<h1(?:\s|>)/g)?.length, 1, page + ' should have a single heading');
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (href.startsWith('https://') || href.startsWith('#')) continue;
    assert.ok(href.startsWith(base), page + ': invalid path ' + href);
    let target = join(root, decodeURIComponent(href.slice(base.length).split(/[?#]/)[0]));
    if (statSync(target, { throwIfNoEntry: false })?.isDirectory()) target = join(target, 'index.html');
    assert.ok(existsSync(target), page + ': broken link ' + href);
  }
}
console.log('Verified ' + pages.length + ' learning pages and their internal links.');
