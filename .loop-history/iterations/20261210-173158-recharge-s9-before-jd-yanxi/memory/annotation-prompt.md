# 本轮人工标注提示词 · 充值业务评审调整 v0.2.0

本轮S7单步及S8全局验证通过；本文件为S9人工标注准备，不是已回写标注，也不代替最终门禁。

## 手动标注提示词

## 标注输入资料

本轮已核验的memory/project.md、feature-list.md、field-map.md、source-materials.md、acceptance-map.md、execution-steps.md、change-log.md、verification-log.md及下列源码锚点；启动规划只读溯源，不读取旧正式标注。

### 授权与输入边界

请基于以下本轮资料独立生成可供PM审核的标注内容。旧红点已按用户明确要求删除（D-022），annotations/annotations.js当前为空，仅表示尚未回写新版。先输出供人工审核的新内容，用户明确要求回写后再写入并复验，不自动生成正式标注。浏览器缓存、旧JSON、旧提示词及旧标注ID都不是本轮事实输入，不读取、不续写、不补全历史标注。SRC-011仅记录备份来源，不用于生成内容；按本轮源字段独立说明，不推断替换历史数据。

权威事实仅SRC-001，冻结基线ra-智能外呼充值业务评审调整-1f8d50570fd1f220，fingerprint 1f8d50570fd1f2206bae207b8ec904f417ef522fff5e48cb24fa1413d9011b01。其余SRC仅证据索引，不沿引用读取LLM Wiki、接口原材料或底座旧标注。来源不充分时列缺口，不生成“待确认”占位项。

PAGE-001 → sys-tenant 租户列表；PAGE-002 → sys-tenant 充值抽屉与流水；PAGE-003 → sys-tenant 充值表单；PAGE-004 → sys-tenant 手工调整；PAGE-005 → usage 日列表；PAGE-006 → usage 任务明细；PAGE-007 → home；index仅账户下拉入口。

只为本轮验收涉及的业务控件、弹窗、字段、筛选、表格、状态和完整业务区块生成；不为装饰文本、docs/、flowcharts/、related-systems/或tools/生成。功能名称优先采用memory/feature-list.md冻结定义，具体sections.functionName必须逐字等于下面源码label。所有target仅可逐字选择清单selector，fieldRefs必须逐字对应其声明字段，不猜测、缩写、创造锚点。清单已覆盖52个当前源码对象；运行时条件隐藏不等于取消覆盖。需要新对象先回S7补锚点并复验，不在标注步骤改业务。

## 标注生成要求

### 输出结构与编号

为全文件独立顺序编号id字符串"1"到"N"，跨页面连续且唯一；不使用旧ID，不在各页重新从1开始。每项至少包含id、page、target、sourceRefs、fieldRefs及sections；sourceRefs使用["SRC-001"]。关联验收保留AC-*、FUNC-*、PAGE-*、ACTION-*，R-*仅内部映射，不作为唯一来源。先提交审核稿，不自动写正式文件。

每条标注都必须按以下十维说明，不能为填满而编造；不适用时说明原因：

1. functionName 功能名称：与清单label逐字相同。
2. functionDesc 功能说明：页面目的、控件场景和使用价值。
3. permissionScope 权限范围：明确角色与当前租户边界；正式权限引用全量说明五.7，明确菜单演示限制。
4. dataSource 数据来源：SRC-001冻结事实及本地中台Mock/登录会话；不把原型分层写成生产接口已核验，不编造外部系统名称。
5. valueLogic 取值逻辑：输入→校验→运算→保存/展示的完整流向；未涉及运算需说明直接读取。
6. fieldDesc 字段说明：每字段单独一行，固定“FLD-* 字段名｜定义：...｜逻辑：...｜格式：...｜异常：...”；禁止只列变量名或多字段挤在一行。无字段项明确无字段级解释的原因。
7. interactionDesc 交互说明：触发、预览、提交、异步反馈、跳转/返回、取消与切换上下文。
8. judgeRule 判断规则：业务前提、白名单、四种状态、版本及幂等分支。
9. exceptionRule 异常规则：加载、空、校验失败、拒绝、版本冲突、写入失败、结果未知先核对及可重试。
10. otherDesc 其他说明：已接受风险、演示业务时钟、内存重置、不接生产接口，正式红点未自动回写。

## 本轮关键规则（不可改写）

- 北京时间Asia/Shanghai，YYYY-MM-DD HH:mm；开始包含、结束不包含。无完整配置为未开通，残缺/非法明确异常；零跨度优先已过期，包括未来零区间；其他按待生效/有效/已过期判断。
- 充值配置两个端点，标准默认5000元、365天初始化、10000分钟，试用默认0元、30天初始化、500分钟，白名单互斥。有效或待生效不重复开通。价格非负两位小数、分钟/包数正整数。价格/跨度/分钟偏离默认必填原因，结束手改不覆盖，包数变化保留手改价格/分钟。
- 话费包1000元/3500分钟每包，仅有效商用；开始在租户服务区间内，仅记录；结束只读跟随租户。不分包、不延迟分钟、不延长服务。所有充值成功即入统一池。
- 手工调增减保留正整数天/分钟输入，不直接编辑日期。普通时长开始不变、结束±天数；全部归零取end-start完整精确分钟，不能取剩余时长或四舍五入。未来归零也立即过期，已零拒绝再提交零量。原因必填，不影响未选对象或冻结。
- 新流水操作人是写入时username+账号ID快照，不是租户名/昵称/角色。切账号不改已有记录。旧记录仅可靠ID兜底，否则明确缺失，不虚构生产历史。内部流水，不依赖外部充值单。
- 权限与版本提交复核；失败不写账、保留输入；冲突刷新后重新确认；结果未知先核对原流水，禁止另换标识盲目重提，同标识幂等。
- 使用情况在账户下拉，仅tenant_user当前登录且可访问租户；超管和其他管理员无明细。其他管理员首页只读本租户套餐。租户管理菜单正式超管专属，原型未完整隐藏/路由隔离的已知差异保留，不能视为授权。
- 首页和使用情况显示真实服务端点、动态状态和可用分钟。渝发是试用套餐，已编辑区间及7800分钟不恢复开通默认值。
- 使用明细日→任务；五列任务ID/名称、已接通、未接通、消耗分钟，去模型列和小计，不影响其他模块选模型。合计等于日汇总，无任务但日非0也报异常、可重试。切账号清旧异步数据。
- 名称+商用试用+服务四态+总部门店按AND，全部不限；重置全部，查询/刷新取最新状态并保持条件；空结果0，失败不伪造0。
- 统一池A/F/C规则保留，未接通0，单通接通max(1,ceil(秒数/60))；到期禁止新外呼但已有冻结结算保留，不新增冻结结算说明区或历史兼容功能。
- 当前为固定演示时钟2026-09-07 10:20的静态内存原型，刷新恢复种子。ISSUE-022生产端点/认证/回调/超时/幂等持久化另行核验；ISSUE-023是用户上游图集手工核验，不是代理替用户批准。

