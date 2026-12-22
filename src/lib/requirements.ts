import raw from '../../data/openviking-requirements.json';
import { withBase } from './content';

export type PrRole = 'core' | 'support' | 'history';
export type RequirementStage = 'shipped' | 'iterating';

export interface PrRef {
  number: number;
  title: string;
  url: string;
  merged_at: string;
  author: string;
  additions: number;
  deletions: number;
  changed_files: number;
  type: string;
  type_label: string;
  role?: PrRole;
  note?: string;
}

export interface Requirement {
  id: string;
  module: string;
  icon: string;
  stage: RequirementStage;
  title: string;
  one_liner: string;
  want: string;
  problem: string;
  delivered: string[];
  boundary: string;
  why: string[];
  audience: string;
  tags: string[];
  first_merged: string;
  last_merged: string;
  prs: PrRef[];
}

export interface SmallPr extends PrRef {
  module: string;
  plain: string;
}

export interface RequirementsMeta {
  repo: string;
  repo_name: string;
  repo_url: string;
  updated_at: string;
  last_merged_at: string;
  last_run_at: string;
  window: { since: string; until: string };
  total_merged: number;
  mode: string;
  run_note: string;
  criteria: { title: string; text: string }[];
  module_labels: Record<string, string>;
  type_labels: Record<string, string>;
  runs?: {
    at: string;
    mode: string;
    since: string;
    fetched: number;
    attached: number;
    created: string[];
    small: number;
    fallback: number;
    failed?: number[];
  }[];
}

export interface RequirementsData {
  meta: RequirementsMeta;
  requirements: Requirement[];
  small_prs: SmallPr[];
}

export const radar = raw as unknown as RequirementsData;

export const ROLE_LABEL: Record<PrRole, string> = {
  core: '核心改动',
  support: '配套改动',
  history: '过程记录',
};

export const STAGE_LABEL: Record<RequirementStage, string> = {
  shipped: '已成形',
  iterating: '持续迭代',
};

export function moduleLabel(key: string): string {
  return radar.meta.module_labels[key] ?? key;
}

export function radarHref(id?: string): string {
  return withBase(id ? `/requirements/${id}` : '/requirements');
}

export function prShort(n: number): string {
  return `#${n}`;
}

/** "2026-12-15" → "12-15" */
export function shortDate(iso: string): string {
  return iso.slice(5);
}

export function radarStats() {
  const reqs = radar.requirements;
  const prCount = reqs.reduce((n, r) => n + r.prs.length, 0);
  const modules = new Set<string>([
    ...reqs.map((r) => r.module),
    ...radar.small_prs.map((p) => p.module),
  ]);
  return {
    requirements: reqs.length,
    prCount,
    small: radar.small_prs.length,
    total: radar.meta.total_merged,
    modules: modules.size,
  };
}

/** 列表页筛选器：只列出小改动里实际出现的模块，按条数从多到少 */
export function smallPrModules(): { key: string; label: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of radar.small_prs) map.set(p.module, (map.get(p.module) ?? 0) + 1);
  return [...map.entries()]
    .map(([key, count]) => ({ key, label: moduleLabel(key), count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'zh-Hans-CN'));
}

/** 小改动里出现过的 PR 类型（用于下拉筛选） */
export function smallPrTypes(): { key: string; label: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of radar.small_prs) map.set(p.type, (map.get(p.type) ?? 0) + 1);
  return [...map.entries()]
    .map(([key, count]) => ({ key, label: radar.meta.type_labels[key] ?? key, count }))
    .sort((a, b) => b.count - a.count);
}

/** 详情页底部：按当前顺序取后面 3 个需求（循环） */
export function otherRequirements(currentId: string, limit = 3): Requirement[] {
  const list = radar.requirements;
  const idx = list.findIndex((r) => r.id === currentId);
  if (idx < 0) return list.slice(0, limit);
  return [...list.slice(idx + 1), ...list.slice(0, idx)].slice(0, limit);
}
