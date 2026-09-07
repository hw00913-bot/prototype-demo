# 项目结构摘要

2026-09-07 S5：读取真实静态项目；无构建框架，不迁移目录。

S4/S5底座标注来源补记：旧正式标注为提交06e8fdb随附的人工版本，来源SRC-011仅用于备份审计。按用户后续确认“旧红点暂一并删除”（D-022），正式数据现已清空，旧数据可从提交74d7bec恢复；不读取旧内容作为本轮输入，新规则红点仍需人工独立审核回写。

## 可编辑业务文件清单

| 路径 | 类型 | 责任 | 可编辑原因 |
|---|---|---|---|
| index.html | entry | SPA 入口、脚本顺序、账户菜单 | 新共享逻辑如需引入仅增量加载 |
| js/pages/sys-tenant.js | page | 租户列表、充值抽屉、表单、调整、流水、分钟准入 | PAGE-001/002/003/004 |
| js/pages/home.js | page | 当前账号的套餐概况 | PAGE-007 |
| js/pages/usage.js | page | 当前租户日用量与任务下钻 | PAGE-005/006 |
| js/app.js | shared | 演示账号切换及账户下拉 | 账号快照、角色入口回归 |
| js/nav.js | shared | SPA 路由和遮罩清理 | 现有路由保持；必要的上下文处理 |
| mock/data.js | mock | 租户、身份、统一分钟池、用量及模拟时钟 | 本轮模拟数据；其他模块不变 |
| assets/css/app.css | style | 现有业务样式 | 时分输入、筛选栏、明细列对齐 |
| assets/css/global.css | style | 共享样式 | 仅必要兼容，不重设风格 |
| flowcharts/business-process.html | delivery | 业务流程/泳道图 | 发布冻结 HTML，不重画 |
| flowcharts/sequence-interaction.html | delivery | 时序图 | 发布冻结 HTML，不重画 |
| js/delivery-nav.js | delivery | 同宿主交付导航 | 保持导航和完整说明入口 |
| docs/功能说明文档.md、docs/功能说明文档.html、docs/计算逻辑.html、docs/interaction.html | optional-document | 现行规则、计算和版本说明 | 用户最新要求覆盖保留历史正文约束；移除被替代规则，其他有效模块保持，不删除整个文档 |
| tools/render_doc_html.py | document-renderer | 全量说明MD到HTML的既有渲染器 | S9截图核验补窄屏样式；仅文档展示，不改业务或解析规则 |

## 页面与入口

- index.html 加载 mock、公共逻辑、各 js/pages 页面后由 js/nav.js 路由；home 为首页，sys-tenant 为列表，usage 为账户下拉页面。
- PAGE-001/002/003/004 由 sys-tenant 页及抽屉/弹窗承载，PAGE-005/006 为 usage 页内列表与二级详情。
- config/nav.json 记录 usage 仅 tenant_user、current 范围；实际路由在 js/nav.js，账户操作在 js/app.js。

## 公共组件与复用边界

- mock/data.js 已有 MockRechargeIteration 和 simulatedNow；三页各自读取缓存状态/截断日期，需统一状态算法。
- sys-tenant.js 含未展示旧计费逻辑；只迭代当前入口，不清理无关旧代码。
- js/components/ 当前不存在。若新增共享时间/账户服务，S6 必须说明跨页面复用原因及加载次序，不引入框架。
- js/common.js 无关通用交互保持不变。现有冻结与结算保留，仅准入读取统一服务状态。

## 数据与配置来源

- mock/data.js：MockTenantRows、MockRechargeIteration、演示身份、套餐/余额/日及任务记录；业务模拟源。
- config/project.json、config/workflow.json 为运行配置；阶段状态只由 tools/loop_run.py 更新。
- config/requirement-analysis.json 绑定已验真 inputs/requirement-analysis/ra---1f8d50570fd1f220。

## 可选交付与流程图位置

- 本轮说明与人工标注提示词均已明确请求。业务源码仅维护语义锚点；annotations/annotations.js 按用户确认清空，暂不展示红点，不读取旧内容作事实、不自动生成新版标注。
- 标注运行时 annotations/annotation-runtime.js、annotations/annotation.css 保留；说明原件和 docs/interaction.html 增量更新。
- 流程与时序在 flowcharts/；使用冻结图集发布工具保持几何。
- related-systems/index.html 保留页面壳与既有边界，不增加真实外部接口。

## 不纳入实现/交付的目录

- tools/prototype-loop-orchestrator/ 和控制脚本：非业务范围。
- inputs/requirement-analysis/、requirement-analysis/：冻结只读证据。
- .loop-history/、.git/：恢复与版本记录。
- 其他 js/pages 模块、旧外部订单数据和其他模型选择：无关业务不变。
