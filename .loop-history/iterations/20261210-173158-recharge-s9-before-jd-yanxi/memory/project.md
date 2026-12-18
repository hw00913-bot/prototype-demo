# 项目记忆 — 当前迭代 充值业务评审调整-v0.2.0

## 项目定位

- 项目名称：智能外呼充值业务评审调整
- 当前迭代：充值业务评审调整-v0.2.0
- 需求版本：0.2.0
- 冻结基线：`ra-智能外呼充值业务评审调整-1f8d50570fd1f220` / `1f8d50570fd1f2206bae207b8ec904f417ef522fff5e48cb24fa1413d9011b01`
- 类型：无构建步骤的静态前端演示原型
- 入口：`index.html`

## 产品目标

在保持统一分钟池、原冻结结算和权限边界的前提下，迭代充值起止配置、精确归零、账号流水、当前租户概况及组合筛选，并形成可追溯的原型输入。

## 目标用户

- 超级管理员
- 租户用户
- 其他管理员

## 核心页面列表

- `PAGE-001` 租户管理列表与编辑：系统管理 / 租户管理；场景 ["SC-011", "SC-002", "SC-003", "SC-009", "SC-010", "SC-005"]；时序 ["SEQ-011", "SEQ-002", "SEQ-003", "SEQ-009", "SEQ-010", "SEQ-005"]；功能 ["FUNC-001", "FUNC-002", "FUNC-003", "FUNC-005"]
- `PAGE-002` 租户充值管理：独立入口；场景 ["SC-002", "SC-003", "SC-009", "SC-010", "SC-005"]；时序 ["SEQ-002", "SEQ-003", "SEQ-009", "SEQ-010", "SEQ-005"]；功能 ["FUNC-001", "FUNC-002", "FUNC-003"]
- `PAGE-003` 套餐开通与充值包表单：独立入口；场景 ["SC-002", "SC-003", "SC-010"]；时序 ["SEQ-002", "SEQ-003", "SEQ-010"]；功能 ["FUNC-001", "FUNC-003"]
- `PAGE-004` 手工调增/调减弹窗：独立入口；场景 ["SC-009"]；时序 ["SEQ-009"]；功能 ["FUNC-002", "FUNC-003"]
- `PAGE-005` 当前租户使用情况与按日明细：独立入口；场景 ["SC-008"]；时序 ["SEQ-008"]；功能 ["FUNC-004"]
- `PAGE-006` 每日任务通话分钟消耗明细：独立入口；场景 ["SC-008"]；时序 ["SEQ-008"]；功能 ["FUNC-004"]
- `PAGE-007` 首页当前租户套餐概况：首页；场景 ["SC-008"]；时序 ["SEQ-008"]；功能 ["FUNC-004"]

## 核心用户路径

- `FLOW-004` 定位租户并按起止时间开通服务：SC-011：按名称、业务标记、服务状态和组织类型定位租户 → 核验超管权限及未开通/已过期条件 → 商用走SC-002标准版；试用走SC-010试用套餐（互斥分支，不是先后购买） → 配置起止至时分、实际价格和分钟，校验并确认 → 提交成功生成内部流水；未来开始显示待生效并禁止新外呼 → SC-005：按真实操作账号核对本次实际区间与入账值
- `FLOW-005` 有效服务期内补分钟并核对流水：SC-011：筛选有效的商用租户 → SC-003：配置话费包数量、价格、实际分钟和开始记录 → 结束跟随租户到期，不延长服务、不新增分包管理 → 校验并确认后增加统一分钟池；失败不改账、重复不重复入账 → SC-005：核对内部流水、前后值与操作账号快照
- `FLOW-006` 手工调增调减与跨视图状态一致：SC-009：超管选择调增/调减与时长/可用分钟，输入调整量和原因 → 预览前后值；时长仅移动结束，不足一天使用“全部调减至0”，扣减完整区间至分钟 → 校验并保存；时长归零立即已过期，已有分钟和冻结结算保留 → SC-005：核对调整量、前后区间和真实操作账号 → SC-008与SC-011：用户查看或管理端重新查询时读取同一新状态
- `FLOW-007` 当前租户服务状态与消耗明细下钻：识别当前账号角色和登录租户，首页显示真实套餐与起止时间 → 仅租户用户从账户下拉进入使用情况；其他管理员仅首页只读 → 展示当前服务状态和统一可用分钟，禁止跨租户访问 → 查看按日分钟并进入某日任务明细 → 任务明细无大小模型字段，合计与当日消耗一致；空态和失败可恢复

