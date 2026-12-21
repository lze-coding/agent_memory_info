import { getCollection, type CollectionEntry } from 'astro:content';
import { concepts, topics } from './curriculum';
import { withBase } from './content';

export const learn = (slug = '') => withBase('/learn/' + (slug ? slug + '/' : ''));
export const number = (i: number) => String(i + 1).padStart(2, '0');
export const topicFor = (id: string) => topics.find((t) => t.ids.includes(id))!;
export type Study = CollectionEntry<'study'>;

export async function publishedStudy() {
  const entries = await getCollection('study', (e) => e.data.status === 'published');
  for (const entry of entries) {
    const [kind, id] = entry.id.split('/');
    if (
      !entry.body?.trim() ||
      entry.data.concepts.some((k) => !Object.hasOwn(concepts, k)) ||
      (kind === 'concepts' && !Object.hasOwn(concepts, id)) ||
      (kind === 'topics' && !topics.some((t) => t.id === id)) ||
      (kind === 'guides' && !entry.data.scope)
    ) {
      throw new Error('请检查学习资料的正文、概念编号和阅读范围：' + entry.id);
    }
    if (/<\/?[a-z][^>]*>|\]\(\s*(?!https:\/\/)/i.test(entry.body)) {
      throw new Error('学习正文仅支持不含 HTML 的 Markdown 和 HTTPS 链接：' + entry.id);
    }
  }
  return entries;
}

