---
title: getzep/graphiti — Build Real-Time Knowledge Graphs for AI Agents
type: repo
source: github
url: "https://github.com/getzep/graphiti"
date: 2026-12-17
tags: ["agent-memory", "knowledge-graph", "temporal", "retrieval"]
entities: ["Graphiti", "Zep", "GraphRAG"]
summary: Graphiti 是 Zep 开源的 Agent 记忆层，v1.0.1 稳定版通过实时构建带时间属性的知识图谱来管理智能体长期记忆：交互数据以实体、事实、情景等节点与边增量写入，无需像 GraphRAG 那样周期性整图重算，并以语义+BM25+图遍历的混合检索支撑低延迟读写，为记忆架构研究提供了可复现的开源基线。
bullets: ["Graphiti 将智能体交互增量写入带时间戳的知识图谱（实体节点、实体关系边、情景边、社区边四类结构），相比 GraphRAG 的离线批量重建，支持实时更新且无需全图重算。", "检索层融合语义相似度、BM25 关键词匹配与图遍历三种方式，并支持时间过滤（如仅取某一时刻仍有效的事实），实现面向 Agent 的低延迟混合记忆检索。", "v1.0.1 是该项目进入 1.x 稳定期的版本，API 趋于固定，适合作为记忆后端基线纳入 Agent 长期记忆评测（如 LongMemEval 类基准）与对比实验。", "Graphiti 是商业记忆服务 Zep 的核心组件，与 Mem0、Letta 等记忆框架同属'用图结构做智能体长期记忆'的技术路线，可作为研究分类与对照对象。"]
stars: 33638
lang: Python
version: v1.0.1
status: published
---
