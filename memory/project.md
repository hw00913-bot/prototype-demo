# 项目记忆 — 当前迭代 京东言犀演示-v0.4.0

## 项目定位

- 项目名称：智能外呼中台京东言犀演示
- 当前迭代：京东言犀演示-v0.4.0
- 需求版本：0.4.0
- 冻结基线：`ra-智能外呼中台京东言犀演示-51fe15cfddd449ec` / `51fe15cfddd449ec4d5a71f1100f06b2f3600c6e6902024b418beab3a2ee2de6`
- 类型：无构建步骤的静态前端演示原型
- 入口：`index.html`

## 产品目标

通过本地演示验证京东已建任务关联、名单下发、状态与通话回调、查询补漏以及两轮营销结果分别留存。

## 目标用户

- 运营人员
- 京东侧运营人员

## 核心页面列表

- `PAGE-008` 业务场景的京东任务关联：系统管理 / 业务场景；场景 ["SC-012"]；时序 ["SEQ-012"]；功能 ["FUNC-006"]
- `PAGE-009` 外呼任务详情及名单：外呼场景 / 外呼列表；场景 ["SC-013", "SC-014", "SC-015", "SC-016"]；时序 ["SEQ-013", "SEQ-014", "SEQ-015", "SEQ-016"]；功能 ["FUNC-007", "FUNC-008", "FUNC-011", "FUNC-012"]
- `PAGE-010` 通话记录按场景回看：外呼结果 / 通话记录；场景 ["SC-016"]；时序 ["SEQ-016"]；功能 ["FUNC-012"]

## 核心用户路径

- `FLOW-008` 京东任务关联到两轮营销结果回看：京东模拟侧预置第一轮和第二轮的任务。运营在中台先关联第一轮任务 81001。 → 运营在 81001 的呼叫名单中导入演示客户，按当前任务核对同步回执。 → 京东模拟侧更新任务进度，送达首拨未接的结果。策略重拨接通仍归 81001。 → 运营发起同步结果，补查到未随回调到达的重拨通话。首拨在查询结果中再次出现时与已有记录归并。 → 运营另建场景并关联 81002，可提交同一位客户。第二轮的模拟事件归该轮关联。 → 运营分别查看 81001 的两次拨打和 81002 的一次拨打，查看第一轮名单中的最近结果。

## 主要数据对象

- 冻结基线未单列数据对象；按已冻结场景、字段与状态模型定位，不从功能名称反推对象。

## 交付方式

以本地静态 HTML 原型交付；业务流程图和时序交互图复用冻结基线中的自包含 HTML，并由原型交付导航统一打开。

## 上游假设与确认边界

保留上游假设的原文与状态；G3 接受风险不等于接口或业务假设已获验证。

- 演示任务 81001 和 81002 属于同一个虚构租户与机器人，使用不同业务场景和同一位虚构客户。
- 主样例先送达 81001 的首拨未接回调，同一任务的重拨接通由查询补入。81002 再单独拨打一次。
- 模拟会话标识在结果回调和查询之间保持一致。演示协议的具体取值与游标策略在 G2 确认。

## 范围

- In scope：["关联京东侧已建任务。新一轮另建场景并绑定不同的任务。", "收到名单后按任务分批模拟同步追加，反馈每批接收与失败原因。", "接收状态和结果模拟事件，归并同一次会话，保存策略重拨的独立通话。", "在任务详情执行同步结果，按模拟游标补入遗漏明细。", "在外呼列表和通话记录分别回看两轮名单及通话结果。"]
- Out of scope：["京东后台的任务创建、配置、策略编辑与启停操作归京东侧。", "真实网关、账号凭据、网络回调、生产认证与联调另行核验。", "未外呼专项回调、录音和转写、京东线索联动、报表与计费留待后续评估。"]

## 未确认 open items 引用

- 见 `memory/open-items.md`；上游已接受风险保持原决策，不在原型 Loop 内静默改写。

## 目录结构

- `inputs/requirement-analysis/` — 已校验、只读的需求分析冻结基线
- `memory/requirement-analysis-baseline.json` — 原型侧追溯目录
- `memory/feature-list.md` — 功能事实视图
- `flowcharts/` — 从冻结图集发布的本地 HTML 交付页
- `pages/`、`js/`、`mock/` — 原型页面、交互与模拟数据

## 工作原则

- 业务事实只从冻结基线读取；范围、功能、规则或接口结论变化时回到需求分析 Loop 生成新基线。
- 原型 Loop 只补充展示、交互、Mock 和演示编排决策，并通过上游 ID 保持追溯。
- 不消费 LLM Wiki/query 正文，不沿来源引用回查知识库；新材料与事实缺口交还需求分析 Loop。

## 基础确认事实与上游状态

以下内容由冻结 project_facts 原样物化；字段中的假设、缺口或风险状态不因导入而升级。