## 主要数据对象

- 冻结基线未单列数据对象；按已冻结场景、字段与状态模型定位，不从功能名称反推对象。

## 交付方式

以本地静态 HTML 原型交付；业务流程图和时序交互图复用冻结基线中的自包含 HTML，并由原型交付导航统一打开。

## 上游假设与确认边界

保留上游假设的原文与状态；G3 接受风险不等于接口或业务假设已获验证。

- G1场景范围及G2三项规则已有明确用户确认（SRC-031）；G3尚未批准。
- 内部登录username、tenantId与账号ID需统一真实会话来源；示例数据仅演示，不伪造生产历史身份。
- 默认标准版5000元/365天/10000分钟，试用0元/30天/500分钟，话费包1000元/3500分钟乘包数；实际价格和分钟可改。
- 正好50%话术修改幅度的合同归属不在本轮自动判断范围，保留原说明。
- 生产接口不在静态原型范围，ISSUE-022作为接受风险保存。
- 浏览器本地文件策略阻止预览；静态图检查不替代正式浏览器核验，ISSUE-023必须在冻结前关闭。

## 范围

- In scope：["按起止时间开通与补充套餐：标准版和试用充值改为编辑开始/结束至时分，保留可编辑实际价格及分钟；新增待生效并统一准入状态。话费包开始仅记录、结束跟随租户，不延长服务、不新增分包管理。", "按原时长输入调整并支持精确归零：保留时长/可用分钟双对象、调增/调减双方向。普通时长按整数天输入并移动结束；提供全部调减至0，按完整服务跨度精确分钟扣减，立即已过期，保留分钟和已有冻结结算。", "按登录账号审计充值与调整流水：新流水显示写入时登录账号username快照并保留账号ID，记录实际区间、调整量和前后值；账号切换不改旧记录，缺失账号用可靠ID或明确缺失，不伪造历史身份。", "当前租户套餐概况与无模型分类消耗明细：首页和账户下拉使用情况展示真实套餐、分钟及统一起止状态；租户用户查看按日→任务消耗，去掉大小模型列，合计与隔离保持；其他管理员仅首页只读，超管无使用明细。", "租户多条件组合筛选：保留名称查询并增加商用/试用、服务状态、总部/门店组合过滤；全部不限制该维度，AND交集结果与总数一致，重置清空全部，重新查询重算服务状态。"]
- Out of scope：["原型实施和GitHub提交不是本轮分析动作。", "不恢复外部充值单读取/关联、支付渠道、生产历史兼容或迁移。", "不新增按模型或商用/试用分池，不新增单包生效/到期管理。", "不新增冻结与结算展示区；原冻结、释放与消耗只做回归。", "不改原租户标记维护、其他模块模型选择或已保留的菜单演示限制。", "生产接口端点、认证、回调、配额、超时与幂等存储需正式开发独立核验。"]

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
| 角色与职责 | {"description": "可创建租户、开通/充值和调增调减；可看内部流水。无当前租户使用明细。", "name": "超级管理员"} |
| 角色与职责 | {"description": "仅当前登录租户的首页概况、账户下拉使用情况及日/任务明细。", "name": "租户用户"} |
| 角色与职责 | {"description": "绑定租户的首页只读套餐状况，无创建、充值、调整或使用明细权限。", "name": "其他管理员"} |
| 系统与责任边界 | {"description": "现有静态原型内模拟会话、租户、权益、分钟、内部流水与用量；时序分层不代表生产服务部署。", "name": "外呼中台"} |
| 系统与责任边界 | {"description": "仅保留既有行为约束，不新接供应商、不改冻结结算计量。", "name": "原外呼与结算系统"} |
| 产品结构 | {"description": "套餐开通、话费补充、实际区间与状态、新外呼准入、内部账号流水。", "name": "充值与服务管理"} |
| 产品结构 | {"description": "时长/分钟双向调整，全部时长精确归零。", "name": "账户调整"} |
| 产品结构 | {"description": "首页概况、账户下拉使用情况、日/任务明细。", "name": "租户用量"} |
| 产品结构 | {"description": "名称与三维筛选、重置、即时状态及结果总数。", "name": "租户检索"} |
| 状态与转换 | {"calculation": "按Asia/Shanghai，开始包含、结束不包含；未有服务为未开通，零跨度优先已过期。", "name": "服务状态", "states": ["未开通", "待生效", "有效", "已过期"], "transitions": ["未开通/已过期 → 待生效：保存未来开始的非零服务区间。", "未开通/已过期 → 有效：start≤now<end。", "待生效 → 有效：达到开始时分。", "有效 → 已过期：达到结束时分。", "任何已配置区间 → 已过期：全部调减至0，优先于未来开始判断。", "普通时长调整后按新end重算状态；分钟调整不改变区间。"]} |
| 状态与转换 | {"name": "充值和调整尝试", "states": ["编辑", "校验不通过", "预览", "提交中", "成功", "取消", "写入失败", "版本冲突", "结果待核对"], "transitions": ["编辑 → 校验不通过：必填、数值、时间或范围不合法，保留输入。", "预览 → 提交中：用户确认；取消无写入。", "提交中 → 成功：版本一致且账户/流水同次保存，返回账号快照。", "提交中 → 版本冲突：刷新数据后必须重新确认。", "明确写入失败 → 保留输入并可按同次业务标识重试。", "结果未知 → 先核对同次流水，不盲目生成新标识。", "重复已成功 → 返回原成功结果，不重复改账。"]} |
| 状态与转换 | {"name": "用量查询", "states": ["加载中", "有数据", "空数据", "加载错误", "合计不一致", "无权限"], "transitions": ["加载成功 → 有数据或空数据；失败不得当作0余额或无记录。", "按日 → 所选日任务明细：保持当前租户并再次校验。", "任务合计≠日合计 → 合计不一致提示，不能静默改数。", "切换租户 → 清旧数据并重新鉴权加载。"]} |
| 状态与转换 | {"name": "租户筛选", "states": ["默认全部", "已筛选", "无匹配", "加载失败"], "transitions": ["输入名称及三维条件 → AND交集。", "无匹配 → 空态和总数0。", "重置 → 名称清空、三维全部。", "服务变化后重查 → 同一业务时钟重算服务状态。"]} |

