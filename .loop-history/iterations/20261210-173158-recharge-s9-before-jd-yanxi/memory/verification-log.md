# 验证记录

> 记录每步验证和全局验证结果。失败项必须能追溯到具体步骤或需求。

## 最新状态

- Overall: Partial — S8原型全局通过；S9文档和提示词通过；正式标注待人工回写后终检
- Last verified: 2026-09-07

## 机器可读记录格式

每条记录必须包含以下键值行。`Step` 必须使用 `step-01`、`step-02` 等稳定 ID，且与 `memory/execution-steps.md` 对应。

```text
Date:
Step: step-01
Scope: step | global
Local URL / File:
Tool:
Command / Check:
Passed:
Failed:
Evidence:
Result: pass | fail
Consecutive Failures:
Next Action:
```

全局验证记录使用：

```text
Date:
Step: global
Scope: global
Local URL / File:
Tool:
Command / Check:
Passed:
Failed:
Evidence:
Result: pass | fail
Consecutive Failures:
Next Action:
```

## History

### step-02话费包起止控件只读验证

Date: 2026-09-07
Step: step-02
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-pack-readonly.js; /tmp/recharge-review-step02.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: s7预检；只读属性和键盘修改检查、类型切换、提交入账、原充值回归；node --check；文档生成同步；git diff --check。
Passed: 话费包开始/结束均不可编辑，方向键和退格不改变值；开始为系统操作时分，结束匹配租户到期。价格/数量/分钟仍可编辑；切换标准版后起止可编辑，切回话费包重新锁定；充值成功新增一条流水且保存正确起止。
Failed: none
Evidence: 1366×900；/tmp/recharge-pack-readonly.png已查看，两项灰底只读；专项返回readonly/start/end、typeSwitch/pass、submission/pass；运行错误0、HTTP错误0。共享服务算法未修改。
Result: pass
Consecutive Failures: 0
Next Action: 本地交付此控件限制；不推进工作流、不生成标注、不自动推送GitHub。

### 旧红点删除专项核验

Date: 2026-09-07
Step: global
Scope: global
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-annotation-cleared.js; /tmp/recharge-review-step02.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 按D-022验证旧数据删除、缓存隔离和页面切换；复跑充值提交回归；JS语法、文档生成同步、git diff --check、冻结基线校验。
Passed: 正式标注数据为空，缓存版本21；独立浏览器模拟20/21两版本缓存仍为0标注点、0标注弹窗，仅保留1个工具开关。1366×768首页、开关切换、租户列表、充值抽屉/表单、当前试用租户首页、日用量、任务明细及390×844任务明细共10项观察通过。原step-02试用/话费包、时分手改、原因校验、失败/冲突/核对、账号快照、重复提交回归通过。
Failed: none
Evidence: /tmp/recharge-annotation-cleared-form.png、/tmp/recharge-annotation-cleared-mobile.png已查看；JS运行错误0，HTTP失败0，控制台仅既有密码框非form的VERBOSE提示，无error。文档同步、语法、当前差异空白及冻结manifest校验通过。前一提交冻结Markdown原件的20处双空格为原有硬换行，未改变冻结内容。
Result: pass
Consecutive Failures: 0
Next Action: 提交并推送本轮修改；此结论仅覆盖删除与回归，不将空数据判定为新版正式标注或final完成，保留人工回写待办。

### step-02确认充值反馈修复通过

Date: 2026-09-07
Step: step-02
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-submit-feedback.js; /tmp/recharge-review-step02.js
Tool: systematic-debugging / prototype-builder / prototype-verifier / playwright-cli / verification-before-completion
Command / Check: s7预检通过；JS语法；三种尺寸反馈与真实提交，原step-02完整回归；截图复核。
Passed: 1366×768、1280×600、390×844校验及恢复提示均位于滚动区外、按钮上方可见；错误不入账、修正刷新、写失败可重试且仅单笔；禁止重复开通显示原因；待核对可见并恢复同次流水。原试用/话费包、日期手改保护、冲突、账号快照和重复提交回归。
Failed: none
Evidence: console: 0 errors; network: 0 failures; /tmp/recharge-submit-feedback-1366.png、1280.png、390.png已查看；原step-02回归无Error块。账户服务和计费算法未修改。
Result: pass
Consecutive Failures: 0
Next Action: 交付本地修复，不宣称正式标注终检完成；需刷新预览加载新脚本。

