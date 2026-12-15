---
title: getzep/graphiti — Build Real-Time Knowledge Graphs for AI Agents
type: repo
source: github
url: "https://github.com/getzep/graphiti"
date: 2026-12-09
tags: ["knowledge-graph", "agent-memory", "temporal-graph", "hybrid-retrieval"]
entities: ["Graphiti", "Zep", "GraphRAG"]
summary: Graphiti 是 Zep 开源的实时时序知识图谱框架，专为 AI Agent 构建长期记忆层。v1.0.0rc1 标志其进入首个正式大版本，具备生产可用性。它采用双时序模型动态维护实体关系，支持增量更新而无需重建全图，并结合语义、BM25 与图遍历的混合检索，是知识图谱式 Agent 记忆架构的代表性开源实现。
bullets: ["Graphiti 采用双时序模型管理知识，同时记录事实的有效时间与系统摄取时间，可自动处理冲突和过期信息。", "检索采用语义嵌入、BM25 关键词与图遍历三路混合的全文检索，兼顾召回精度与结果可解释性。", "支持增量式图谱更新，无需像 GraphRAG 那样对整个语料做批量重算，适合处理实时变化的数据流。", "v1.0.0rc1 是首个 1.0 候选版本，表明该框架已进入生产就绪阶段，并作为 Zep 商业 Agent 记忆服务的底层基础。"]
stars: 33553
lang: Python
version: v1.0.0rc1
status: published
---
