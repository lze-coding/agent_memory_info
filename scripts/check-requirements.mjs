// 校验需求雷达数据与静态产物：数据自洽、每条 PR 只出现一次、页面与站内链接完整。
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import config from '../astro.config.mjs';

const base = config.base.replace(/\/$/, '') + '/';
const DATA_FILE = 'data/openviking-requirements.json';
const data = JSON.parse(readFileSync(DATA_FILE, 'utf8'));
const meta = data.meta ?? {};
const reqs = data.requirements ?? [];
const smalls = data.small_prs ?? [];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ROLES = new Set(['core', 'support', 'history']);
const STAGES = new Set(['shipped', 'iterating']);
const ICONS = new Set([
  'repo', 'branch', 'pr', 'merge', 'pr-draft', 'pr-closed', 'zap', 'cpu', 'gpu', 'memory', 'monitor',
  'terminal', 'calendar', 'clock', 'flask', 'activity', 'file', 'check', 'arrow-right', 'external',
  'layers', 'sparkles', 'tag', 'search', 'target', 'users', 'inbox', 'quote',
]);

const repo = meta.repo;
assert.ok(typeof repo === 'string' && /^[\w.-]+\/[\w.-]+$/.test(repo), 'meta.repo 不合法');
assert.ok(meta.repo_name && meta.repo_url, 'meta 缺少仓库信息');
assert.ok(DATE_RE.test(meta.updated_at), 'meta.updated_at 应为 YYYY-MM-DD');
assert.ok(DATE_RE.test(meta.window?.since) && DATE_RE.test(meta.window?.until), 'meta.window 日期不合法');
assert.ok(Array.isArray(meta.criteria) && meta.criteria.length >= 1, 'meta.criteria 为空');
assert.ok(meta.module_labels && typeof meta.module_labels === 'object', 'meta.module_labels 缺失');
assert.ok(meta.type_labels && typeof meta.type_labels === 'object', 'meta.type_labels 缺失');
assert.ok(reqs.length > 0, '至少应有 1 个需求');

const seen = new Map();
const modulesUsed = new Set();
const typesUsed = new Set();
const allDates = [];

function checkPr(p, where) {
  assert.ok(Number.isInteger(p.number) && p.number > 0, `${where}: PR number 不合法`);
  assert.ok(!seen.has(p.number), `PR #${p.number} 重复出现：${seen.get(p.number)} 与 ${where}`);
  seen.set(p.number, where);
  assert.ok(typeof p.title === 'string' && p.title.trim(), `#${p.number}: title 为空`);
  assert.equal(p.url, `https://github.com/${repo}/pull/${p.number}`, `#${p.number}: url 不匹配`);
  assert.ok(DATE_RE.test(p.merged_at), `#${p.number}: merged_at 不合法`);
  assert.ok(typeof p.author === 'string' && p.author.trim(), `#${p.number}: author 为空`);
  for (const k of ['additions', 'deletions', 'changed_files']) {
    assert.ok(Number.isInteger(p[k]) && p[k] >= 0, `#${p.number}: ${k} 不合法`);
  }
  assert.ok(meta.type_labels[p.type], `#${p.number}: 未登记的 type ${p.type}`);
  assert.equal(p.type_label, meta.type_labels[p.type], `#${p.number}: type_label 与 type 不一致`);
  typesUsed.add(p.type);
  allDates.push(p.merged_at);
}