### step-02确认充值反馈首次复现

Date: 2026-09-07
Step: step-02
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-submit-diagnostic.js; /tmp/recharge-submit-before.png
Tool: systematic-debugging / prototype-verifier / playwright-cli
Command / Check: 独立HTTP预览，京汉试用分钟500改600、原因留空后点击确认。
Passed: 校验拦截且不写账；补原因后正常新增一条流水。
Failed: 错误提示在表单裁切区域之外，用户看不到结果。
Evidence: 1366×768时错误top830.64/bottom897.02，表单bottom676.5，按钮top688.5可见；提示visibleInScrollBody=false。原因是反馈处于可滚动正文末尾，不是入账方法未绑定。用户当前file标签受策略阻止，未绕过读取其现场；另询截图但该独立复现已确证实现问题。
Result: fail
Consecutive Failures: 1
Next Action: 仅修复step-02反馈层并复测。

### 文档旧规则清理专项核验

- 时间：2026-09-07；范围：用户要求的说明内容清理，不重判S8或正式标注完成。
- 文件：全量说明MD/HTML v3.6、迭代说明v2.1、计算逻辑v2.3及当前引用/交付说明。
- 浏览器证据：/tmp/recharge-current-rules-docs.js，三页1440×1000及390×844；6张/tmp/recharge-current-rules-*.png逐一复核。
- 通过：三页不存在折叠历史、过时金额换算/外部单据生效正文；全量24个功能/其他说明小节、权限sub-23与规则sub-24不变；迭代固定五章/八功能，计算仅8个现行节；待生效、精确归零、统一分钟池及仍有效的冻结结算均可见。目录无失效锚点，窄屏正文和表内滚动可读。
- console: 0 errors; network: 0 failures; render_doc_html.py --check通过，文档/提示词合同检查0错误，git diff --check通过。
- 结论：本次文档清理pass；原型业务JS和正式标注未改。annotations.js SHA256仍6b2af702cc086ac941fe34f1a52be77e2c11df1ee2e0eb3e5cd733eba07783fc；不重跑已知且未变化的正式标注终检阻塞。
- 恢复：/tmp/recharge-current-doc-cleanup.lAqnZM/before-cleanup.tar.gz保存清理前版本；没有删除冻结输入或Git历史。

### 收尾终检：停在人工正式标注回写

- 2026-09-07，首次final指出新提示词缺四个规定标题及旧正式标注不匹配；已补标题，并独立检查当前说明、提示词及52锚点合同，全部通过。
- 修复后最后一次运行`python3 tools/loop_run.py check . --preflight-stage final`，退出1；所有ERROR均为保留旧annotations.js的来源、字段、目标、语义或旧ID覆盖冲突，没有剩余新文档/提示词/源码锚点错误。
- 自动门禁把旧sourceRefs误归类为资料缺失；本轮来源和76字段完整，不应造旧来源、删标注或继承旧ID消除冲突。该检查只校验旧文件，不将其内容作为新标注生成输入。
- 结果：final未通过，S9不complete，未生成完成快照。对应PROTO-ANNO-001和D-020；按技能停止自动正式标注写入，等待人工生成审核并明确要求回写。不重复运行无变化检查。
- 不影响已通过的S8业务原型验证；旧标注SHA256保持原值。当前交付是可演示原型、增量文档及人工提示词，不宣称新版正式红点完成。

### S9文档与提示词复核通过（不等于正式标注通过）

