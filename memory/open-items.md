# Open Items

> 同步自冻结需求分析基线 `ra-智能外呼充值业务评审调整-1f8d50570fd1f220`；原型 Loop 不改变上游风险处置状态。

| ID | Severity | Status | Summary | Related IDs | Resolution |
| --- | --- | --- | --- | --- | --- |
| ISSUE-015 | high | resolved | 开始/结束时间精度 | ["US-008"] | none |
| ISSUE-016 | high | resolved | 手工时间段编辑与归零表达 | ["US-009"] | none |
| ISSUE-017 | high | resolved | 未来开始与待生效 | ["US-008", "US-007", "US-010"] | none |
| ISSUE-018 | high | resolved | 话费包区间与统一分钟池 | ["US-008", "SC-003"] | none |
| ISSUE-019 | high | resolved | 时分级充值区间与按天手工调整的非整天归零边界 | ["US-008", "US-009", "SC-009"] | 保留原按正整数天输入的调增/调减，再增加“全部调减至0”。全部调减取当前完整服务跨度 end-start（精确到分钟）作为本次调减量，结束变为开始，状态立即已过期；不是清空分钟余额。 |
| ISSUE-020 | medium | resolved | 业务时区与起止端点的统一口径 | ["BR-025", "US-007", "US-008", "US-009", "US-010"] | 按北京时间（Asia/Shanghai），开始时间包含、结束时间不包含：开始即有效，结束即过期。未开始为待生效；归零无条件已过期，优先于未来开始判断。 |
| ISSUE-021 | medium | resolved | 未来开始与话费包开始记录不引入延迟分池 | ["BR-029", "SC-002", "SC-003", "SC-008", "SC-010"] | 充值提交成功即入统一分钟池；未来服务开始仅控制新外呼准入。话费包开始默认操作时间、可在租户服务区间内编辑，仅作配置记录；结束跟随租户，既不分包管理，也不按每包开始延迟释放分钟。 |
| ISSUE-022 | low | accepted_risk | 原型内部分层不等于生产接口已核验 | ["BR-037", "API-001", "API-002", "API-003"] | 本轮只做静态原型及业务演示；生产端点、认证、超时、回调、幂等存储和配额须在正式开发时独立核验，不从原型猜测。 |
| ISSUE-023 | medium | resolved | 正式冻结前补齐合规浏览器视觉核验 | ["FLOW-004", "FLOW-005", "FLOW-006", "FLOW-007", "SC-002", "SC-003", "SC-005", "SC-008", "SC-009", "SC-010", "SC-011", "SEQ-002", "SEQ-003", "SEQ-005", "SEQ-008", "SEQ-009", "SEQ-010", "SEQ-011", "PAGE-001", "PAGE-002", "PAGE-003", "PAGE-004", "PAGE-005", "PAGE-006", "PAGE-007"] | 用户针对三份图集的浏览器显示、缩放及目录跳转检查，明确反馈“以上检查项我已手工确认，没有异常”。按用户手工核验证据结清；不是代理自动浏览器验证通过，不包含G3批准。 |

## Prototype-only Questions

| ID | Status | Summary | Next action |
| --- | --- | --- | --- |
| PROTO-ANNO-001 | awaiting_manual_writeback | S8原型已通过，S9文档/52锚点提示词已通过；保留的旧正式标注来源、字段与目标仍属旧版，final未通过。当前资料和字段本身齐全，门禁的通用S3回流建议不代表可重造旧来源来兼容。 | 按D-020及annotation-generator，由PM使用memory/annotation-prompt.md独立生成并审核新版数据，明确要求回写后再验证正式标注与final；不得清空旧文件、关闭标注开关或继承旧ID骗过门禁。 |