const ids = new Set();
for (const r of reqs) {
  assert.ok(SLUG_RE.test(r.id), `需求 id 不合法: ${r.id}`);
  assert.ok(!ids.has(r.id), `需求 id 重复: ${r.id}`);
  ids.add(r.id);
  const where = `需求 ${r.id}`;
  assert.ok(meta.module_labels[r.module], `${where}: 未登记的 module ${r.module}`);
  assert.ok(ICONS.has(r.icon), `${where}: icon ${r.icon} 不在 GhIcon 列表`);
  assert.ok(STAGES.has(r.stage), `${where}: stage ${r.stage} 不合法`);
  for (const k of ['title', 'one_liner', 'want', 'problem', 'boundary', 'audience']) {
    assert.ok(typeof r[k] === 'string' && r[k].trim(), `${where}: ${k} 为空`);
  }
  for (const k of ['delivered', 'why', 'tags']) {
    assert.ok(Array.isArray(r[k]) && r[k].length > 0, `${where}: ${k} 为空`);
    for (const item of r[k]) assert.ok(typeof item === 'string' && item.trim(), `${where}: ${k} 含空项`);
  }
  assert.ok(Array.isArray(r.prs) && r.prs.length > 0, `${where}: 没有 PR`);
  assert.ok(r.prs.some((p) => p.role === 'core'), `${where}: 至少需要一个 core PR`);
  for (const p of r.prs) {
    checkPr(p, where);
    assert.ok(ROLES.has(p.role), `${where} #${p.number}: role 不合法`);
    assert.ok(typeof p.note === 'string' && p.note.trim(), `${where} #${p.number}: note 为空`);
  }
  const dates = r.prs.map((p) => p.merged_at).sort();
  assert.equal(r.first_merged, dates[0], `${where}: first_merged 与 PR 不一致`);
  assert.equal(r.last_merged, dates[dates.length - 1], `${where}: last_merged 与 PR 不一致`);
  modulesUsed.add(r.module);
}

for (const p of smalls) {
  const where = `小改动 #${p.number}`;
  checkPr(p, where);
  assert.ok(meta.module_labels[p.module], `${where}: 未登记的 module ${p.module}`);
  assert.ok(typeof p.plain === 'string' && p.plain.trim(), `${where}: plain 为空`);
  modulesUsed.add(p.module);
}

assert.equal(meta.total_merged, seen.size, `meta.total_merged=${meta.total_merged} 与实际 PR 数 ${seen.size} 不一致`);
allDates.sort();
assert.equal(meta.last_merged_at, allDates[allDates.length - 1], 'meta.last_merged_at 应为最新合入日期');
assert.equal(meta.window.until, allDates[allDates.length - 1], 'meta.window.until 应为最新合入日期');
assert.equal(meta.window.since, allDates[0], 'meta.window.since 应为最早合入日期');
for (const m of modulesUsed) assert.ok(meta.module_labels[m], `module_labels 缺少 ${m}`);
for (const m of Object.keys(meta.module_labels)) assert.ok(modulesUsed.has(m), `module_labels 含未使用的 ${m}`);
for (const t of typesUsed) assert.ok(meta.type_labels[t], `type_labels 缺少 ${t}`);

// 静态产物检查
const root = 'dist';
const radarDir = join(root, 'requirements');
assert.ok(existsSync(join(radarDir, 'index.html')), '缺少 dist/requirements/index.html，请先执行 astro build');
for (const r of reqs) {
  assert.ok(existsSync(join(radarDir, r.id, 'index.html')), `缺少需求详情页: ${r.id}`);
}
const pages = readdirSync(radarDir, { recursive: true }).filter((f) => f.endsWith('index.html'));
for (const page of pages) {
  const html = readFileSync(join(radarDir, page), 'utf8');
  assert.equal(html.match(/<h1(?:\s|>)/g)?.length, 1, page + ' should have a single heading');
  assert.ok(html.includes('需求雷达'), page + ' 应包含需求雷达标识');
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (href.startsWith('https://') || href.startsWith('#') || href.startsWith('mailto:')) continue;
    assert.ok(href.startsWith(base), page + ': invalid path ' + href);
    let target = join(root, decodeURIComponent(href.slice(base.length).split(/[?#]/)[0]));
    if (statSync(target, { throwIfNoEntry: false })?.isDirectory()) target = join(target, 'index.html');
    assert.ok(existsSync(target), page + ': broken link ' + href);
  }
}

const reqPrCount = reqs.reduce((n, r) => n + r.prs.length, 0);
console.log(
  `Verified ${reqs.length} requirements (${reqPrCount} PRs), ${smalls.length} small PRs, total ${seen.size} merged PRs, ${pages.length} radar pages.`,
);