Date: 2026-09-07
Step: s9-documents
Scope: optional
Local URL / File: http://127.0.0.1:8876/docs/interaction.html; docs/功能说明文档.html; docs/计算逻辑.html; /tmp/recharge-review-docs.js
Tool: annotation-generator / prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 三文档1440/390宽浏览器检查、截图复核；render_doc_html.py --check；当前提示词/文档及锚点合同检查。
Passed: v2.0/v3.5/v2.2正确，固定五章及八现行节，旧权限锚点和原14节计算保留；三页无整页横向溢出，窄屏正文宽度及表内滚动可读；目录链接有效；52个当前锚点唯一且提示词合同通过。
Failed: none
Evidence: console: 0 errors; network: 0 failures; 三页390宽scrollWidth均390；六张/tmp/recharge-review-docs-*.png已检查；文档MD/HTML同步通过。annotations.js SHA256仍6b2af702cc086ac941fe34f1a52be77e2c11df1ee2e0eb3e5cd733eba07783fc。
Result: pass
Consecutive Failures: 0
Next Action: 终检确认剩余项，仅人工正式标注回写另行处理，不自动写入。

### S9文档呈现首次及二次复核问题（已修正）

- 首次浏览器检查：迭代说明390宽被连续来源编号撑到530；根因长串未换行，补overflow-wrap。
- 二次自动检查通过但截图发现全量文档旧固定侧栏挤压正文，计算表列逐字挤压；不以无溢出断言代替截图结论。
- 修复：既有文档渲染器补窄屏上下布局，计算表设置最小宽并在表内滚动；新增正文>=330及表格>=620断言后完整复测，连续问题计数归零。
- 与业务实现和冻结图几何无关，没有修改历史正文或正式标注。

### step-02：抽屉位置修复复测通过

Date: 2026-09-07
Step: step-02
Scope: step
Local URL / File: /tmp/recharge-review-global.js; /tmp/recharge-review-global-ledger.png
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 标准套餐、账务与header位置>=48px断言，稳定截图复核。
Passed: 抽屉标题和关闭按钮完整位于导航下，记录与服务日期完整，分钟守恒和账号快照回归。
Failed: none
Evidence: console: 0 errors; network: 0 failures; 截图中充值管理标题、右上关闭和底部关闭均可见，原型主体与文档风格保持。
Result: pass
Consecutive Failures: 0
Next Action: 重做S8完成并继续S9。

### 全局补充复验结论

Date: 2026-09-07
Step: global
Scope: global
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-global.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 原全套全局结果加S7职责内step-02布局修复、完整标准套餐与冻结结算重跑。
Passed: 功能回归保持通过，之前遗漏的抽屉标题已修复并经位置断言和截图双重核实。
Failed: none
Evidence: console: 0 errors; network: 0 failures; 全局poolConservation、expirySettlesExisting、operatorSnapshot、idempotency全部true；仅改两条局部抽屉CSS，其他已测路径无代码变化。
Result: pass
Consecutive Failures: 0
Next Action: S9文档与人工标注准备。

### step-02布局第二次定位

Date: 2026-09-07
Step: step-02
Scope: step
Local URL / File: /tmp/recharge-review-global.js; assets/css/app.css
Tool: prototype-verifier / playwright-cli / systematic-debugging
Command / Check: header位置>=48px。
Passed: 标准套餐配置、校验、写入和12列表格。
Failed: 仅调整遮罩top与抽屉height，fixed子抽屉仍保持top0。
Evidence: CSS已明确抽屉position:fixed，需要同时设置自身top为导航高度，现已补齐后重测。
Result: fail
Consecutive Failures: 2
Next Action: 最终位置断言及截图复核。

### S8截图补充复核：回流step-02布局

Date: 2026-09-07
Step: step-02
Scope: step
Local URL / File: /tmp/recharge-review-global-ledger.png; assets/css/app.css
Tool: prototype-verifier / systematic-debugging / screenshot review
Command / Check: 二次检查稳定充值抽屉截图。
Passed: 新记录12列、账号名和服务时分正确。
Failed: 抽屉header沿用top0，在48px交付导航后方；首次全局目视判断遗漏此处，撤回完整布局通过结论。
Evidence: S9文档尚未生成；回流S7按导航高度修正抽屉顶部和高度，增加标题位置断言重跑全局补充脚本。
Result: fail
Consecutive Failures: 1
Next Action: step-02布局复测后重新完成S7/S8。