## 可用 data-anno 锚点清单

page: index | data-anno: usage-header-entry | selector: [data-anno="usage-header-entry"] | label: 当前租户使用情况入口 | kind: action | fieldRefs: FLD-033,FLD-073 | file: index.html
page: home | data-anno: home-tenant-overview | selector: [data-anno="home-tenant-overview"] | label: 当前租户套餐与统一分钟余额 | kind: region | fieldRefs: FLD-069,FLD-070,FLD-071,FLD-072,FLD-073,FLD-074,FLD-075,FLD-076 | file: js/pages/home.js
page: home | data-anno: home-current-range | selector: [data-anno="home-current-range"] | label: 当前服务区间 | kind: status | fieldRefs: FLD-074,FLD-076 | file: js/pages/home.js
page: sys-tenant | data-anno: tenantFilterCommercial | selector: [data-anno="tenantFilterCommercial"] | label: 商用试用筛选 | kind: filter | fieldRefs: FLD-058 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenantFilterService | selector: [data-anno="tenantFilterService"] | label: 服务状态筛选 | kind: filter | fieldRefs: FLD-059 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenantFilterType | selector: [data-anno="tenantFilterType"] | label: 租户类型筛选 | kind: filter | fieldRefs: FLD-060 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenant-filter-name | selector: [data-anno="tenant-filter-name"] | label: 租户名称查询 | kind: filter | fieldRefs: FLD-065 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenant-create-entry | selector: [data-anno="tenant-create-entry"] | label: 新建租户 | kind: action | fieldRefs: FLD-001,FLD-002,FLD-003 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenant-iteration-list | selector: [data-anno="tenant-iteration-list"] | label: 租户标记与统一分钟池列表 | kind: table | fieldRefs: FLD-001,FLD-002,FLD-003,FLD-006,FLD-007,FLD-008,FLD-021,FLD-022 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenant-commercial-flag-column | selector: [data-anno="tenant-commercial-flag-column"] | label: 商用或试用标记 | kind: field | fieldRefs: FLD-003 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenant-query-total | selector: [data-anno="tenant-query-total"] | label: 查询结果总数 | kind: status | fieldRefs: FLD-061 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-load-error | selector: [data-anno="recharge-load-error"] | label: 充值管理加载失败与重试 | kind: region | fieldRefs: FLD-010,FLD-004 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-account-overview | selector: [data-anno="recharge-account-overview"] | label: 租户服务与统一分钟池概览 | kind: region | fieldRefs: FLD-005,FLD-051,FLD-009,FLD-010,FLD-011,FLD-004,FLD-022 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-trial-entry | selector: [data-anno="recharge-trial-entry"] | label: 试用套餐开通入口 | kind: action | fieldRefs: FLD-005,FLD-010,FLD-014,FLD-016 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-standard-entry | selector: [data-anno="recharge-standard-entry"] | label: 标准版年包充值入口 | kind: action | fieldRefs: FLD-005,FLD-010,FLD-014,FLD-016 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-pack-entry | selector: [data-anno="recharge-pack-entry"] | label: 话费充值包入口 | kind: action | fieldRefs: FLD-005,FLD-010,FLD-014,FLD-019,FLD-016 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: adjustment-entry | selector: [data-anno="adjustment-entry"] | label: 手工调增调减入口 | kind: action | fieldRefs: FLD-035,FLD-036,FLD-037 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: internal-recharge-table | selector: [data-anno="internal-recharge-table"] | label: 内部充值流水 | kind: region | fieldRefs: FLD-024,FLD-066,FLD-067,FLD-031,FLD-054,FLD-068 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-operator-column | selector: [data-anno="recharge-operator-column"] | label: 流水操作账号 | kind: field | fieldRefs: FLD-031,FLD-054 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: manual-adjustment-table | selector: [data-anno="manual-adjustment-table"] | label: 手工调整流水 | kind: region | fieldRefs: FLD-024,FLD-035,FLD-036,FLD-037,FLD-038,FLD-056,FLD-057,FLD-066,FLD-067,FLD-031,FLD-054,FLD-068 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-management-drawer | selector: [data-anno="recharge-management-drawer"] | label: 租户充值管理 | kind: region | fieldRefs: FLD-012,FLD-013,FLD-005,FLD-010,FLD-004 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: billing-tenant-context | selector: [data-anno="billing-tenant-context"] | label: 充值租户上下文 | kind: region | fieldRefs: FLD-012,FLD-013,FLD-005 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-package-description | selector: [data-anno="recharge-package-description"] | label: 标准版服务和话术规则 | kind: region | fieldRefs: FLD-014,FLD-020 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-price-field | selector: [data-anno="recharge-price-field"] | label: 实际套餐价格 | kind: field | fieldRefs: FLD-050 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-quantity-field | selector: [data-anno="recharge-quantity-field"] | label: 充值包数量 | kind: field | fieldRefs: FLD-019 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-start-at | selector: [data-anno="recharge-start-at"] | label: 充值开始时间 | kind: field | fieldRefs: FLD-052 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-end-at | selector: [data-anno="recharge-end-at"] | label: 充值结束时间 | kind: field | fieldRefs: FLD-053 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-minutes-field | selector: [data-anno="recharge-minutes-field"] | label: 实际入账分钟 | kind: field | fieldRefs: FLD-016 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-reason-field | selector: [data-anno="recharge-reason-field"] | label: 充值偏离原因 | kind: field | fieldRefs: FLD-017 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: recharge-submit-action | selector: [data-anno="recharge-submit-action"] | label: 确认充值并生成内部流水 | kind: action | fieldRefs: FLD-052,FLD-053,FLD-016,FLD-017,FLD-024 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: adjustment-clear-duration | selector: [data-anno="adjustment-clear-duration"] | label: 全部调减至0 | kind: action | fieldRefs: FLD-056,FLD-057 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: adjustment-value-field | selector: [data-anno="adjustment-value-field"] | label: 手工调整值 | kind: field | fieldRefs: FLD-037 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: adjustment-after-range | selector: [data-anno="adjustment-after-range"] | label: 调整后服务区间 | kind: status | fieldRefs: FLD-026,FLD-027 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: adjustment-reason-field | selector: [data-anno="adjustment-reason-field"] | label: 手工调整原因 | kind: field | fieldRefs: FLD-038 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: adjustment-submit-action | selector: [data-anno="adjustment-submit-action"] | label: 确认手工调整 | kind: action | fieldRefs: FLD-035,FLD-036,FLD-037,FLD-038,FLD-029 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenant-edit-form | selector: [data-anno="tenant-edit-form"] | label: 租户信息表单 | kind: region | fieldRefs: FLD-001,FLD-002,FLD-003 | file: js/pages/sys-tenant.js
page: sys-tenant | data-anno: tenant-commercial-flag-field | selector: [data-anno="tenant-commercial-flag-field"] | label: 商用或试用标记选择 | kind: region | fieldRefs: FLD-003 | file: js/pages/sys-tenant.js
page: usage | data-anno: usage-access-denied | selector: [data-anno="usage-access-denied"] | label: 使用情况权限拦截 | kind: region | fieldRefs: FLD-033,FLD-073 | file: js/pages/usage.js
page: usage | data-anno: usage-current-tenant-overview | selector: [data-anno="usage-current-tenant-overview"] | label: 当前租户有效期与可用分钟 | kind: region | fieldRefs: FLD-030,FLD-032,FLD-033,FLD-034,FLD-039,FLD-043,FLD-044 | file: js/pages/usage.js
page: usage | data-anno: usage-service-status | selector: [data-anno="usage-service-status"] | label: 服务状态 | kind: status | fieldRefs: FLD-039 | file: js/pages/usage.js
page: usage | data-anno: usage-daily-empty | selector: [data-anno="usage-daily-empty"] | label: 按日使用明细空状态 | kind: region | fieldRefs: FLD-041,FLD-042 | file: js/pages/usage.js
page: usage | data-anno: usage-load-error | selector: [data-anno="usage-load-error"] | label: 使用情况加载失败与重试 | kind: region | fieldRefs: FLD-033,FLD-030,FLD-041 | file: js/pages/usage.js
page: usage | data-anno: usage-expired-state | selector: [data-anno="usage-expired-state"] | label: 服务已过期状态 | kind: region | fieldRefs: FLD-039,FLD-043 | file: js/pages/usage.js
page: usage | data-anno: usage-daily-list | selector: [data-anno="usage-daily-list"] | label: 按日消耗通话分钟 | kind: region | fieldRefs: FLD-041,FLD-042 | file: js/pages/usage.js
page: usage | data-anno: usage-detail-state-back | selector: [data-anno="usage-detail-state-back"] | label: 从任务状态返回按日明细 | kind: action | fieldRefs: FLD-055 | file: js/pages/usage.js
page: usage | data-anno: usage-task-state | selector: [data-anno="usage-task-state"] | label: 任务分钟明细状态 | kind: region | fieldRefs: FLD-048,FLD-055,FLD-045 | file: js/pages/usage.js
page: usage | data-anno: usage-task-detail | selector: [data-anno="usage-task-detail"] | label: 每日任务分钟消耗明细 | kind: region | fieldRefs: FLD-048,FLD-055,FLD-045,FLD-046,FLD-047,FLD-049,FLD-062,FLD-063 | file: js/pages/usage.js
page: usage | data-anno: usage-detail-back | selector: [data-anno="usage-detail-back"] | label: 返回按日使用明细 | kind: action | fieldRefs: FLD-055 | file: js/pages/usage.js
page: usage | data-anno: usage-task-mismatch | selector: [data-anno="usage-task-mismatch"] | label: 任务合计与日汇总不一致 | kind: region | fieldRefs: FLD-042,FLD-047,FLD-049 | file: js/pages/usage.js
page: usage | data-anno: usage-task-table | selector: [data-anno="usage-task-table"] | label: 任务分钟消耗列表 | kind: region | fieldRefs: FLD-045,FLD-046,FLD-047,FLD-062,FLD-063 | file: js/pages/usage.js
page: usage | data-anno: usage-task-minutes | selector: [data-anno="usage-task-minutes"] | label: 任务消耗分钟 | kind: field | fieldRefs: FLD-047 | file: js/pages/usage.js
page: usage | data-anno: usage-task-total | selector: [data-anno="usage-task-total"] | label: 任务分钟当日合计 | kind: status | fieldRefs: FLD-042,FLD-047,FLD-049 | file: js/pages/usage.js

