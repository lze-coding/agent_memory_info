---
title: mem0ai/mem0 — The Memory Layer for AI Agents - Drop-in memory infrastructu
type: repo
source: github
url: "https://github.com/mem0ai/mem0"
date: 2026-09-25
tags: ["agent-memory", "memory-layer", "long-term-memory", "graph-memory"]
entities: ["Mem0", "LOCOMO"]
summary: Mem0 是面向 AI Agent 的开源记忆层，定位为即插即用的记忆基础设施。它自动从对话中抽取事实并持久化，提供增删改查式记忆 API，结合向量与图结构检索实现跨会话长期记忆，是 Agent 记忆管理研究中最常用的基线系统之一，其配套论文在 LOCOMO 基准上验证了记忆策略的有效性。
bullets: ["Mem0 将 Agent 记忆抽象为 add/search/update/delete 等简洁 API，利用 LLM 从用户-Agent 对话中自动抽取事实并持久化到向量库，实现跨会话长期记忆。", "项目支持 Graph Memory，以实体-关系图补充纯向量检索，可处理需要多跳推理的关系型记忆问题。", "作为 drop-in 基础设施，Mem0 可对接主流 LLM 与 Agent 框架，其团队发布的评测显示在 LOCOMO 长对话基准上相对 OpenAI 内置记忆有更高准确率、更低延迟与 token 开销。", "该项目社区活跃（GitHub 高星），常被研究与工程实践直接用作 Agent 记忆模块或对比基线。"]
stars: 70507
lang: Python
version: v2.2.1
status: published
---
