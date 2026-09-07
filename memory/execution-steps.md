# 执行步骤

基线 v0.2.0；每步验证通过后再下一步。S9 增量完整说明和人工标注交付不混入实现步骤。冻结文件、原说明、正式标注保护不变。

## 步骤 01：统一服务时钟与新外呼准入

### 需求来源
- FUNC-001,FUNC-002,FUNC-004,SC-002,SC-009,SC-008,SEQ-002,SEQ-009,SEQ-008,PAGE-001,PAGE-007,AC-042,AC-046
- 字段：FLD-006,FLD-007,FLD-008,FLD-031,FLD-054；来源 SRC-001。

### 目标
- 统一服务时钟与新外呼准入，按冻结 SC/SEQ 正常与异常分支呈现。

### 文件
- index.html
- js/components/recharge-service.js（新增共享时间/原子账户服务，现有三页重复算法不足以保证一致）
- mock/data.js
- js/pages/sys-tenant.js

### 预期变更类型
- create / update

### 输入
- memory/project.md、memory/business-rules.md、memory/feature-list.md、memory/field-map.md、memory/project-structure.md、docs/decisions.md。
- 只读需求来源对应的冻结 SC/SEQ 明细；启动规划只读。

### 工作
- 新增共享时间 helper 因三页必须复用。Asia/Shanghai、时分解析，零区间过期优先，开始包含结束不含；新任务准入重算，存量冻结/结算算法保持。Mock 补明示演示 username（不回填旧流水）、待生效样例与准确分钟端点。

### 验收
- 跨时区/开始前/开始点/结束点/未来归零及非法区间；原计量、冻结、结算、幂等释放回归。
- 与 acceptance-map 对应步骤各 AC 逐条对照；不增加外部接口或改变冻结事实。

### 验证
- 当前修改 JS 执行 node --check；本地 http://127.0.0.1:8876/index.html 检查上述场景、DOM/console/资源。
- 纯算法补 Node 断言，截图/测试脚本在 /tmp，不污染交付目录。

### 验证技能
- Verification Skill: prototype-verifier
- Browser Evidence Tool: playwright-cli when needed
- Support Skill: verification-before-completion；失败时 systematic-debugging。

### 标注影响
- affected-pages: None
- annotation-required: no
- annotation-targets: None
- 只在最小元素补稳定锚点，不读写正式 annotations.js；旧无关锚点保留。

### 依赖
- None

### 失败处理
- 留在当前步骤定位实现/验证问题；事实冲突回上游分析，同检查点3次失败暂停。

## 步骤 02：配置充值起止并核对内部账号流水

### 需求来源
- FUNC-001,FUNC-003,PAGE-001,PAGE-002,PAGE-003,ACTION-002,ACTION-003,ACTION-004,ACTION-006,ACTION-007,ACTION-008,ACTION-019,ACTION-020,SC-002,SC-003,SC-005,SC-010,SEQ-002,SEQ-003,SEQ-005,SEQ-010
- 字段：FLD-014,FLD-019,FLD-020,FLD-050,FLD-052,FLD-053,FLD-016,FLD-017,FLD-040,FLD-031,FLD-054,FLD-066,FLD-067,FLD-068；来源 SRC-001。

### 目标
- 配置充值起止并核对内部账号流水，按冻结 SC/SEQ 正常与异常分支呈现。

### 文件
- js/pages/sys-tenant.js
- js/components/recharge-service.js（新增共享时间/原子账户服务，现有三页重复算法不足以保证一致）
- assets/css/app.css
- index.html
- mock/data.js
- js/app.js

### 预期变更类型
- update

### 输入
- memory/project.md、memory/business-rules.md、memory/feature-list.md、memory/field-map.md、memory/project-structure.md、docs/decisions.md。
- 只读需求来源对应的冻结 SC/SEQ 明细；启动规划只读。

### 工作
- 充值日期时分替代天数，结束手改不覆盖，价格/分钟数量联动保护。试用/商用白名单、有效及待生效不重开，包跟随结束。提交权限/版本校验、幂等业务标识；处理中、失败保留重试、冲突重新预览、未知先核对。成功原子保存区间、余额、username/ID快照；旧账号缺失明确提示。

