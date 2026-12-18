# 需求分析基线导入

- Baseline ID: `ra-智能外呼充值业务评审调整-1f8d50570fd1f220`
- Baseline fingerprint: `1f8d50570fd1f2206bae207b8ec904f417ef522fff5e48cb24fa1413d9011b01`
- Manifest SHA-256: `51fad4b83329d202ea0b853ec0c7d99262bd60df8ba96da3861b37ccc36d1e3c`
- Contract: `requirement-analysis-to-prototype@1.0`
- Project: 智能外呼充值业务评审调整
- Version: 0.2.0
- Frozen at: 2026-09-07T11:28:23+08:00
- Imported at: 2026-09-07T11:35:03+08:00
- Fact policy: 业务范围、功能清单、规则、接口结论和页面规划按冻结事实只读消费；展示决策可在原型 Loop 内补充。
- Wiki policy: LLM Wiki 只在需求分析 Loop 消费；原型不查询知识库、不读取 query/loop-context 正文。来源元数据只作追溯，原始证据只供脚本核验完整性。

## Upstream Gates

| Gate | Status | Approved By | Approved At | Note |
| --- | --- | --- | --- | --- |
| G1 | approved | 用户 | 2026-09-07T10:28:17+08:00 | 用户回复“确认”，批准outputs/g1-scope-review.md列出的7个场景与排除范围。保留手工时长输入、归零、统一分钟池；ISSUE-019非整天归零边界留待G2确认。 |
| G2 | approved | 用户 | 2026-09-07T10:59:09+08:00 | 本次用户回复确认，采用已展示的三项G2建议：普通按天调整并增加全部调减至0；北京时间开始包含结束不包含、归零已过期；分钟立即入统一池，话费包开始仅记录、结束跟随租户。无新增外部接口，生产对接风险保留。源SRC-031。回写确认结论后复核S3/S4，未扩大事实范围。浏览器视觉ISSUE-023未豁免，G3未批准。 |
| G3 | approved | 用户 | 2026-09-07T11:28:23+08:00 | 用户在G3最终冻结确认之后回复“进入”，批准冻结0.2.0需求基线并生成原型输入包；三份图集已由用户手工确认无异常，ISSUE-023已关闭。37条本期验收全部覆盖，无阻断项，保留ISSUE-022生产接口核验风险。授权证据outputs/verification-evidence.json；未授权生产部署、GitHub推送或直接修改原型。 |

## Accepted Risks

- `ISSUE-022` 原型内部分层不等于生产接口已核验；关联：BR-037, API-001, API-002, API-003
