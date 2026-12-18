# 资料来源

| Source ID | Name | Type | Location | Version | Status |
| --- | --- | --- | --- | --- | --- |
| SRC-001 | 需求分析冻结基线 | verified-package | inputs/requirement-analysis/ra---51fe15cfddd449ec | 0.4.0 | verified / immutable |
| SRC-002 | current-prototype-evidence.md | upstream-evidence-index | inputs/current-prototype-evidence.md | frozen | integrity-checked / evidence-only |
| SRC-003 | demo-plan.md | upstream-evidence-index | inputs/demo-plan.md | frozen | integrity-checked / evidence-only |
| SRC-004 | glossary.md | upstream-evidence-index | inputs/glossary.md | frozen | integrity-checked / evidence-only |
| SRC-005 | 任务客户名单追加.json | upstream-evidence-index | inputs/interface-documents/任务客户名单追加.json | frozen | integrity-checked / evidence-only |
| SRC-006 | 任务状态变更回调.html | upstream-evidence-index | inputs/interface-documents/任务状态变更回调.html | frozen | integrity-checked / evidence-only |
| SRC-007 | 外呼任务列表查询.json | upstream-evidence-index | inputs/interface-documents/外呼任务列表查询.json | frozen | integrity-checked / evidence-only |
| SRC-008 | 明细滚动查询.json | upstream-evidence-index | inputs/interface-documents/明细滚动查询.json | frozen | integrity-checked / evidence-only |
| SRC-009 | 结束外呼任务.json | upstream-evidence-index | inputs/interface-documents/结束外呼任务.json | frozen | integrity-checked / evidence-only |
| SRC-010 | 结果明细回调.html | upstream-evidence-index | inputs/interface-documents/结果明细回调.html | frozen | integrity-checked / evidence-only |
| SRC-011 | 通话状态枚举.json | upstream-evidence-index | inputs/interface-documents/通话状态枚举.json | frozen | integrity-checked / evidence-only |
| SRC-012 | source-index.json | upstream-evidence-index | inputs/source-index.json | frozen | integrity-checked / evidence-only |
| SRC-013 | user-stories.md | upstream-evidence-index | inputs/user-stories.md | frozen | integrity-checked / evidence-only |
| SRC-014 | jd-yanxi-task-and-result-excerpt.md | upstream-evidence-index | inputs/wiki-context/jd-yanxi-task-and-result-excerpt.md | frozen | integrity-checked / evidence-only |

## Upstream Wiki Provenance (metadata only)

| Upstream Source | wiki_ref | raw_ref | Version | Received At | Status | Coverage | Issues |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RA:SRC-035 | wiki/概念对齐/京东言犀任务与结果接口.md | SRC-036 至 SRC-042，逐条见本索引的原始存档路径 | 2026-12-10 | 2026-12-10T16:00:37+08:00 | partial | ["按机器人查询已建任务、追加名单、任务状态和通话回调、滚动查询和通话状态字典", "真实网关、验签、字段变体、游标终止及跨来源会话 ID 一致性待生产核对"] | ["ISSUE-024"] |

## Source Policy

- `SRC-001` 是本轮原型的权威业务事实源；其 manifest 和所有文件会在每个后续门禁重新校验。
- 其他 SRC-* 是上游证据索引，仅用于审计追溯；完整性通过不代表原始内容已被业务确认。
- 原型 Agent 不读取 LLM Wiki/query 正文，不访问 wiki_ref/raw_ref 目标；这些字段只保留来源、覆盖与风险元数据。
- 原型业务与字段事实只由冻结结构化结论物化；新增 Wiki 材料或缺口退回需求分析 Loop。