| 事实类别 | 冻结记录 |
| --- | --- |
| 角色与职责 | {"description": "使用中台关联任务、导入名单、同步结果及回看两轮通话。", "name": "运营人员"} |
| 角色与职责 | {"description": "创建和管理京东任务、话术、拨打策略及启停。演示通过预置任务与事件体现此角色的操作。", "name": "京东侧运营人员"} |
| 系统与责任边界 | {"description": "复用现有业务场景、外呼列表和通话记录入口，管理关联、导入记录和通话结果。", "name": "外呼中台"} |
| 系统与责任边界 | {"description": "提供预置租户、机器人及任务，按样例返回查询、名单回执和回调事件。所有接口数据在原型本地生成。", "name": "京东言犀（本地模拟）"} |
| 产品结构 | {"description": "按演示账号和机器人查询并关联京东任务。", "name": "业务场景"} |
| 产品结构 | {"description": "按任务展示名单导入、回执、状态和同步结果。", "name": "外呼列表"} |
| 产品结构 | {"description": "按场景与任务追溯首拨、重拨和另一轮营销的独立记录。", "name": "通话记录"} |
| 状态与转换 | {"id": "STATE-004", "name": "模拟京东任务状态", "states": ["队列中 waiting", "执行中 running", "已完成 finished", "已结束 stopped"], "transitions": ["主样例由京东模拟侧依次产生 waiting → running → finished。", "已结束任务追加失败使用独立 stopped 样例。任务状态来自京东模拟数据。", "已完成后的迟到通话仍可接收，已有任务关联仍可用于补查。"]} |
| 状态与转换 | {"id": "STATE-005", "name": "名单导入结果", "states": ["校验中", "提交中", "接收成功", "部分接收", "失败"], "transitions": ["合法名单进入分批追加，未通过校验的行直接记录原因。", "按同一批次的成功、重复和其他失败数量计算结果，部分接收时已接收行可进入待拨名单。"]} |
| 状态与转换 | {"id": "STATE-006", "name": "单次同步结果", "states": ["待同步", "同步中", "同步成功", "同步失败"], "transitions": ["点击同步结果后读取当前关联任务并依次归并有效页。", "读完后返回本次补入数，失败时保留已入账的会话并允许重新同步。"]} |

## 完整冻结输入入口

路径相对于原型项目根目录。结构化事实约束实现，Markdown/HTML 用于对照确认与图集复用；本记忆摘要不替代这些入口。

| Entry | Role | Frozen Path |
| --- | --- | --- |
| business_rules | business_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/memory/business-rules.json |
| feature_list | product_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/memory/feature-list.json |
| feature_list_view | review_view | inputs/requirement-analysis/ra---51fe15cfddd449ec/outputs/feature-list.md |
| interface_index | external_dependency_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/interfaces/interface-index.json |
| interface_verification_matrix | review_view | inputs/requirement-analysis/ra---51fe15cfddd449ec/outputs/system-sequence-interface-verification-matrix.md |
| normalized_user_stories | business_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/memory/normalized-user-stories.json |
| open_items | risk_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/runtime/open-items.json |
| page_index | prototype_planning_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/planning/page-index.json |
| page_planning | review_view | inputs/requirement-analysis/ra---51fe15cfddd449ec/outputs/menu-and-page-planning-reference.md |
| page_structure_atlas | review_view | inputs/requirement-analysis/ra---51fe15cfddd449ec/outputs/page-structure-atlas.html |
| product_baseline | review_view | inputs/requirement-analysis/ra---51fe15cfddd449ec/outputs/product-structure-and-business-process-baseline.md |
| project_facts | business_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/memory/project-facts.json |
| scenario_index | business_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/scenarios/scenario-index.json |
| sequence_index | interaction_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/sequences/sequence-index.json |
| traceability | trace_fact | inputs/requirement-analysis/ra---51fe15cfddd449ec/runtime/traceability.json |
| verification_report | verification_evidence | inputs/requirement-analysis/ra---51fe15cfddd449ec/runtime/verification-report.json |

## 场景与交互时序定位

S6/S7/S8 按相关 ID 读取下列冻结明细与图集，落实消息顺序、回调和异常分支；不是只发布图页。

| ID | Name | Scenario | Frozen Detail |
| --- | --- | --- | --- |
| SC-012 | 关联京东已建任务 | SC-012 | inputs/requirement-analysis/ra---51fe15cfddd449ec/scenarios/SC-012.json |
| SC-013 | 下发本轮客户名单 | SC-013 | inputs/requirement-analysis/ra---51fe15cfddd449ec/scenarios/SC-013.json |
| SC-014 | 接收任务进度和通话结果 | SC-014 | inputs/requirement-analysis/ra---51fe15cfddd449ec/scenarios/SC-014.json |
| SC-015 | 查询补齐漏收的通话结果 | SC-015 | inputs/requirement-analysis/ra---51fe15cfddd449ec/scenarios/SC-015.json |
| SC-016 | 按场景回看两轮营销结果 | SC-016 | inputs/requirement-analysis/ra---51fe15cfddd449ec/scenarios/SC-016.json |
| SEQ-012 | 查询并保存京东任务关联 | SC-012 | inputs/requirement-analysis/ra---51fe15cfddd449ec/sequences/SEQ-012.json |
| SEQ-013 | 同步下发名单和读取导入回执 | SC-013 | inputs/requirement-analysis/ra---51fe15cfddd449ec/sequences/SEQ-013.json |
| SEQ-014 | 接收任务状态和通话结果 | SC-014 | inputs/requirement-analysis/ra---51fe15cfddd449ec/sequences/SEQ-014.json |
| SEQ-015 | 从当前京东任务补查漏收的会话 | SC-015 | inputs/requirement-analysis/ra---51fe15cfddd449ec/sequences/SEQ-015.json |
| SEQ-016 | 分别查看两轮营销的通话结果 | SC-016 | inputs/requirement-analysis/ra---51fe15cfddd449ec/sequences/SEQ-016.json |