## 本轮字段事实（76项）

以下来自当前memory/field-map.md；不得沿用旧编号含义。接口字段仅用于追溯，面向PM以字段显示名解释。

FLD-021 可用分钟｜定义：余额只展示租户统一池可用分钟；不含冻结。充值与分钟调增调减改变此值；单纯时长调整不改变。｜逻辑：按冻结来源的 unifiedMinutePool.availableMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：失败显示加载错误，不能显示伪0

FLD-003 商用/试用｜定义：保留标记及套餐白名单：试用只试用套餐；商用只标准版和话费包。标记不分池计费。｜逻辑：按冻结来源的 tenant.commercialFlag 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-058 商用/试用筛选｜定义：与名称、状态、租户类型按AND取交集；全部不限制。｜逻辑：按冻结来源的 filter.commercialFlag 取值；原型使用等价 Mock 值展示。｜格式：下拉｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-007 服务开始时间｜定义：当前服务实际开始；读取时显示时分，手工时长调整不改变此值。｜逻辑：按冻结来源的 entitlement.effectiveAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-006 服务状态｜定义：由区间和统一业务时间计算，零时长已过期优先；其余now<start待生效、start≤now<end有效、now≥end已过期。不同于租户启停。｜逻辑：按冻结来源的 entitlement.status 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：未配置服务区间显示未开通；异常时间显式报错，不误标有效

FLD-059 服务状态筛选｜定义：使用最新计算的四种服务状态，不是启停状态。｜逻辑：按冻结来源的 filter.serviceStatus 取值；原型使用等价 Mock 值展示。｜格式：下拉｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-008 服务结束时间｜定义：当前服务实际结束；普通调整按天平移，全部归零变为开始，话费包充值不能延长。｜逻辑：按冻结来源的 entitlement.expiresAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-001 租户ID｜定义：管理端取已选行；使用情况必须取服务侧当前登录租户，拒绝任意覆盖。｜逻辑：按冻结来源的 tenant.id 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失阻止操作与查询

FLD-002 租户名称｜定义：按租户ID查资料，不作为流水操作人。｜逻辑：按冻结来源的 tenant.name 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：未知租户提示，不据此猜账号