### 全局验证：本轮原型行为通过

Date: 2026-09-07
Step: global
Scope: global
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-step02.js; /tmp/recharge-review-step03.js; /tmp/recharge-review-step04.js; /tmp/recharge-review-step05.js; /tmp/recharge-review-navigation.js; /tmp/recharge-review-global.js
Tool: prototype-verifier / playwright-cli / verification-before-completion / Node / import_analysis.py
Command / Check: S8前置通过；最终源码完整浏览器回归；7个修改JS语法检查、差异空白检查、导入基线verify、52个源码锚点合同与唯一性检查。
Passed: 53 AC与7页面21动作的已映射功能；三商品规则及标准服务说明、日期手改、幂等与异常恢复、完整跨度归零、账号快照、筛选计数、当前租户用量五列和权限、两尺寸导航；过期后既有任务仍结算且分钟池守恒，新任务拒绝；两份原图来源保持。
Failed: none
Evidence: console: 0 errors; network: 0 failures; 1440x1000与390x844回归及截图已复核；global返回poolConservation、expirySettlesExisting、operatorSnapshot、idempotency均true。新增记录12列对齐；旧正式标注SHA256仍为6b2af702cc086ac941fe34f1a52be77e2c11df1ee2e0eb3e5cd733eba07783fc，只验证运行时与锚点，不宣称新版标注内容完成。S9可选文档/提示词随后生成，正式标注人工回写是独立终检事项。
Result: pass
Consecutive Failures: 0
Next Action: S9增量文档、计算逻辑、版本及人工标注交付。

### 全局补充标准套餐：样例类型修正

Date: 2026-09-07
Step: global
Scope: global
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-global.js
Tool: prototype-verifier / playwright-cli / systematic-debugging
Command / Check: 最终代码全套step-02至05、导航和额外标准套餐路径。
Passed: 充值、手工调整、四条件、首页/用量及导航脚本均通过，52个静态锚点合同检查通过。
Failed: 额外脚本误以为海粤为商用样例，等待标准版按钮超时。
Evidence: Mock海粤为已过期试用租户，产品白名单正确拦截；修正测试为通过超管编辑商用标记后进入标准版开通，不改产品种子来迎合断言。
Result: fail
Consecutive Failures: 1
Next Action: 重跑全局补充标准套餐与冻结结算核验。

### step-07导航补充复测通过

Date: 2026-09-07
Step: step-07
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-navigation.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 读取当前workflow可选文档开关；1440x1000与390x844五视图切换。
Passed: 原型、说明、业务、时序、关联系统入口通过横向导航可触达；宿主不跳转、hash和选中项一致，iframe无重复导航。
Failed: none
Evidence: console: 0 errors; network: 0 failures; 当前本地页面实测两尺寸，所有已批准视图正确加载。
Result: pass
Consecutive Failures: 0
Next Action: 完成S7并进入S8。

### step-07导航补充：证据沙箱修正

Date: 2026-09-07
Step: step-07
Scope: step
Local URL / File: /tmp/recharge-review-navigation.js; js/delivery-nav.js
Tool: prototype-verifier / playwright-cli
Command / Check: 桌面和移动端五视图切换。
Passed: 首轮桌面四嵌入页切换、选中态与无重复导航断言。
Failed: 回宿主的脚本断言使用了证据沙箱不存在的URL全局对象。
Evidence: 改为浏览器page.evaluate读取location.hash后完整重测；应用未报告运行异常。
Result: fail
Consecutive Failures: 1
Next Action: 完整重跑导航脚本。

### S8预检准备与S7收尾复测