### 验收
- 浏览器三产品默认及手改、错误/取消不改账、快速重复、版本冲突、写失败/结果未知、账号切换快照，流水表头行列一致。
- 与 acceptance-map 对应步骤各 AC 逐条对照；不增加外部接口或改变冻结事实。

### 验证
- 当前修改 JS 执行 node --check；本地 http://127.0.0.1:8876/index.html 检查上述场景、DOM/console/资源。
- 纯算法补 Node 断言，截图/测试脚本在 /tmp，不污染交付目录。

### 验证技能
- Verification Skill: prototype-verifier
- Browser Evidence Tool: playwright-cli when needed
- Support Skill: verification-before-completion；失败时 systematic-debugging。

### 标注影响
- affected-pages: sys-tenant
- annotation-required: yes
- annotation-targets: sys-tenant | 充值开始时间 | field | FLD-052; sys-tenant | 充值结束时间 | field | FLD-053; sys-tenant | 流水操作账号 | field | FLD-031,FLD-054
- 只在最小元素补稳定锚点，不读写正式 annotations.js；旧无关锚点保留。

### 依赖
- step-01

### 失败处理
- 留在当前步骤定位实现/验证问题；事实冲突回上游分析，同检查点3次失败暂停。

## 步骤 03：保留手工天数调整并支持精确全清

### 需求来源
- FUNC-002,FUNC-003,PAGE-002,PAGE-004,ACTION-005,ACTION-009,ACTION-010,ACTION-021,ACTION-022,SC-009,SC-005,SEQ-009,SEQ-005
- 字段：FLD-026,FLD-027,FLD-029,FLD-035,FLD-036,FLD-037,FLD-038,FLD-056,FLD-057,FLD-031,FLD-054,FLD-066,FLD-067；来源 SRC-001。

### 目标
- 保留手工天数调整并支持精确全清，按冻结 SC/SEQ 正常与异常分支呈现。

### 文件
- js/pages/sys-tenant.js
- js/components/recharge-service.js（新增共享时间/原子账户服务，现有三页重复算法不足以保证一致）
- assets/css/app.css

### 预期变更类型
- update

### 输入
- memory/project.md、memory/business-rules.md、memory/feature-list.md、memory/field-map.md、memory/project-structure.md、docs/decisions.md。
- 只读需求来源对应的冻结 SC/SEQ 明细；启动规划只读。

### 工作
- 普通正整数天平移结束不动开始；分钟正整数双向。全部归零取完整跨度精确分钟，零跨度不能重复，未选对象不变。预览、前后区间、账号流水，失败/冲突/未知同次核对。

### 验收
- 浏览器四组合；1天30分钟、不足1天、未来区间全部清零；负数/零/越界/缺原因、取消、冲突重新预览、幂等，冻结消耗守恒。
- 与 acceptance-map 对应步骤各 AC 逐条对照；不增加外部接口或改变冻结事实。

### 验证
- 当前修改 JS 执行 node --check；本地 http://127.0.0.1:8876/index.html 检查上述场景、DOM/console/资源。
- 纯算法补 Node 断言，截图/测试脚本在 /tmp，不污染交付目录。

### 验证技能
- Verification Skill: prototype-verifier
- Browser Evidence Tool: playwright-cli when needed
- Support Skill: verification-before-completion；失败时 systematic-debugging。

### 标注影响
- affected-pages: sys-tenant
- annotation-required: yes
- annotation-targets: sys-tenant | 全部调减至0 | action | FLD-056,FLD-057; sys-tenant | 调整后服务区间 | status | FLD-026,FLD-027
- 只在最小元素补稳定锚点，不读写正式 annotations.js；旧无关锚点保留。

### 依赖
- step-02

### 失败处理
- 留在当前步骤定位实现/验证问题；事实冲突回上游分析，同检查点3次失败暂停。

## 步骤 04：按四项交集筛选租户

### 需求来源
- FUNC-005,FUNC-001,FUNC-002,FUNC-003,PAGE-001,ACTION-016,ACTION-017,ACTION-018,SC-011,SEQ-011
- 字段：FLD-065,FLD-058,FLD-059,FLD-060,FLD-061,FLD-064,FLD-003；来源 SRC-001。

### 目标
- 按四项交集筛选租户，按冻结 SC/SEQ 正常与异常分支呈现。

### 文件
- js/pages/sys-tenant.js
- assets/css/app.css
- mock/data.js