FLD-065 租户名称查询｜定义：保留原名称查询，与三项新条件取交集；重置时一起清空。｜逻辑：按冻结来源的 filter.name 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-064 租户类型｜定义：原租户组织类型，供总部/门店筛选，与商用/试用分开。｜逻辑：按冻结来源的 tenant.tenantType 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-060 租户类型筛选｜定义：组织层级为总部/门店，不是商用/试用；全部不限制。｜逻辑：按冻结来源的 filter.tenantType 取值；原型使用等价 Mock 值展示。｜格式：下拉｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-061 结果总数｜定义：总数等于同条件同权限范围下的匹配记录数；无匹配显示0。｜逻辑：按冻结来源的 query.total 取值；原型使用等价 Mock 值展示。｜格式：非负整数｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-024 内部流水号｜定义：新充值/调整成功生成中台内部编号，不依赖外部充值单。｜逻辑：按冻结来源的 record.internalNo 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-022 冻结分钟｜定义：只保留现有只读数据和存量规则，不新增冻结结算展示区；不能手工改此值。｜逻辑：按冻结来源的 unifiedMinutePool.frozenMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-004 可用分钟｜定义：余额只展示租户统一池可用分钟；不含冻结。充值与分钟调增调减改变此值；单纯时长调整不改变。｜逻辑：按冻结来源的 unifiedMinutePool.availableMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：失败显示加载错误，不能显示伪0

FLD-005 商用/试用｜定义：保留标记及套餐白名单：试用只试用套餐；商用只标准版和话费包。标记不分池计费。｜逻辑：按冻结来源的 tenant.commercialFlag 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-051 当前服务套餐｜定义：按真实权益显示，试用不能硬编码标准版；话费包补分钟不改变当前服务套餐。｜逻辑：按冻结来源的 entitlement.productType 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：未开通显示未开通套餐；缺类型显示服务套餐信息不完整

FLD-031 操作人｜定义：写入时取当前登录账号username快照，切换账号只影响新记录；不得取租户名、昵称或角色displayName。｜逻辑：按冻结来源的 record.operatorUsername 取值；原型使用等价 Mock 值展示。｜格式：账号名文本｜异常：无username则可靠账号ID，否则明确账号信息缺失，不伪造回填

FLD-068 操作时间、原因和状态｜定义：按已保存记录展示；缺数据明确反馈。写账成功与服务待生效是不同维度。｜逻辑：按冻结来源的 record.operatedAt/reason/status 取值；原型使用等价 Mock 值展示。｜格式：时间+文本+状态｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-054 操作账号ID｜定义：随username快照保存，账号名缺失时可用可靠ID兜底。｜逻辑：按冻结来源的 record.operatorAccountId 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：未知不得用租户ID冒充

FLD-009 服务开始时间｜定义：当前服务实际开始；读取时显示时分，手工时长调整不改变此值。｜逻辑：按冻结来源的 entitlement.effectiveAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-010 服务状态｜定义：由区间和统一业务时间计算，零时长已过期优先；其余now<start待生效、start≤now<end有效、now≥end已过期。不同于租户启停。｜逻辑：按冻结来源的 entitlement.status 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：未配置服务区间显示未开通；异常时间显式报错，不误标有效

FLD-011 服务结束时间｜定义：当前服务实际结束；普通调整按天平移，全部归零变为开始，话费包充值不能延长。｜逻辑：按冻结来源的 entitlement.expiresAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-067 流水前后值｜定义：分钟用分钟；时长保留精确跨度及起止，不按天向上取整。｜逻辑：按冻结来源的 record.before/after 取值；原型使用等价 Mock 值展示。｜格式：数值+明确单位｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-066 流水实际起止｜定义：充值列显示提交的实际区间；时长调整另显示前后区间和精确调整量。｜逻辑：按冻结来源的 record.actualStartAt/actualEndAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-012 租户ID｜定义：管理端取已选行；使用情况必须取服务侧当前登录租户，拒绝任意覆盖。｜逻辑：按冻结来源的 tenant.id 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失阻止操作与查询

FLD-013 租户名称｜定义：按租户ID查资料，不作为流水操作人。｜逻辑：按冻结来源的 tenant.name 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：未知租户提示，不据此猜账号

FLD-017 偏离默认值原因｜定义：价格、服务区间跨度或实际分钟偏离默认时必填；同跨度仅移动开始不额外要求时长偏离原因。｜逻辑：按冻结来源的 recharge.reason 取值；原型使用等价 Mock 值展示。｜格式：多行文本｜异常：偏离但未填阻止提交；默认值可记录使用默认值

FLD-014 充值类型｜定义：类型白名单按目标租户标记过滤；无效输入提交时再次校验。｜逻辑：按冻结来源的 recharge.productType 取值；原型使用等价 Mock 值展示。｜格式：单选｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-015 可用分钟｜定义：余额只展示租户统一池可用分钟；不含冻结。充值与分钟调增调减改变此值；单纯时长调整不改变。｜逻辑：按冻结来源的 unifiedMinutePool.availableMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：失败显示加载错误，不能显示伪0

FLD-050 套餐价格（本次总价）｜定义：标准版5000、试用0、话费包1000×数量，可编辑；数量变化保留已经手改的总价和分钟，不静默覆盖。｜逻辑：按冻结来源的 recharge.actualPrice 取值；原型使用等价 Mock 值展示。｜格式：¥#,##0.00｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-016 实际入账分钟｜定义：默认标准版10000、试用500、话费包3500×数量，可手改；成功即加入统一分钟池，未来开始不拆延迟池。｜逻辑：按冻结来源的 recharge.actualCreditMinutes 取值；原型使用等价 Mock 值展示。｜格式：正整数 分钟｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-052 本次开始时间｜定义：默认当前业务时分，可手工编辑和设为未来；话费包必须在租户服务区间内且只作配置记录。｜逻辑：按冻结来源的 recharge.actualStartAt 取值；原型使用等价 Mock 值展示。｜格式：日期+时分｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-053 本次结束时间｜定义：标准版/试用可编辑，默认开始+365/30天。未手改时可随开始重算默认跨度；手改后其他字段变化不覆盖，若结束≤开始直接提示错误。话费包结束只读跟随租户。｜逻辑：按冻结来源的 recharge.actualEndAt 取值；原型使用等价 Mock 值展示。｜格式：日期+时分｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-018 租户ID｜定义：管理端取已选行；使用情况必须取服务侧当前登录租户，拒绝任意覆盖。｜逻辑：按冻结来源的 tenant.id 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失阻止操作与查询