- 初次S8预检未通过：验收表仍为planned；验证器将errors空数组文字误识为失败；旧导航缺少本轮可选交付配置读取。此为预检，尚未开始全局业务验收。
- 已按S7步骤证据逐条回填映射，并改为控制台/资源明确零计数，保留真实失败记录；导航按S6补充拆分接入当前已批准开关，不更改启动规划和业务规则。
- 新增极大时長校验的Node首次因CommonJS未导出Mock造成脚本初始化失败，改用浏览器同等全局VM加载后通过；超大输入返回明确校验错误，不崩溃写账。
- 共享服务及概览补充后，完整重跑step-02和step-03浏览器脚本通过；页面错误0、失败资源0。接下来独立复测导航并再次进行S8预检。

### step-07：时序及关联系统独立核验

Date: 2026-09-07
Step: step-07
Scope: step
Local URL / File: http://127.0.0.1:8876/flowcharts/sequence-interaction.html; /tmp/recharge-review-step07.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 来源meta、消息与参与者、缩放、嵌入关联系统展示。
Passed: 28参与者、194消息、14原始SVG，来源匹配；当前宿主内切换、hash一致、无重复导航、无远程iframe，保留not_required和无历史兼容边界。
Failed: none
Evidence: console: 0 errors; network: 0 failures;；/tmp/recharge-review-step07-sequence.png；原件各7场景双渲染，未修改冻结基线。
Result: pass
Consecutive Failures: 0
Next Action: S7汇总与S8全局验证。

### step-06：业务图集复用核验

Date: 2026-09-07
Step: step-06
Scope: step
Local URL / File: http://127.0.0.1:8876/flowcharts/business-process.html; /tmp/recharge-review-step06.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: publish-diagrams、verify基线；浏览器检查来源语义、缩放及适应宽度。
Passed: baseline/fingerprint与manifest匹配，14泳道、135节点、133边，22个原始SVG版本；放大及适应宽度可用。
Failed: none
Evidence: console: 0 errors; network: 0 failures;；/tmp/recharge-review-step06-flow.png 已检查，冻结HTML原件+溯源适配，未重绘。图文实质仍采用用户已手工确认的上游图集；此处验证发布和交互。
Result: pass
Consecutive Failures: 0
Next Action: step-07

### step-06：首次证据脚本定位失败

Date: 2026-09-07
Step: step-06
Scope: step
Local URL / File: /tmp/recharge-review-step06.js; flowcharts/business-process.html
Tool: prototype-verifier / playwright-cli / systematic-debugging
Command / Check: 来源、语义和缩放。
Passed: 图页来源和语义数量断言。
Failed: 脚本按“放大”精确文本定位超时，未成功解析预期控件。
Evidence: 改用原图脚本已声明的data-diagram-action稳定属性；不修改图集正文或几何。
Result: fail
Consecutive Failures: 1
Next Action: 修正证据脚本后复测step-06。

### step-05：首页及当前租户使用情况

Date: 2026-09-07
Step: step-05
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-step05.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 浏览器完整脚本；1440x1000及390x844截图复核。
Passed: 渝发试用实际套餐、账户下拉、当前租户隔离、切账号清异步数据、超管及其他管理员直接访问拒绝、五列与合计176、日/任务空错重试、无任务非零异常、开始及结束边界跨页一致、窄屏不推宽整页。
Failed: none
Evidence: SC/SEQ-008 异步加载与错误分支；返回console: 0 errors; network: 0 failures;；/tmp/recharge-review-step05-{home,tasks,mobile-home,mobile-tasks}.png 已目视复核，时分完整、任务五列对齐，手机表格内部横向滚动。
Result: pass
Consecutive Failures: 0
Next Action: step-06

### step-04：四条件筛选复测通过

Date: 2026-09-07
Step: step-04
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-step04.js
Tool: prototype-verifier / playwright-cli / verification-before-completion
Command / Check: 修复后完整浏览器重跑，截图复核。
Passed: 名称/标记/服务状态/类型AND交集、总部独立条件、空结果0条、全部重置11条、失败保留条件且不伪造0、重试、服务变化重查、标记编辑不改分钟池。
Failed: none
Evidence: 返回console: 0 errors; network: 0 failures;；/tmp/recharge-review-step04-filters.png 结果1条与总数一致，筛选条件对齐。
Result: pass
Consecutive Failures: 0
Next Action: step-05