// 读前练习由课程提供。全文精读与导读仅在 Trae 交付相应文章后才会标记。
export interface Worksheet {
  name: string;
  paper?: string;
  source?: string;
  concepts: string[];
  prompt: string;
  inspect: string;
  task: string;
  answer: string;
}
export const worksheets: Record<string, Worksheet> = {
  'generative-agents': {
    name: 'Generative Agents',
    paper: '2023/04/generative-agents',
    concepts: ['episodic', 'reflection', 'retrieval'],
    prompt: '一次偶遇，怎样影响几天后的计划？',
    inspect:
      '在原文中分别找出一次观察、一条反思和一个后续行动。标记它们的产生时间，画出行动到底依赖了哪些信息。',
    task: '周一，小唐听到小林想办读书会。周二，小林说还没定日期。周五，小唐发出了邀请。哪一步需要再确认？',
    answer:
      '「想办」只支持意向，未确定的日期不能由反思补全。发出邀请前需确认具体时间、对象和授权。回到文中检查作者如何评估行动是否合理。',
  },
  hipporag: {
    name: 'HippoRAG',
    paper: '2024/05/hipporag',
    concepts: ['graph', 'retrieval', 'recall'],
    prompt: '两个文档都不含完整答案，怎样找齐证据？',
    inspect: '选一个多跳问题。标出问题中的实体、中间实体和答案实体，再对照方法图找出文本与图之间的转换步骤。',
    task: '甲文说「林岚参加了青禾计划」，乙文说「青禾计划由西桥书店发起」。如果只检索人名，会漏掉哪一跳？',
    answer:
      '人名可能只能找到甲文。还需从青禾计划连接到发起方，并保留两份证据。对照原文检查作者如何减少无关邻居的干扰。',
  },
  zep: {
    name: 'Zep',
    paper: '2025/01/zep-temporal-kg',
    concepts: ['temporal', 'graph', 'freshness'],
    prompt: '事实发生的时间和系统得知的时间，如何分开？',
    inspect:
      '在方法部分寻找时间字段，逐个写下谁设置它、何时更新、旧关系何时失效。用一个迟到事件检查这套表示。',
    task: '用户五月才告诉系统自己三月搬家。分别画出四月的实际住址与四月系统能查到的住址。',
    answer: '回看实际居住情况时新地址从三月生效。还原当时的可见证据时，五月才补录的信息不能提前出现。',
  },
  'a-mem': {
    name: 'A-MEM',
    paper: '2025/02/a-mem',
    concepts: ['extraction', 'graph', 'consolidation'],
    prompt: '写下一张新笔记时，旧笔记也需要改变吗？',
    inspect:
      '顺着一条新记忆的写入过程，分别记录新建、关联、修改旧内容的步骤。找出哪些信息来自原始观察，哪些来自推断。',
    task: '旧笔记是「小赵每周二跑步」，新笔记是「这周二因雨取消」。什么该更新，什么该保留？',
    answer:
      '新增一次例外事件并连回原计划即可。没有证据表明长期习惯改变。再检查论文的更新机制能否保留这种范围差异。',
  },
  memos: {
    name: 'MemOS',
    paper: '2025/07/memos',
    concepts: ['hierarchy', 'shared', 'parametric'],
    prompt: '统一管理不同记忆时，哪些操作必须分开？',
    inspect: '为原文中每类记忆列出创建、读取、迁移、失效操作。特别关注同一条信息在多处出现时谁负责更新。',
    task: '把用户称呼同时写入对话缓存和长期画像。用户修改称呼后，设计一个能发现旧值残留的测试。',
    answer:
      '分别在原会话、新会话和一次缓存恢复后询问称呼，检查每条回答依赖的状态。仅验证数据库字段无法发现旧缓存。',
  },
  memgpt: {
    name: 'MemGPT',
    source: 'https://arxiv.org/abs/2310.08560',
    concepts: ['context', 'hierarchy', 'external'],
    prompt: '窗口快满时，应该移走什么？',
    inspect:
      '对照论文中的存储层次，跟踪一次上下文溢出。记录触发条件、移出的内容、保留的索引和重新读取的动作。',
    task: '只能保留两条信息，有当前任务目标、历史票据全文和票据编号。如何保证还能核对金额？',
    answer: '留下目标和票据编号，把全文移到可按编号读取的存储。另测一次编号丢失或无权读回时的失败行为。',
  },
  memorybank: {
    name: 'MemoryBank',
    concepts: ['forgetting', 'profile', 'importance'],
    prompt: '很久没有提起的偏好，还要不要保留？',
    inspect: '找到控制保留程度的变量，比较时间流逝和重复访问各自的影响。注意作者如何定义一次有效访问。',
    task: '一个低频但用户明确指定的约束，和一句每天重复的寒暄，应该优先保留哪一个？',
    answer: '约束更影响后续任务。把频率和任务后果分别记下来，再用原文公式或规则检查模型会不会给出相反排序。',
  },
  reflexion: {
    name: 'Reflexion',
    concepts: ['reflection', 'procedural', 'provenance'],
    prompt: '怎样把失败经历写成下一次可用的建议？',
    inspect: '拆开任务反馈、反思文本和下一次行动。标出反馈从哪里来，再找出对照实验中哪些输入保持不变。',
    task: '第一次订票失败，因为票已售罄。比较「下次认真一点」与「付款前重新查询余票」两条记录。',
    answer: '第二条有触发时机和可执行动作。用票源相同的重复测试，才能区分建议发挥作用和下一轮恰好有票。',
  },
  locomo: {
    name: 'LoCoMo',
    concepts: ['episodic', 'temporal', 'recall'],
    prompt: '如何让一道题必须跨多轮对话才能回答？',
    inspect: '选一个原文中的测试样例，画出问题到证据轮次的连线。拿走其中一轮，判断问题是否仍有唯一答案。',
    task: '第一轮说明甲车周二到，第二轮说明乙车比甲车晚两天。问乙车周几到，哪些对话要作为证据？',
    answer: '需要两轮共同支持周四。若测试集在别处直接写出了周四，这道题就不能单独证明跨轮推理能力。',
  },
  longmemeval: {
    name: 'LongMemEval',
    concepts: ['consistency', 'freshness', 'precision'],
    prompt: '如何区分忘记了、答错了和应该拒答？',
    inspect: '找出原文中的问题分类和评分准则。为每一类问题各列一个正确答案、一个常见错误和一组必要证据。',
    task: '已知小田由南京搬到杭州，未提过工作单位。分别问现在住址、旧住址和单位，如何评分？',
    answer: '前两题分别核对杭州和南京。第三题应说明证据不足。把拒答能力与有答案问题的准确率分开统计。',
  },
};

function guideKey(g: Study) {
  return (
    Object.keys(worksheets).find((k) => worksheets[k].paper && worksheets[k].paper === g.data.paper) ??
    g.id.slice('guides/'.length)
  );
}
export async function readingList() {
  const articles = (await publishedStudy()).filter((e) => e.id.startsWith('guides/'));
  const byKey = new Map(articles.map((g) => [guideKey(g), g]));
  if (byKey.size !== articles.length) throw new Error('同一论文有重复学习稿，请先合并');
  return Array.from(new Set([...Object.keys(worksheets), ...byKey.keys()])).map((id) => {
    const article = byKey.get(id);
    const sheet = worksheets[id] as Worksheet | undefined;
    return {
      id,
      sheet,
      article,
      title: article?.data.title ?? sheet!.name,
      label: article ? (article.data.scope === 'full' ? '全文精读' : '摘要导读') : '读前练习',
      ids: Array.from(new Set([...(article?.data.concepts ?? []), ...(sheet?.concepts ?? [])])),
    };
  });
}