FLD-040 账户版本｜定义：打开/预览取得快照；提交若版本变化，刷新后重新确认，不能自动套用旧归零量。｜逻辑：按冻结来源的 account.version 取值；原型使用等价 Mock 值展示。｜格式：隐藏数据｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-019 购买数量｜定义：仅话费包显示，默认1，正整数；服务套餐固定1。｜逻辑：按冻结来源的 recharge.quantity 取值；原型使用等价 Mock 值展示。｜格式：整数 包｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-020 默认区间跨度｜定义：标准版365天、试用30天，只用于初始化结束时间或判断跨度偏离，不恢复实际天数输入；话费包结束跟随租户，不按剩余天数取整。｜逻辑：按冻结来源的 recharge.defaultDurationDays 取值；原型使用等价 Mock 值展示。｜格式：只读说明｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-023 冻结分钟｜定义：只保留现有只读数据和存量规则，不新增冻结结算展示区；不能手工改此值。｜逻辑：按冻结来源的 unifiedMinutePool.frozenMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-025 可用分钟｜定义：余额只展示租户统一池可用分钟；不含冻结。充值与分钟调增调减改变此值；单纯时长调整不改变。｜逻辑：按冻结来源的 unifiedMinutePool.availableMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：失败显示加载错误，不能显示伪0

FLD-057 完整服务跨度｜定义：(end-start)精确分钟，不是max(end-now,0)剩余有效时间。归零前后值保留精确量及区间；普通调增减一天=1440分钟。｜逻辑：按冻结来源的 adjustment.durationMinutes 取值；原型使用等价 Mock 值展示。｜格式：天/小时/分钟并保留精确分钟｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-056 时长调整方式｜定义：普通按天输入；时长调减可选择全部调减至0，完整跨度已0时不可重复提交0量。｜逻辑：按冻结来源的 adjustment.mode 取值；原型使用等价 Mock 值展示。｜格式：操作选项｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-026 服务开始时间｜定义：当前服务实际开始；读取时显示时分，手工时长调整不改变此值。｜逻辑：按冻结来源的 entitlement.effectiveAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-027 服务结束时间｜定义：当前服务实际结束；普通调整按天平移，全部归零变为开始，话费包充值不能延长。｜逻辑：按冻结来源的 entitlement.expiresAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-028 租户ID｜定义：管理端取已选行；使用情况必须取服务侧当前登录租户，拒绝任意覆盖。｜逻辑：按冻结来源的 tenant.id 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失阻止操作与查询

FLD-038 调整原因｜定义：所有手工调整，包括全部归零，均必填。｜逻辑：按冻结来源的 adjustment.reason 取值；原型使用等价 Mock 值展示。｜格式：多行文本｜异常：为空阻止提交

FLD-036 调整对象｜定义：保留使用时长和可用分钟；时长不直接编辑起止日期。｜逻辑：按冻结来源的 adjustment.target 取值；原型使用等价 Mock 值展示。｜格式：单选｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-035 调整方向｜定义：原调增/调减保留；全部归零仅用于时长调减。｜逻辑：按冻结来源的 adjustment.direction 取值；原型使用等价 Mock 值展示。｜格式：单选｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-037 调整量｜定义：普通时长输入正整数天，分钟对象输入正整数分钟。全部归零模式自动取完整跨度精确分钟，不能用天数取整。｜逻辑：按冻结来源的 adjustment.value 取值；原型使用等价 Mock 值展示。｜格式：输入 天/分钟；归零量展示天/时/分｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-029 账户版本｜定义：打开/预览取得快照；提交若版本变化，刷新后重新确认，不能自动套用旧归零量。｜逻辑：按冻结来源的 account.version 取值；原型使用等价 Mock 值展示。｜格式：隐藏数据｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-030 可用分钟｜定义：余额只展示租户统一池可用分钟；不含冻结。充值与分钟调增调减改变此值；单纯时长调整不改变。｜逻辑：按冻结来源的 unifiedMinutePool.availableMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：失败显示加载错误，不能显示伪0

FLD-032 当前服务套餐｜定义：按真实权益显示，试用不能硬编码标准版；话费包补分钟不改变当前服务套餐。｜逻辑：按冻结来源的 entitlement.productType 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：未开通显示未开通套餐；缺类型显示服务套餐信息不完整

FLD-033 当前登录租户｜定义：首页与使用明细都取当前会话绑定租户，不取固定种子租户。｜逻辑：按冻结来源的 auth.currentTenantId 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失或不在授权范围显示不可用，禁止跨租户返回

FLD-042 当日消耗分钟｜定义：所选租户该日任务消耗合计；不按模型再拆分类。｜逻辑：按冻结来源的 usage.dailyConsumedMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-041 日期｜定义：当前租户自然日；统一业务时区，不混入其他租户。｜逻辑：按冻结来源的 usage.date 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-034 服务开始时间｜定义：当前服务实际开始；读取时显示时分，手工时长调整不改变此值。｜逻辑：按冻结来源的 entitlement.effectiveAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-039 服务状态｜定义：由区间和统一业务时间计算，零时长已过期优先；其余now<start待生效、start≤now<end有效、now≥end已过期。不同于租户启停。｜逻辑：按冻结来源的 entitlement.status 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：未配置服务区间显示未开通；异常时间显式报错，不误标有效

FLD-043 服务结束时间｜定义：当前服务实际结束；普通调整按天平移，全部归零变为开始，话费包充值不能延长。｜逻辑：按冻结来源的 entitlement.expiresAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-044 租户名称｜定义：按租户ID查资料，不作为流水操作人。｜逻辑：按冻结来源的 tenant.name 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：未知租户提示，不据此猜账号

FLD-045 任务ID｜定义：所选日期下当前租户的任务标识。｜逻辑：按冻结来源的 taskUsage.taskId 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-046 任务名称｜定义：当前日任务的名称，缺失显示未命名任务。｜逻辑：按冻结来源的 taskUsage.taskName 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-047 任务消耗分钟｜定义：每通接通max(1,ceil(seconds/60))，未接通0；按该日该任务汇总。｜逻辑：按冻结来源的 taskUsage.consumedMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-048 当前登录租户｜定义：首页与使用明细都取当前会话绑定租户，不取固定种子租户。｜逻辑：按冻结来源的 auth.currentTenantId 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失或不在授权范围显示不可用，禁止跨租户返回

FLD-049 当日合计｜定义：合计=该日任务分钟之和=一级日汇总；不一致提示异常，不静默改数。｜逻辑：按冻结来源的 taskUsage.dailyTotal 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-062 接通数｜定义：保留任务明细已有接通数量，不因移除模型列而移位。｜逻辑：按冻结来源的 taskUsage.connectedCount 取值；原型使用等价 Mock 值展示。｜格式：整数｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-055 日期｜定义：当前租户自然日；统一业务时区，不混入其他租户。｜逻辑：按冻结来源的 usage.date 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-063 未接通数｜定义：保留已有未接通数；该类不计通讯分钟。｜逻辑：按冻结来源的 taskUsage.unconnectedCount 取值；原型使用等价 Mock 值展示。｜格式：整数｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-069 可用分钟｜定义：余额只展示租户统一池可用分钟；不含冻结。充值与分钟调增调减改变此值；单纯时长调整不改变。｜逻辑：按冻结来源的 unifiedMinutePool.availableMinutes 取值；原型使用等价 Mock 值展示。｜格式：#,##0 分钟｜异常：失败显示加载错误，不能显示伪0