### step-04：筛选总数首次失败

Date: 2026-09-07
Step: step-04
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-step04.js
Tool: prototype-verifier / playwright-cli / systematic-debugging
Command / Check: 四条件AND组合浏览器检查。
Passed: 筛选行更新。
Failed: AND交集总数仍取全量11条。
Evidence: refreshTenantTable沿用旧全量总数；同时确认重置没有同步四个输入控件。改为共享筛选汇总，显式清空筛选控件后复跑。
Result: fail
Consecutive Failures: 1
Next Action: 修复并完整复测step-04。

### step-03：逻辑与布局复跑

Date: 2026-09-07 12:18 +08:00
Step: step-03
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-step03.js
Tool: prototype-verifier / playwright-cli / verification-before-completion / Node
Command / Check: JS语法与VM断言；完整重跑浏览器手工调整脚本，截图人工复核。
Passed: 四种方向对象、完整1470分钟及扣1天剩30分钟、未来区间精确归零、零跨度禁止重复、失败/冲突/未知结果核对、账号快照、11列表格、非超管拒绝；标题位置>=48px且全清隐藏旧天数。
Failed: none
Evidence: SC/SEQ-009/005 已落实；浏览器返回console: 0 errors; network: 0 failures;，/tmp/recharge-review-step03-adjustment.png 标题清晰，调整与区间预览对齐。Node另测幂等和未选对象/冻结保持。
Result: pass
Consecutive Failures: 0
Next Action: step-04

### step-03 布局复核首次失败

Date: 2026-09-07 12:17 +08:00
Step: step-03
Scope: step
Local URL / File: /tmp/recharge-review-step03-adjustment.png; assets/css/app.css
Tool: prototype-verifier / systematic-debugging / screenshot review
Command / Check: 核对1440x1000调整弹窗截图。
Passed: 浏览器全部逻辑断言，无pageerror/失败资源。
Failed: 弹窗标题与交付导航重叠；全清后旧输入量仍显示造成误读。
Evidence: 根因是调整弹窗未扣除48px交付导航；已补顶部及最大高度，全清时隐藏按天输入。属于S7布局/呈现问题，不修改业务事实。
Result: fail
Consecutive Failures: 1
Next Action: 复跑step-03并检查标题位置。

### step-02：充值日期与内部流水

Date: 2026-09-07 12:10 +08:00
Step: step-02
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; /tmp/recharge-review-step02.js
Tool: prototype-verifier / playwright-cli / verification-before-completion / Node
Command / Check: JS语法；VM 校验、提交与幂等断言；playwright-cli run-code --filename=/tmp/recharge-review-step02.js。
Passed: 试用0元500分钟30天、时分默认和手改保护、偏离校验、写入失败不改账、冲突重预览、未知核对后回显原流水、双击只入账一次、话费包只读结束及手改值保护；账号快照及旧数据缺失兜底。
Failed: none
Evidence: SC/SEQ-002/003/005/010 提交顺序和异常分支已实测；Node验证商用包/试用白名单、负数和零、重复业务、跨账号和账号快照；浏览器1440x1000，无pageerror和HTTP>=400。表单截图 /tmp/recharge-review-step02-form.png 已检查；旧正式标注尚未按新字段回写，不作为新规则标注完成。
Result: pass
Consecutive Failures: 0
Next Action: step-03

### step-01：统一业务时钟与准入

Date: 2026-09-07 12:00 +08:00
Step: step-01
Scope: step
Local URL / File: http://127.0.0.1:8876/index.html; js/components/recharge-service.js; js/pages/sys-tenant.js; mock/data.js
Tool: prototype-verifier / verification-before-completion / playwright-cli / Node
Command / Check: node --check 与 VM 17 项断言；浏览器 open、eval、console、requests。
Passed: 北京时间解析、非法日期拒绝、开始包含结束不含、未来零区间过期优先；待生效准入禁止；计量公式及过期后的存量任务结算、幂等回调保持。
Failed: none
Evidence: 浏览器 serviceLoaded=true、status=pending、newCallAllowed=false，格式2026-09-07 10:20；console Errors=0 Warnings=0。当前项目脚本成功加载；对应 SC/SEQ-002/008/009 状态基础验证。页面起止显示在后续步骤接线。
Result: pass
Consecutive Failures: 0
Next Action: step-02