### 预期变更类型
- update

### 输入
- memory/project.md、memory/business-rules.md、memory/feature-list.md、memory/field-map.md、memory/project-structure.md、docs/decisions.md。
- 只读需求来源对应的冻结 SC/SEQ 明细；启动规划只读。

### 工作
- 名称与商用/试用、服务四状态、总部/门店 AND；查询/刷新保留条件，重置全部。异步加载/失败可重试、空结果0总数。每次查询重算状态，原租户菜单演示限制不改，创建/编辑标记回归不改变权益。

### 验收
- 单条件、组合无结果、总部/门店、重置、查询失败、服务变化后重查，结果数等于行数。
- 与 acceptance-map 对应步骤各 AC 逐条对照；不增加外部接口或改变冻结事实。

### 验证
- 当前修改 JS 执行 node --check；本地 http://127.0.0.1:8876/index.html 检查上述场景、DOM/console/资源。
- 纯算法补 Node 断言，截图/测试脚本在 /tmp，不污染交付目录。

### 验证技能
- Verification Skill: prototype-verifier
- Browser Evidence Tool: playwright-cli when needed
- Support Skill: verification-before-completion；失败时 systematic-debugging。

### 标注影响
- affected-pages: sys-tenant
- annotation-required: yes
- annotation-targets: sys-tenant | 商用试用筛选 | filter | FLD-058; sys-tenant | 服务状态筛选 | filter | FLD-059; sys-tenant | 租户类型筛选 | filter | FLD-060
- 只在最小元素补稳定锚点，不读写正式 annotations.js；旧无关锚点保留。

### 依赖
- step-03

### 失败处理
- 留在当前步骤定位实现/验证问题；事实冲突回上游分析，同检查点3次失败暂停。

## 步骤 05：统一首页与当前租户无模型用量

### 需求来源
- FUNC-004,PAGE-005,PAGE-006,PAGE-007,ACTION-011,ACTION-012,ACTION-013,ACTION-014,ACTION-015,SC-008,SEQ-008
- 字段：FLD-030,FLD-032,FLD-033,FLD-034,FLD-039,FLD-043,FLD-041,FLD-042,FLD-045,FLD-046,FLD-047,FLD-048,FLD-049,FLD-062,FLD-063,FLD-069,FLD-071,FLD-072,FLD-073,FLD-074,FLD-075,FLD-076；来源 SRC-001。

### 目标
- 统一首页与当前租户无模型用量，按冻结 SC/SEQ 正常与异常分支呈现。

### 文件
- js/pages/home.js
- js/pages/usage.js
- js/app.js
- assets/css/app.css
- index.html

### 预期变更类型
- update

### 输入
- memory/project.md、memory/business-rules.md、memory/feature-list.md、memory/field-map.md、memory/project-structure.md、docs/decisions.md。
- 只读需求来源对应的冻结 SC/SEQ 明细；启动规划只读。

### 工作
- 真实套餐、起止时分、动态状态和可用分钟；仅tenant_user账户下拉和当前租户。其他管理员首页只读。日任务移除模型列/小计，保留5列与合计；加载/空态/错误/不一致可重试，切租户清旧数据。

### 验收
- 多租户当前渝发试用、其他管理员/超管无明细、一级二级越权拒绝、任务5列及总和、空/错误/无任务但日非0异常、日期返回上下文；1440和390宽布局。
- 与 acceptance-map 对应步骤各 AC 逐条对照；不增加外部接口或改变冻结事实。

### 验证
- 当前修改 JS 执行 node --check；本地 http://127.0.0.1:8876/index.html 检查上述场景、DOM/console/资源。
- 纯算法补 Node 断言，截图/测试脚本在 /tmp，不污染交付目录。

### 验证技能
- Verification Skill: prototype-verifier
- Browser Evidence Tool: playwright-cli when needed
- Support Skill: verification-before-completion；失败时 systematic-debugging。

### 标注影响
- affected-pages: home, usage
- annotation-required: yes
- annotation-targets: home | 当前服务区间 | status | FLD-074,FLD-076; usage | 服务状态 | status | FLD-039; usage | 任务消耗分钟 | field | FLD-047
- 只在最小元素补稳定锚点，不读写正式 annotations.js；旧无关锚点保留。

### 依赖
- step-04