FLD-070 商用/试用｜定义：保留标记及套餐白名单：试用只试用套餐；商用只标准版和话费包。标记不分池计费。｜逻辑：按冻结来源的 tenant.commercialFlag 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-071 当前服务套餐｜定义：按真实权益显示，试用不能硬编码标准版；话费包补分钟不改变当前服务套餐。｜逻辑：按冻结来源的 entitlement.productType 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：未开通显示未开通套餐；缺类型显示服务套餐信息不完整

FLD-072 当前登录租户｜定义：首页与使用明细都取当前会话绑定租户，不取固定种子租户。｜逻辑：按冻结来源的 auth.currentTenantId 取值；原型使用等价 Mock 值展示。｜格式：文本｜异常：缺失或不在授权范围显示不可用，禁止跨租户返回

FLD-073 当前角色｜定义：超管可创建/充值/调整；tenant_user查看自己的首页和使用情况；其他管理员只读绑定租户首页，无明细或充值。｜逻辑：按冻结来源的 auth.role 取值；原型使用等价 Mock 值展示。｜格式：枚举｜异常：缺失时展示明确空态；异常时不伪造成功值

FLD-074 服务开始时间｜定义：当前服务实际开始；读取时显示时分，手工时长调整不改变此值。｜逻辑：按冻结来源的 entitlement.effectiveAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

FLD-075 服务状态｜定义：由区间和统一业务时间计算，零时长已过期优先；其余now<start待生效、start≤now<end有效、now≥end已过期。不同于租户启停。｜逻辑：按冻结来源的 entitlement.status 取值；原型使用等价 Mock 值展示。｜格式：标签｜异常：未配置服务区间显示未开通；异常时间显式报错，不误标有效

FLD-076 服务结束时间｜定义：当前服务实际结束；普通调整按天平移，全部归零变为开始，话费包充值不能延长。｜逻辑：按冻结来源的 entitlement.expiresAt 取值；原型使用等价 Mock 值展示。｜格式：YYYY-MM-DD HH:mm，Asia/Shanghai｜异常：未开通为—

## 本轮验收与来源清单

# 验收映射

共53个AC（当前37、沿用回归16）；页面动作另列。S7单步及2026-09-07 S8全局回归通过；详细脚本、截图和保留边界见verification-log，映射不替代验证。正式标注内容回写在S9独立核验。