## 完整冻结输入入口

路径相对于原型项目根目录。结构化事实约束实现，Markdown/HTML 用于对照确认与图集复用；本记忆摘要不替代这些入口。

| Entry | Role | Frozen Path |
| --- | --- | --- |
| business_rules | business_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/memory/business-rules.json |
| business_scenario_atlas | review_view | inputs/requirement-analysis/ra---1f8d50570fd1f220/outputs/business-scenario-atlas.html |
| feature_list | product_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/memory/feature-list.json |
| feature_list_view | review_view | inputs/requirement-analysis/ra---1f8d50570fd1f220/outputs/feature-list.md |
| interaction_sequence_atlas | review_view | inputs/requirement-analysis/ra---1f8d50570fd1f220/outputs/interaction-sequence-atlas.html |
| interface_index | external_dependency_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/interfaces/interface-index.json |
| interface_verification_matrix | review_view | inputs/requirement-analysis/ra---1f8d50570fd1f220/outputs/system-sequence-interface-verification-matrix.md |
| normalized_user_stories | business_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/memory/normalized-user-stories.json |
| open_items | risk_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/runtime/open-items.json |
| page_index | prototype_planning_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/planning/page-index.json |
| page_planning | review_view | inputs/requirement-analysis/ra---1f8d50570fd1f220/outputs/menu-and-page-planning-reference.md |
| page_structure_atlas | review_view | inputs/requirement-analysis/ra---1f8d50570fd1f220/outputs/page-structure-atlas.html |
| product_baseline | review_view | inputs/requirement-analysis/ra---1f8d50570fd1f220/outputs/product-structure-and-business-process-baseline.md |
| project_facts | business_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/memory/project-facts.json |
| scenario_index | business_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/scenario-index.json |
| sequence_index | interaction_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/sequence-index.json |
| traceability | trace_fact | inputs/requirement-analysis/ra---1f8d50570fd1f220/runtime/traceability.json |
| verification_report | verification_evidence | inputs/requirement-analysis/ra---1f8d50570fd1f220/runtime/verification-report.json |

