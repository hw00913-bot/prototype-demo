# 本轮标注提示词覆盖清单

状态：本轮提示词已准备，旧红点已按用户要求删除（D-022），annotations/annotations.js当前为空，新版正式标注尚未生成。此处不登记历史Annotation ID，不将旧红点或空数据计算为本轮正式覆盖。

PAGE-001 → sys-tenant 租户列表；PAGE-002 → sys-tenant 充值抽屉与流水；PAGE-003 → sys-tenant 充值表单；PAGE-004 → sys-tenant 手工调整；PAGE-005 → usage 日列表；PAGE-006 → usage 任务明细；PAGE-007 → home；index仅账户下拉入口。

## 页面和核心目标覆盖

52个当前源码对象均进入本轮提示词；核心目标：
- PAGE-001：tenant-filter-name、tenantFilterCommercial、tenantFilterService、tenantFilterType、tenant-query-total。
- PAGE-002：recharge-management-drawer、recharge-account-overview、recharge-operator-column、internal-recharge-table、manual-adjustment-table。
- PAGE-003：recharge-start-at、recharge-end-at、recharge-price-field、recharge-minutes-field、recharge-submit-action。
- PAGE-004：adjustment-clear-duration、adjustment-after-range、adjustment-value-field、adjustment-submit-action。
- PAGE-005：usage-header-entry（index入口）、usage-current-tenant-overview、usage-service-status、usage-daily-list。
- PAGE-006：usage-task-detail、usage-task-minutes、usage-task-table、usage-task-total。
- PAGE-007：home-current-range、home-tenant-overview。

## 源码清单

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

## 验收与来源覆盖

各R与AC/FUNC/PAGE/ACTION通过下表对应交互说明八节及提示词；不是正式标注ID。SRC-001为权威，SRC-002至SRC-010仅索引，SRC-011只保护来源，不生成其历史标注内容。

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


## 字段引用覆盖

- FLD-021 可用分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-003 商用/试用：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-058 商用/试用筛选：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-007 服务开始时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-006 服务状态：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-059 服务状态筛选：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-008 服务结束时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-001 租户ID：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-002 租户名称：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-065 租户名称查询：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-064 租户类型：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-060 租户类型筛选：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-061 结果总数：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-024 内部流水号：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-022 冻结分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-004 可用分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-005 商用/试用：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-051 当前服务套餐：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-031 操作人：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-068 操作时间、原因和状态：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-054 操作账号ID：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-009 服务开始时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-010 服务状态：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-011 服务结束时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-067 流水前后值：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-066 流水实际起止：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-012 租户ID：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-013 租户名称：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-017 偏离默认值原因：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-014 充值类型：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-015 可用分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-050 套餐价格（本次总价）：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-016 实际入账分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-052 本次开始时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-053 本次结束时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-018 租户ID：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-040 账户版本：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-019 购买数量：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-020 默认区间跨度：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-023 冻结分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-025 可用分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-057 完整服务跨度：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-056 时长调整方式：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-026 服务开始时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-027 服务结束时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-028 租户ID：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-038 调整原因：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-036 调整对象：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-035 调整方向：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-037 调整量：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-029 账户版本：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-030 可用分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-032 当前服务套餐：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-033 当前登录租户：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-042 当日消耗分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-041 日期：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-034 服务开始时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-039 服务状态：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-043 服务结束时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-044 租户名称：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-045 任务ID：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-046 任务名称：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-047 任务消耗分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-048 当前登录租户：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-049 当日合计：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-062 接通数：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-055 日期：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-063 未接通数：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-069 可用分钟：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-070 商用/试用：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-071 当前服务套餐：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-072 当前登录租户：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-073 当前角色：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-074 服务开始时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-075 服务状态：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。
- FLD-076 服务结束时间：已列入提示词字段事实；按匹配锚点解释，未声明的字段不强行挂锚点。

## 交付边界

- docs/interaction.html v2.1、全量v3.6、计算v2.3仅展示当前规则；按用户最新要求删除已被替代的正文与版本规则，不从备份或旧文档恢复。
- 新红点需人工生成、审核并明确回写后复验。旧红点按D-022暂时删除，空文件仅代表待回写，不能冒充完成。
- 正式文件当前为空，后续人工回写新版后再检查字段/来源/锚点及final；不自行生成正式内容或关闭校验，不把此次删除等同于终检完成。