### 启动准备：初始化后旧资源恢复（非业务步骤验收）

- 现象：begin-iteration 已生成新 S0 控制状态，但默认底座清理删除 docs/interaction.html 并剥离 48 个旧 data-anno 锚点，资源检查报告旧功能说明的入口失效；恢复说明入口后，进一步发现其历史提示词链接缺失。
- 分类：项目结构/资源路径；根因是通用新底座清理策略与本项目“保留完整旧文档和标注”的明确要求不一致，并非冻结业务规则问题。
- 处理：从 .loop-history/pre-recharge-review-thKbqTFk/prototype-before-iteration.tar.gz 原样恢复业务资产、说明入口、标注数据及运行时、旧锚点和交付导航；恢复两份历史标注文档仅用于旧说明中的链接，不能作为本轮标注来源或验收通过证据。旧控制状态留在 .loop-history/iterations/20260907-113328-v0.2.0。
- 复查：36 个业务文件与备份逐字节一致；本地资源引用错误为 0；相关 JS 语法检查通过。未生成新的正式标注，也未修改冻结需求图集。
- 本轮功能修改与浏览器验收仍未开始；当前等待 S2 对启动规划的明确批准。此记录不替代 S7 单步或 S8 全局验证。
- 用户专项验证记录（2026-09-08）：新建租户

  - 范围：用户要求的存量新建功能专项浏览器检查；不是S7新实现验收或S8全局门禁，不推进workflow、不继承旧pass。
  - URL：http://127.0.0.1:8876/index.html；租户管理；独立测试页，实际截图1280×720。
  - 技能/工具：prototype-verifier、playwright-cli支持尝试、verification-before-completion、systematic-debugging；CLI会话启动后未保持连接，后续证据使用CUA应用内浏览器AX、DOM、真实控件操作及截图。环境问题不计为业务失败。
  - 正常路径：超管创建“验证租户-试用总部-0908”和“验证租户-商用门店-0908”，分别保存启用/禁用；成功提示，列表总数11→12→13，名称/类型/标记/描述/状态回显正确。编辑打开商用记录，门店/商用/禁用选中正确，取消未改记录。
  - 初始权益：新租户均未开通、无有效期、可用与冻结均0分钟。试用充值入口仅试用套餐，默认0元/30天/500分钟；商用入口显示标准版和话费包。仅打开核对，未提交任何充值。
  - 校验：空名称、纯空格名称提示“请输入租户名称”；重名提示“租户名称已存在，请重新输入”，均留在表单、不新增。正常键盘连续输入51字符时实际长度50；取消后行数保持不变。
  - 权限：切换其他管理员、渝兴租户用户后，“+ 新建”按钮均不存在；仅验证可见入口，未声称生产鉴权或直接提交攻击测试已覆盖。菜单、编辑删除仍可见是已披露的演示限制，本次不扩大验证或修改范围。
  - 失败项：边界自动化fill将名称设为51字（DOM value.length=51、maxLength=50）后，点击确定仍创建成功，总数13→14；普通键盘输入不能达到该值，必须区分自动化边界与常规输入体验。描述同样仅有maxlength属性，未单独提交超长描述，不冒称已复现该提交结果。
  - 定位：js/pages/sys-tenant.js:2570的submitTenantFormModal只复核非空及重名，没有名称/描述长度复核；页面maxlength=50不是提交层校验。分类：页面实现的防御性校验缺口；检查点tenant-create-submit-length首次失败1次，未自动修复或重复重试。
  - 视觉：新建弹窗标题、商用/试用标签及选项在1280×720截图中无换行错位，确认/取消可见可用。
  - Console：测试中浏览器warn/error记录为空；页面和相关资源成功呈现。未提供完整网络请求账本，不宣称全站零404。
  - 清理：独立页刷新后恢复总计11条，测试名称匹配0条；随后关闭独立页。只操作本地Mock，不写生产，不保存账号/密码，不修改业务代码。
  - 结论：正常创建路径通过；专项整体存在1项防御性校验缺口，不能标为全部通过。建议获准修复后补名称/描述提交长度校验并重新验证。本次只记录验证结论，不推进阶段。