| Requirement ID | 需求 | 验收标准 | 验证方式 | 状态 | 说明 | Source IDs |
|---|---|---|---|---|---|---|
| R-001 | 为租户设置商用或试用标记 | 租户支持商用和试用两种标记，且创建或编辑后能保存。 | step-04 浏览器/算法断言 | pass | 沿用回归 | AC-001, US-001 |
| R-002 | 为租户设置商用或试用标记 | 租户列表和充值管理中以可识别的标签展示商用或试用。 | step-04 浏览器/算法断言 | pass | 沿用回归 | AC-002, US-001 |
| R-003 | 为租户设置商用或试用标记 | 改变商用/试用标记本身不自动开通权益、不自动增减分钟或改变冻结消耗；试用仅试用套餐、商用仅标准版和话费包的已确认白名单保留。 | step-04 浏览器/算法断言 | pass | 沿用回归 | AC-003, US-001 |
| R-004 | 为租户开通标准版年包 | 标准版默认5000元、10000分钟，价格与入账分钟可手工编辑；服务期输入服从本次US-008。 | step-02 浏览器/算法断言 | pass | 沿用回归 | AC-004, US-002 |
| R-005 | 为租户开通标准版年包 | 标准版保留默认365天作为开始/结束时间初始化跨度，不保留可编辑天数输入。 | step-02 浏览器/算法断言 | pass | 沿用回归 | AC-005, US-002 |
| R-006 | 为租户开通标准版年包 | 标准版展示包含系统平台、外呼线路/号码、话术设计、流程搭建、效果调优、数据看板与运营/运维服务。 | step-02 浏览器/算法断言 | pass | 沿用回归 | AC-006, US-002 |
| R-007 | 为租户开通标准版年包 | 标准版包含 2 套售前或售后场景话术；页面展示“高于 50% 按新话术场景处理、低于 50% 免费维护”，正好 50% 的归属在确认前不自动判定。 | step-02 浏览器/算法断言 | pass | 沿用回归 | AC-007, US-002 |
| R-008 | 在服务期内购买话费充值包 | 话费充值包默认每包1000元、3500分钟，实际总价及分钟可编辑；区间配置按US-008及ISSUE-018确认结果处理。 | step-02 浏览器/算法断言 | pass | 沿用回归 | AC-008, US-003 |
| R-009 | 在服务期内购买话费充值包 | 支持一次选择多个充值包或多次购买；未手工修改时，默认入账分钟数按包数与 3,500 相乘计算。 | step-02 浏览器/算法断言 | pass | 沿用回归 | AC-009, US-003 |
| R-010 | 在服务期内购买话费充值包 | 话费充值包新增的通讯时长仅在租户有效服务期内使用。 | step-02 浏览器/算法断言 | pass | 沿用回归 | AC-010, US-003 |
| R-011 | 按新规则计量通讯分钟 | 只有电话接通后的通话时长进入通讯分钟计量。 | step-01 浏览器/算法断言 | pass | 沿用回归 | AC-011, US-004 |
| R-012 | 按新规则计量通讯分钟 | 单次已接通电话按max(1,ceil(秒数/60))计分钟，未接通为0；本期不修改计量公式。 | step-01 浏览器/算法断言 | pass | 沿用回归 | AC-012, US-004 |
| R-013 | 按新规则计量通讯分钟 | 未接通的呼叫不得按已接通通讯分钟扣减。 | step-01 浏览器/算法断言 | pass | 沿用回归 | AC-013, US-004 |
| R-014 | 按新规则计量通讯分钟 | 标准版、试用套餐、话费包及手工分钟调整进入同一租户级分钟池，大/小模型共用冻结、释放与消耗；去掉明细模型字段不改此规则。 | step-01 浏览器/算法断言 | pass | 沿用回归 | AC-036, US-004 |
| R-015 | 保留现有额度冻结与消耗闭环 | 新套餐和充值包记入的额度继续参与现有任务预冻结、完成/终止释放和实际通话消耗。 | step-01 浏览器/算法断言 | pass | 沿用回归 | AC-014, US-005 |
| R-016 | 保留现有额度冻结与消耗闭环 | 本轮不因新增商用/试用标记而分叉或取消原有冻结、释放和消耗规则。 | step-01 浏览器/算法断言 | pass | 沿用回归 | AC-015, US-005 |
| R-017 | 按登录账号追溯内部充值与手工调整流水 | 新充值流程不将外部充值单号作为必填项或发起条件。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-016, US-006 |
| R-018 | 按登录账号追溯内部充值与手工调整流水 | 开通或充值时不再需要执行“读取外部充值单→反显外部单据→确认关联”。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-017, US-006 |
| R-019 | 按登录账号追溯内部充值与手工调整流水 | 充值成功由系统生成内部流水，记录租户、商品、数量、价格、实际开始时间、实际结束时间、入账分钟、前后值、操作账号名、操作时间、原因与状态，不再以手填实际时长为主展示。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-018, US-006 |
| R-020 | 按登录账号追溯内部充值与手工调整流水 | 充值及手工调整流水操作人读取操作时登录账号的username；不能取tenantName、displayName角色名或昵称，账号ID与账号名快照关联保存。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-037, US-006 |
| R-021 | 按登录账号追溯内部充值与手工调整流水 | 切换演示账号后新流水取新账号，既有流水仍显示原操作账号；不得根据当前查看者或当前租户覆盖历史记录。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-038, US-006 |
| R-022 | 按登录账号追溯内部充值与手工调整流水 | 已有内部演示记录无可核对账号名时显示已知账号ID或明确缺失状态，不能推断租户名为账号名，不虚构生产历史回填。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-039, US-006 |
| R-023 | 查看当前租户有效期及不含模型字段的使用明细 | 使用情况入口保留在账户下拉，仅租户用户可用；超管及其他管理员不因此获得明细权限。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-019, US-007 |
| R-024 | 查看当前租户有效期及不含模型字段的使用明细 | 首页、租户概览与使用情况按同一配置开始/结束时间显示至时分；未来开始为待生效，期间禁止新外呼，到期后状态同步变化。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-020, US-007 |
| R-025 | 查看当前租户有效期及不含模型字段的使用明细 | 使用情况将当前租户统一分钟池余额展示为可用分钟数，数值单位为“分钟”，不以金额表示。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-021, US-007 |
| R-026 | 查看当前租户有效期及不含模型字段的使用明细 | 使用明细一级页面按日列出当前租户的通话分钟数消耗，每条至少展示日期和当日消耗分钟数。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-022, US-007 |
| R-027 | 查看当前租户有效期及不含模型字段的使用明细 | 页面仅返回当前租户的使用数据，不得混入其他租户的有效期、余额或明细。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-023, US-007 |
| R-028 | 查看当前租户有效期及不含模型字段的使用明细 | 按日明细或任务明细没有数据时展示明确空状态；数据加载失败时给出失败提示和重试入口。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-024, US-007 |
| R-029 | 查看当前租户有效期及不含模型字段的使用明细 | 某日可进入任务明细，展示任务ID/名称、已接通/未接通及消耗分钟，不展示大小模型列，任务消耗合计必须等于当日日汇总。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-025, US-007 |
| R-030 | 查看当前租户有效期及不含模型字段的使用明细 | 超级管理员账号不展示或提供右上角“使用情况”及其明细入口。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-026, US-007 |
| R-031 | 查看当前租户有效期及不含模型字段的使用明细 | 一级和二级使用明细都不提供大小模型字段或模型维度小计，不影响其他外呼模块选模型的功能。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-040, US-007 |
| R-032 | 查看当前租户有效期及不含模型字段的使用明细 | 移除模型列后表头、每行和合计行仍对齐，分钟值、日任务一致性、空态、失败重试与租户隔离保持不变。 | step-05 浏览器/算法断言 | pass | 本轮验收 | AC-041, US-007 |
| R-033 | 以起止时间配置充值服务区间 | 充值表单以开始时间和结束时间替代“实际使用时长（天）”，精确至YYYY-MM-DD HH:mm；标准版/试用可配置两个端点，话费包结束跟随租户到期。价格与实际入账分钟仍可编辑。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-027, US-008 |
| R-034 | 以起止时间配置充值服务区间 | 标准版/试用未手改时结束时间按选定开始时间分别加365天/30天初始化；成功后以用户实际提交的起止时间生效，不用默认跨度覆盖手工配置。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-028, US-008 |
| R-035 | 以起止时间配置充值服务区间 | 成功充值生成内部流水并记录实际起止时间、价格与入账分钟，分钟进入统一池；账户服务状态决定能否新外呼，不依赖外部充值单号。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-029, US-008 |
| R-036 | 以起止时间配置充值服务区间 | 充值起止时间必填且可解析，结束必须晚于开始；价格非负且最多两位小数，入账分钟为正整数。实际配置偏离默认值时原因必填；非法表单不写入账户或成功流水。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-030, US-008 |
| R-037 | 以起止时间配置充值服务区间 | 允许未来开始，开始前状态为待生效且不可发起新外呼；当前时刻到达开始后进入有效，到达结束后进入已过期，列表/首页/使用情况口径一致。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-042, US-008 |
| R-038 | 以起止时间配置充值服务区间 | 修改开始或结束时间时预览同步显示实际区间；用户已编辑的结束时间不得因其他字段变化被静默覆盖，结束先于开始需明确报错。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-043, US-008 |
| R-039 | 以起止时间配置充值服务区间 | 话费包只能在有效服务期内购买，其开始不得超出租户服务期、结束跟随租户到期；不延长或重写租户服务期，不新增分包余额、独立过期或到期扣回。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-044, US-008 |
| R-040 | 以起止时间配置充值服务区间 | 已有有效或待生效的服务套餐不能重复开通；需要修正时长仍通过原调增/调减功能，失败或重复提交不重复入账。 | step-02 浏览器/算法断言 | pass | 本轮验收 | AC-045, US-008 |
| R-041 | 按时长调增调减服务期或可用分钟 | 手工调整保留调增/调减两个方向，两个方向都可选使用时长或可用分钟；使用时长仍输入调整量，不直接编辑开始/结束时间。按原规则开始不变、结束随时长平移，精度衔接见ISSUE-019。 | step-03 浏览器/算法断言 | pass | 本轮验收 | AC-031, US-009 |
| R-042 | 按时长调增调减服务期或可用分钟 | 手工调整不要求输入或关联外部充值单号。 | step-03 浏览器/算法断言 | pass | 本轮验收 | AC-032, US-009 |
| R-043 | 按时长调增调减服务期或可用分钟 | 手工调整成功后生成内部调整流水，记录方向、对象、调整量、前后值、原因、操作账号名及生效时间；时长调整可核对调整前后服务起止区间。 | step-03 浏览器/算法断言 | pass | 本轮验收 | AC-033, US-009 |
| R-044 | 按时长调增调减服务期或可用分钟 | 分钟不得减为负，不直接修改冻结；时长支持调减至0，归零即已过期，不允许越过零值。非整天时长的精确归零方式按ISSUE-019确认。 | step-03 浏览器/算法断言 | pass | 本轮验收 | AC-034, US-009 |
| R-045 | 按时长调增调减服务期或可用分钟 | 未选方向/对象、调整量无效或原因为空时拒绝提交；分钟仍为正整数。版本冲突刷新当前值后再次确认，不覆盖他人变更。 | step-03 浏览器/算法断言 | pass | 本轮验收 | AC-035, US-009 |
| R-046 | 按时长调增调减服务期或可用分钟 | 按输入时长调整结束时间后重新判断待生效/有效/已过期；归零后禁止新外呼，不清空可用分钟、冻结或既有任务，旧任务继续结算/释放。 | step-03 浏览器/算法断言 | pass | 本轮验收 | AC-046, US-009 |
| R-047 | 按时长调增调减服务期或可用分钟 | 时长调整的预览和流水显示原方向/调整量/前后时长，并可核对前后区间；不能把日期变化误写为分钟调整，操作人不能为租户名。 | step-03 浏览器/算法断言 | pass | 本轮验收 | AC-047, US-009 |
| R-048 | 按三类属性组合筛选租户 | 保留租户名称条件，新增商用/试用筛选：全部、商用、试用。 | step-04 浏览器/算法断言 | pass | 本轮验收 | AC-048, US-010 |
| R-049 | 按三类属性组合筛选租户 | 服务状态筛选：全部、未开通、待生效、有效、已过期；服务状态不得使用租户启用/停用替代。 | step-04 浏览器/算法断言 | pass | 本轮验收 | AC-049, US-010 |
| R-050 | 按三类属性组合筛选租户 | 租户类型筛选：全部、总部、门店，与商用/试用保持独立条件。 | step-04 浏览器/算法断言 | pass | 本轮验收 | AC-050, US-010 |
| R-051 | 按三类属性组合筛选租户 | 点击查询按所有已选条件的交集过滤，名称按现有业务约定匹配，列表和结果总数同步；任一条件为全部不限制该维度。 | step-04 浏览器/算法断言 | pass | 本轮验收 | AC-051, US-010 |
| R-052 | 按三类属性组合筛选租户 | 组合无结果显示明确空态，重置清空名称并将三类选择恢复全部，返回完整当前可见租户集。 | step-04 浏览器/算法断言 | pass | 本轮验收 | AC-052, US-010 |
| R-053 | 按三类属性组合筛选租户 | 服务期修改后重新查询按最新计算状态筛选；未来开始租户只属于待生效，不能同时匹配有效或未开通。 | step-04 浏览器/算法断言 | pass | 本轮验收 | AC-053, US-010 |
| R-054 | 租户管理列表与编辑 | 按页面规划核对字段、操作、权限和异常 | step-04 DOM与交互 | pass | 页面及操作覆盖 | PAGE-001, FUNC-001, FUNC-002, FUNC-003, FUNC-005, ACTION-016, ACTION-017, ACTION-018, ACTION-002 |
| R-055 | 租户充值管理 | 按页面规划核对字段、操作、权限和异常 | step-02 DOM与交互 | pass | 页面及操作覆盖 | PAGE-002, FUNC-001, FUNC-002, FUNC-003, ACTION-003, ACTION-019, ACTION-004, ACTION-005, ACTION-006 |
| R-056 | 套餐开通与充值包表单 | 按页面规划核对字段、操作、权限和异常 | step-02 DOM与交互 | pass | 页面及操作覆盖 | PAGE-003, FUNC-001, FUNC-003, ACTION-007, ACTION-008, ACTION-020 |
| R-057 | 手工调增/调减弹窗 | 按页面规划核对字段、操作、权限和异常 | step-03 DOM与交互 | pass | 页面及操作覆盖 | PAGE-004, FUNC-002, FUNC-003, ACTION-009, ACTION-010, ACTION-021, ACTION-022 |
| R-058 | 当前租户使用情况与按日明细 | 按页面规划核对字段、操作、权限和异常 | step-05 DOM与交互 | pass | 页面及操作覆盖 | PAGE-005, FUNC-004, ACTION-011, ACTION-012, ACTION-013 |
| R-059 | 每日任务通话分钟消耗明细 | 按页面规划核对字段、操作、权限和异常 | step-05 DOM与交互 | pass | 页面及操作覆盖 | PAGE-006, FUNC-004, ACTION-014, ACTION-015 |
| R-060 | 首页当前租户套餐概况 | 按页面规划核对字段、操作、权限和异常 | step-05 DOM与交互 | pass | 页面及操作覆盖 | PAGE-007, FUNC-004 |
| R-061 | 复用发布冻结业务流程图集 | 冻结来源、图集语义及导航正确 | step-06 来源与浏览器 | pass | 只读发布 | FUNC-001,FUNC-002,FUNC-003,FUNC-004,FUNC-005,FLOW-004,FLOW-005,FLOW-006,FLOW-007,SC-002,SC-003,SC-005,SC-008,SC-009,SC-010,SC-011 |
| R-062 | 复用发布冻结交互时序图集 | 冻结来源、图集语义及导航正确 | step-07 来源与浏览器 | pass | 只读发布 | FUNC-001,FUNC-002,FUNC-003,FUNC-004,FUNC-005,SEQ-002,SEQ-003,SEQ-005,SEQ-008,SEQ-009,SEQ-010,SEQ-011 |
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
- SRC-011仅记录底座备份来源。按用户最新要求，现行说明文档已删除被替代规则，旧红点也已按D-022确认删除，不恢复历史正文或旧标注；新版正式标注仍待人工审核回写。旧标注不读取、不合并，不进入本轮提示词。当前规则只使用SRC-001。


## 回写说明

先审阅稿，再依据用户明确回写指令更新正式标注；旧红点已按D-022删除，但空数据不代表标注完成，不得据此规避检查。回写后执行python3 tools/loop_run.py check . --preflight-stage final，检查全局ID连续、selector精确、label/fieldRefs对应及来源一致，再通过页面验证红点与弹窗定位。当前只能声明提示词准备完成，不能声明正式标注完成。
