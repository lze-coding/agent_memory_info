---
title: getzep/graphiti — Build Real-Time Knowledge Graphs for AI Agents
type: repo
source: github
url: "https://github.com/getzep/graphiti"
date: 2026-12-16
tags: ["knowledge-graph", "agent-memory", "temporal-memory", "retrieval"]
entities: ["Graphiti", "Zep"]
summary: Zep 开源的 Graphiti 发布 1.0 稳定版，它是面向 Agent 的实时时间感知知识图谱记忆框架。相比静态 RAG 快照，它支持实体与关系的增量写入、时序冲突失效处理，并以语义检索、BM25 与图遍历的混合方式取回记忆，是知识图谱式 Agent 记忆架构的代表实现。
bullets: ["Graphiti 将对话与事件增量写入时间感知知识图谱，为实体和关系记录生效与失效时间（bi-temporal 模型），无需全量重建即可保持记忆最新。", "检索层采用混合策略，结合向量语义搜索、BM25 全文关键词与图遍历，兼顾结构化关系召回与语义相似度召回。", "v1.0.0 标志 API 进入稳定阶段，Graphiti 作为 Zep 记忆服务的开源底层，已成为知识图谱型 Agent 记忆的主流框架之一。"]
stars: 33621
lang: Python
version: v1.0.0
status: published
---
