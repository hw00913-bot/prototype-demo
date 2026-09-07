# 资料来源

| Source ID | Name | Type | Location | Version | Status |
| --- | --- | --- | --- | --- | --- |
| SRC-001 | 需求分析冻结基线 | verified-package | inputs/requirement-analysis/ra---1f8d50570fd1f220 | 0.2.0 | verified / immutable |
| SRC-002 | business-rules-06e8fdb.md | upstream-evidence-index | inputs/baseline/business-rules-06e8fdb.md | frozen | integrity-checked / evidence-only |
| SRC-003 | legacy-id-catalog.json | upstream-evidence-index | inputs/baseline/legacy-id-catalog.json | frozen | integrity-checked / evidence-only |
| SRC-004 | source-materials-06e8fdb.md | upstream-evidence-index | inputs/baseline/source-materials-06e8fdb.md | frozen | integrity-checked / evidence-only |
| SRC-005 | current-prototype-evidence.md | upstream-evidence-index | inputs/current-prototype-evidence.md | frozen | integrity-checked / evidence-only |
| SRC-006 | g2-confirmation.md | upstream-evidence-index | inputs/g2-confirmation.md | frozen | integrity-checked / evidence-only |
| SRC-007 | glossary.md | upstream-evidence-index | inputs/glossary.md | frozen | integrity-checked / evidence-only |
| SRC-008 | review-input.md | upstream-evidence-index | inputs/review-input.md | frozen | integrity-checked / evidence-only |
| SRC-009 | source-index.json | upstream-evidence-index | inputs/source-index.json | frozen | integrity-checked / evidence-only |
| SRC-010 | user-stories.md | upstream-evidence-index | inputs/user-stories.md | frozen | integrity-checked / evidence-only |
| SRC-011 | 原型底座完整说明与正式标注保护记录 | baseline-reference | .loop-history/pre-recharge-review-thKbqTFk/prototype-before-iteration.tar.gz | 06e8fdb | preservation-only / not annotation input |

## Source Policy

- `SRC-001` 是本轮原型的权威业务事实源；其 manifest 和所有文件会在每个后续门禁重新校验。
- 其他 SRC-* 是上游证据索引，仅用于审计追溯；完整性通过不代表原始内容已被业务确认。
- 原型 Agent 不读取 LLM Wiki/query 正文，不访问 wiki_ref/raw_ref 目标；这些字段只保留来源、覆盖与风险元数据。
- 原型业务与字段事实只由冻结结构化结论物化；新增 Wiki 材料或缺口退回需求分析 Loop。
- SRC-011仅说明S4/S5保留资源的来源；遵从用户保留原文与正式标注要求。旧标注不读取、不合并，不进入本轮提示词。当前规则只使用SRC-001。