## 场景与交互时序定位

S6/S7/S8 按相关 ID 读取下列冻结明细与图集，落实消息顺序、回调和异常分支；不是只发布图页。

| ID | Name | Scenario | Frozen Detail |
| --- | --- | --- | --- |
| SC-002 | 超级管理员按起止时间开通标准版服务 | SC-002 | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/SC-002.json |
| SC-003 | 在有效服务期内补充话费分钟 | SC-003 | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/SC-003.json |
| SC-005 | 按真实操作账号核对充值与调整流水 | SC-005 | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/SC-005.json |
| SC-008 | 查看当前租户服务期与无模型字段的按日及任务消耗 | SC-008 | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/SC-008.json |
| SC-009 | 按原时长输入方式调增调减服务期或可用分钟 | SC-009 | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/SC-009.json |
| SC-010 | 超级管理员按起止时间开通试用服务 | SC-010 | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/SC-010.json |
| SC-011 | 按业务标记、服务状态和组织类型定位租户 | SC-011 | inputs/requirement-analysis/ra---1f8d50570fd1f220/scenarios/SC-011.json |
| SEQ-002 | 超级管理员按起止时间开通标准版服务时序 | SC-002 | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/SEQ-002.json |
| SEQ-003 | 在有效服务期内补充话费分钟时序 | SC-003 | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/SEQ-003.json |
| SEQ-005 | 按真实操作账号核对充值与调整流水时序 | SC-005 | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/SEQ-005.json |
| SEQ-008 | 查看当前租户服务期与无模型字段的按日及任务消耗时序 | SC-008 | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/SEQ-008.json |
| SEQ-009 | 按原时长输入方式调增调减服务期或可用分钟时序 | SC-009 | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/SEQ-009.json |
| SEQ-010 | 超级管理员按起止时间开通试用服务时序 | SC-010 | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/SEQ-010.json |
| SEQ-011 | 按业务标记、服务状态和组织类型定位租户时序 | SC-011 | inputs/requirement-analysis/ra---1f8d50570fd1f220/sequences/SEQ-011.json |

## 记忆复核摘要

- 冻结事实：本轮以已验真 v0.2.0 基线的 5 个 FUNC、7 个 PAGE、21 个 ACTION、53 个 AC（本轮 37 项、沿用回归 16 项）及对应 FLOW/SC/SEQ 为唯一业务依据，不改变结构化业务事实。
- 历史过程说明：上文基础事实保留分析中间阶段的 G3/ISSUE-023 提示；最终已验真交接包已 G3 冻结，ISSUE-023 依据用户手工检查结清。本次 S2 已由用户“开始执行”批准，原型实施已获授权；不是重新打开上游分析。
- 原型呈现决策：在现有静态页面内增量修改，沿用桌面样式；完整保留原说明正文与正式标注，流程和时序发布冻结图集原件。S9 增量更新说明与人工标注提示词，不自动回写正式标注。
- 风险与边界：ISSUE-022 为已接受的静态模拟边界；生产接口、认证和幂等存储仍未验证。上游图集用户手工检查不替代本轮页面和交互的实际验证。租户菜单演示限制保留且不扩大写权限。不执行 GitHub 推送。
