# 需求分析基线导入

- Baseline ID: `ra-智能外呼中台京东言犀演示-51fe15cfddd449ec`
- Baseline fingerprint: `51fe15cfddd449ec4d5a71f1100f06b2f3600c6e6902024b418beab3a2ee2de6`
- Manifest SHA-256: `6cd08ad563d9014183703d552b29941e21caf920bf7989f72c36c9bfec0dd8f8`
- Contract: `requirement-analysis-to-prototype@1.0`
- Project: 智能外呼中台京东言犀演示
- Version: 0.4.0
- Frozen at: 2026-12-10T17:21:14+08:00
- Imported at: 2026-12-10T17:33:17+08:00
- Approval provenance: 无版本来源；用户已明确接受未认证来源，包内审批人身份不可由自带摘要证明。
- Fact policy: 业务范围、功能清单、规则、接口结论和页面规划按冻结事实只读消费；展示决策可在原型 Loop 内补充。
- Wiki policy: LLM Wiki 只在需求分析 Loop 消费；原型不查询知识库、不读取 query/loop-context 正文。来源元数据只作追溯，原始证据只供脚本核验完整性。

## Upstream Gates

| Gate | Status | Approved By | Approved At | Note |
| --- | --- | --- | --- | --- |
| G1 | approved | 用户 | 2026-12-10T16:48:09+08:00 | 用户在查看 0.4.0 范围评审稿后回复「确认」。确认 SC-012 至 SC-016 的五个 P0 场景、SC-017 外部任务管理边界和任务详情「同步结果」入口。两轮各用独立京东任务，策略重拨归原任务，数据交换均为本地模拟。 |
| G2 | approved | 用户 | 2026-12-10T17:00:23+08:00 | 用户回复「确认 g2」。采用 G2 评审稿的本地模拟协议：任务列表按正式表形态、同步分批追加及重复行计数、本地回调租户来源与同会话归并、成功空页结束和失败后保留已入账记录。ISSUE-024 归后续真实接入，本轮接受采用模拟替代方案。 |
| G3 | approved | 用户 | 2026-12-10T17:21:13+08:00 | 用户在京东言犀 0.4.0 冻结评审稿后回复「确认 g3」。批准 S8 已核对的当前事实快照，覆盖五个演示场景、七项功能及十七条验收。按 G2 确认的本地模拟契约冻结并生成原型输入包，ISSUE-024 留作后续真实接入核验。 |

## Accepted Risks

- `ISSUE-024` 京东真实接口契约待联调；关联：SRC-035, SRC-036, SRC-037, SRC-038, SRC-039, SRC-040, API-004, API-005, API-006, API-007, API-008