## 2026-09-10 厚朴任务详情字段调整
- 范围：本次截图字段调整（独立小改动）。
- node --check 检查 scene-list.js、mock/data.js：通过。
- 使用当前详情渲染函数与 Mock 数据检查任务 24/25/26：七个移除字段均不再渲染，六个保留/新增字段均存在，禁呼时间空值展示“未设置”：通过。
- 检查非空禁呼时间及 HTML 转义：通过。
- 浏览器视觉检查未执行：当前会话浏览器连接失败，电脑操作权限未授予；不声明全局原型验证通过。

## 2026-12-03 阿里 AI 外呼定时任务专项实测

在 1440 × 900 的 Chromium 独立会话中从首页进入外呼列表。Playwright CLI 通过可见控件创建任务、填写场景、导入 JSON 和启停。以 Asia/Shanghai 的真实浏览器时钟等待计划时间，由 DOM 变化记录页面首次显示「进行中」的时刻。入口为 http://127.0.0.1:48736/index.html。任务、批次和号码使用本地演示数据。

初测计划在 09:08:00 启动，09:08:00.007 观察到弹窗和卡片都变为「进行中」。测试同时复现了错误 TaskId 仍能保存、重开场景后两家租户和导入方式丢失选中状态、运行中关联场景仍能打开删除确认的问题。按场景名查询仍返回全部 16 行，重置后平台仍有选中值，顶部导航拦住了场景抽屉的关闭按钮。

### 修复后从创建到恢复

| 操作 | 浏览器观察 |
| --- | --- |
| 创建 | 过去的启动时间被拒绝。定时任务「阿里定时回访」获得 ALI-DEMO-T28，计划启动时间为 2026-12-03 09:15:00。 |
| 关联场景 | 输入 ALI-DEMO-T99999 后留在表单，行数未增加。改为真实创建的演示 TaskId，保存「渝发"N7"试驾回访」并用名称、类别、平台筛出唯一记录。编辑回显同一 TaskId、两家租户和「手动导入」，右上角关闭可点击。 |
| 导入 | 从该场景行打开「管理任务」。混有空记录的名单和 1001 条的批次均被拒绝，计数保持 0。成功导入两条后回显批次 2；只读核对该批次的 TaskId、JSON 类型、两条 outId 和分机号均与输入一致。 |
| 到点前 | 09:14:59.351，仍为「等待定时启动」，手动启动按钮禁用，已导入 2 条。 |
| 到点后 | 09:15:00.004，业务场景页上打开的任务弹窗自动变为「进行中」，出现暂停按钮，原筛选仍只返回一行。运行中场景同时锁定编辑，点击删除显示「有进行中的任务无法删除」。 |
| 暂停和恢复 | 从场景页暂停，外呼列表按关联场景名、平台和已暂停状态只找到该任务。恢复后它移出已暂停结果。重置后卡片显示进行中，已分配 2、待呼叫 2、已呼叫 0，原导入批次仍只有一个。 |
| 对照 | 另一立即启动任务 ALI-DEMO-T27 保持手动暂停且仅有自己的 1 条记录。一知已有任务仍能从「查看」进入详情。 |

### 跨启动时刻提交

另开两个临时页面，各自在等待状态进入场景编辑及删除确认。09:18:00 到点后再点击提交，旧编辑被拦截，旧删除确认被拒绝，原记录完整。暂停后重新编辑可以保存，新名称出现在任务关联信息中，并可再次启动。

本次专项通过。上述浏览器复验期间未记录页面异常、控制台错误、失败请求或 HTTP 4xx/5xx。浏览器真实运行的是本地原型；刷新后演示数据重置。