### 失败处理
- 留在当前步骤定位实现/验证问题；事实冲突回上游分析，同检查点3次失败暂停。

## 步骤 06：复用发布冻结业务流程图集

### 需求来源
- FUNC-001,FUNC-002,FUNC-003,FUNC-004,FUNC-005,FLOW-004,FLOW-005,FLOW-006,FLOW-007,SC-002,SC-003,SC-005,SC-008,SC-009,SC-010,SC-011
- 字段：none；来源 SRC-001。

### 目标
- 复用发布冻结业务流程图集，按冻结 SC/SEQ 正常与异常分支呈现。

### 文件
- flowcharts/business-process.html

### 预期变更类型
- update

### 输入
- memory/project.md、memory/business-rules.md、memory/feature-list.md、memory/field-map.md、memory/project-structure.md、docs/decisions.md。
- 只读需求来源对应的冻结 SC/SEQ 明细；启动规划只读。

### 工作
- 运行 python3 tools/import_analysis.py publish-diagrams .，复用原始HTML及几何。该确定性命令同时发布两图，时序发布的独立核验留到步骤07；不手绘。

### 验收
- 验真基线；发布来源meta、语义泳道节点边和统一导航；本机查看目录/缩放，原件几何一致。
- 与 acceptance-map 对应步骤各 AC 逐条对照；不增加外部接口或改变冻结事实。

### 验证
- 当前修改 JS 执行 node --check；本地 http://127.0.0.1:8876/index.html 检查上述场景、DOM/console/资源。
- 纯算法补 Node 断言，截图/测试脚本在 /tmp，不污染交付目录。

### 验证技能
- Verification Skill: prototype-verifier
- Browser Evidence Tool: playwright-cli when needed
- Support Skill: verification-before-completion；失败时 systematic-debugging。

### 标注影响
- affected-pages: None
- annotation-required: no
- annotation-targets: None
- 只在最小元素补稳定锚点，不读写正式 annotations.js；旧无关锚点保留。

### 依赖
- step-05

### 失败处理
- 留在当前步骤定位实现/验证问题；事实冲突回上游分析，同检查点3次失败暂停。

## 步骤 07：复用发布冻结交互时序图集

### 需求来源
- FUNC-001,FUNC-002,FUNC-003,FUNC-004,FUNC-005,SEQ-002,SEQ-003,SEQ-005,SEQ-008,SEQ-009,SEQ-010,SEQ-011
- 字段：none；来源 SRC-001。

### 目标
- 复用发布冻结交互时序图集，按冻结 SC/SEQ 正常与异常分支呈现。

### 文件
- flowcharts/sequence-interaction.html
- related-systems/index.html
- js/delivery-nav.js（S8预检发现旧导航缺少已批准可选说明开关；沿用原视觉，仅读workflow请求项控制说明入口，S6补充拆分）

### 预期变更类型
- update / verify-only

### 输入
- memory/project.md、memory/business-rules.md、memory/feature-list.md、memory/field-map.md、memory/project-structure.md、docs/decisions.md。
- 只读需求来源对应的冻结 SC/SEQ 明细；启动规划只读。

### 工作
- 检查步骤06发布的时序原件及独立来源meta，必要时同一命令幂等发布。保留关联系统既有事实壳，API-001/002/003均not_required，不新增真实对接。

### 验收
- 参与者/消息语义、来源绑定、同宿主切换、无重复导航及无资源错误；不得用图存在替代步骤01–05交互。
- 与 acceptance-map 对应步骤各 AC 逐条对照；不增加外部接口或改变冻结事实。

### 验证
- 当前修改 JS 执行 node --check；本地 http://127.0.0.1:8876/index.html 检查上述场景、DOM/console/资源。
- 纯算法补 Node 断言，截图/测试脚本在 /tmp，不污染交付目录。

### 验证技能
- Verification Skill: prototype-verifier
- Browser Evidence Tool: playwright-cli when needed
- Support Skill: verification-before-completion；失败时 systematic-debugging。

### 标注影响
- affected-pages: None
- annotation-required: no
- annotation-targets: None
- 只在最小元素补稳定锚点，不读写正式 annotations.js；旧无关锚点保留。

### 依赖
- step-06

### 失败处理
- 留在当前步骤定位实现/验证问题；事实冲突回上游分析，同检查点3次失败暂停。
