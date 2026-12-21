# Trae 定时任务与首页简报

## 学习中心

定时更新时一并执行 [.trae/rules/learning.md](.trae/rules/learning.md)。首批任务和资料格式见 [docs/trae-learning.md](docs/trae-learning.md)。仅由 Trae 搜集、处理、核对资料。构建端只读取本地已发布文章，不请求模型或论文站点。不要把未完成的稿件当成全文精读。

## 研究简报

首页构建时读取 data/digests.json，数组第一项为最新一期。第 17 期是完整示例。

如果定时任务调用 scripts/pipeline.py，继续使用原命令。脚本按初筛得分取前 30 条供模型选材，根据返回的编号从原始记录填入链接。模型不可用时按得分展示最多三条原始摘要。没有新增时保留上一期。

如果 Trae 自行整理 Markdown 和 JSON，可将以下内容加入原任务的简报生成步骤。

> 只使用本轮已发布的材料。没有新增则不要新建期次。保留原有 issue、date、counts、lead、points 字段，增加 headline 和 picks。
>
> - headline 用 22 字以内的中文标题提出本期最值得关注的问题或发现。避免空泛的趋势判断。
> - lead 用 80 字以内说明它对开发者有什么影响。对比方案时说明适用条件或代价，不把论文报告的结果推广到其他任务。
> - picks 为按阅读优先级排列的数组，选 1 至 3 条互补材料。每项包含 label（项目简称或短标题）、text（55 字以内，解释机制、证据或适用场景）、url（逐字复制对应已发布 Markdown 的 url）。不用 Markdown 格式。不要编造数字或链接。
> - 新一期放在数组开头，期号为已有最大期号加一，保留最近 30 期。保留历史各期的全部字段。仅更新内容文件和简报数据，不要重写页面模板。
> - 上传前运行 npm run build，检查精选链接均能打开对应详情。沿用已有上传流程。

旧数据只有 lead 和 points 或 summary 时仍能阅读。若精选链接无法匹配已发布条目，页面只显示文字。

## 优化点（人工维护）

`src/content/optimizations/` 存放本地合入记忆开源仓库的优化记录，由人工维护，采集流水线不会改动它。`_template.md` 是模板，不会出现在站点上。

- 新增：复制 `_template.md` 为 `<仓库>-<主题>.md`，填写 `repo`、`branches`（源码分支列表）、`pr`、`environment`、`verification` 与正文，最后把 `status` 改成 `published`。
- `status: draft` 的条目只做 schema 校验，不会生成页面。
- 优化点会自动出现在 `/optimizations` 列表、对应仓库详情页、实体页与标签页；`/optimizations` 按仓库分组并列出各仓库涉及的源码分支。
