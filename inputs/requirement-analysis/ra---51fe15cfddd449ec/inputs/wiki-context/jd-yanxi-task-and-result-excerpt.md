# 京东言犀任务与结果接口专题摘录

源页 `wiki/概念对齐/京东言犀任务与结果接口.md`，更新于 2026-12-10，源页 SHA-256 为 `a440d3aef96c8f87d71cc0996c297faba85f6017794d4fc9f16bb8e138daad3e`。

以下摘录用于本次京东演示的任务关联、名单提交、状态和通话结果、补查。接口字段以登记的官方文档存档复核。

<!-- 原页第 111 至 217 行 -->
### 外呼结果明细回调

结果按通话结束触发。请求根对象包含 `state`、`code`、`result`、`data`，`data` 是结果对象。接收方成功确认后不重推，其他响应会触发重发。本章节未给重发次数、间隔、超时或去重键。接收端按开发引导进行重复过滤，缺失结果可用滚动查询补充。

| 路径 | 类型 | 必传 | 说明 |
|---|---|---|---|
| `data.botId` | Long | 是 | 机器人ID |
| `data.cid` | Long | 是 | 话术模板ID |
| `data.jobId` | Integer | 是 | 任务ID |
| `data.userName` | String | 是 | 姓名多轮外呼回调时，若需要Pin信息，可在入参时将pin放在【姓名】中，建议加密处理（加密方式需提前与言犀约定）。 |
| `data.phone` | String | 是 | 手机号码 |
| `data.callStatus` | Integer | 是 | 通话状态：表示本次通话触达用户的状态（详见：通话状态） |
| `data.callDuration` | Long | 否 | 通话时长（单位：秒） |
| `data.dialogCount` | Integer | 否 | 对话轮次 |
| `data.lastCallTime` | String | 否 | 最后通话时间，yyyy-MM-dd HH:mm:ss格式 |
| `data.sid` | String | 是 | session id |
| `data.intentLabels` | String | 否 | 意图标签列表,逗号分隔 |
| `data.hangNodeName` | String | 否 | 挂断节点 |
| `data.redialTimes` | Integer | 是 | 重拨次数（当前任务中，当通会话当前用户） |
| `data.knowledgeDetails` | String | 否 | 触发知识点（["默认知识-检测结果时间"]） |
| `data.sendSms` | Boolean | 否 | 是否触发短信（false-否 true-是） |
| `data.jobPhoneCalls` | List | 是 | 外呼时使用的虚拟号码或线路对应的外显号码 |
| `data.startTime` | String | 是 | 外呼开始时间 ：yyyy-MM-dd HH-mm-ss |
| `data.answerTime` | String | 否 | 对话接通时间（客户接起电话的时间）：yyyy-MM-dd HH-mm-ss |
| `data.ringTime` | String | 否 | 振铃时间（黑名单，频控等实际未发起外呼的情况，该字段为空） |
| `data.jobName` | String | 是 | 该条明细所在任务ID对应的任务名称 |
| `data.jobType` | Integer | 是 | 该条明细所在任务对应的测试/正式任务属性（0-测试 1-正式） |
| `data.customerVariables` | JSONObject | 否 | 客户属性 |
| `data.audioPath` | String | 否 | 录音地址，默认不返回；如有需要请联系产品经理 |
| `data.chatText` | String | 否 | 对话内容，默认不返回；如有需要请联系产品经理 |
| `data.onFinalTaskStatus` | Boolean | 否 | 对外呼明细执行结果进一步解析，确认当前明细回传是否为最终状态，默认不返回；如有需要请联系产品经理 |
| `data.otherLabels` | String | 否 | 除意向标签组外的其他标签列表，如有需要请联系产品经理 |

接收响应表列 `code` 与 `message`，均为字符串。通用应答示例另出现 `data`、`result` 和 `state`，它们在本章节的接收响应表中未列。回调载荷示例含表外字段 `manual`，并缺少表列必传 `startTime`。以表格记录必传性，联调确认实际载荷。表中 `startTime` 和 `answerTime` 的格式分隔符写为连字符，示例 `answerTime` 使用冒号，时区、时间格式和兼容性待核对。

`audioPath`、`chatText`、`onFinalTaskStatus` 默认不返回，需按供应商配置。通话时长单位为秒，`intentLabels` 是逗号分隔的字符串。`callStatus` 是整数，页面指向通话状态附录。实际客户内容按需接入。

### 外呼任务明细数据滚动查询

首轮 `startIndex` 默认 0，下一轮使用响应 `data.nextStartIndex`。查询未呼数据用 `noOutbound=true`，默认查询已呼数据。仅在查询已呼数据时使用 `statusList`。表格将 `noOutbound` 标为字符串，本页不把它改写成布尔类型。若业务使用加密号码，号码筛选也传相应密文。文档未声明游标终止标记、稳定排序或保留期限。

#### 请求字段（含嵌套 11 行）

| 字段路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `caller` | string | 是 | 系统参数，开发者账号 |
| `sign` | string | 是 | 系统参数，签名 |
| `tenantId` | string | 是 | 系统参数，受开发者账号管理的操作租户数据的租户id |
| `params` | string | 是 | 业务参数 |
| `params.botId` | long | 是 | 应用/机器人id |
| `params.jobId` | integer | 是 | 任务id |
| `params.statusList` | array | 否 | 已呼数据通话状态，在 noOutbound为false时生效 |
| `params.phones` | array | 否 | 查询指定外呼电话号码明细，如果使用了号码加密，查询时需要传入加密后的字符串 |
| `params.noOutbound` | string | 否 | true查询未呼数据，false查询已 呼数据，默认false |
| `params.startIndex` | long | 否 | 查询起点，默认0 |
| `params.limit` | integer | 否 | 单次滚动查询数量，最大100 |

#### 响应字段（含嵌套 32 行）

| 字段路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `code` | string | 是 | 返回报文状态“10000”表示成功， 其它为失败 |
| `data` | object | 否 | 查询结果 |
| `data.botId` | long | 是 | 应用/机器人id |
| `data.contextId` | long | 是 | 任务话术id |
| `data.nextStartIndex` | long | 是 | 下一次查询id起点，作为下次滚动查询的startIndex |
| `data.jobDetails` | array | 否 | 明细信息集合 |
| `data.jobDetails[].tenantId` | long | 是 | 租户id |
| `data.jobDetails[].botId` | long | 是 | 机器人id |
| `data.jobDetails[].jobId` | integer | 是 | 任务ID |
| `data.jobDetails[].execStatus` | string | 是 | 话单执行状态，枚举： READY("ready","待呼叫"), WAITING("waiting","队列中"), RUNNING("running","执行中"), FINISHED("finished","已完成"), FAILED("failed", "失败"), TIMEOUT("timeout", "超时"), REDIAL("redial", "重拨"); |
| `data.jobDetails[].customerName` | string | 是 | 客户信息 |
| `data.jobDetails[].customerPhone` | string | 是 | 客户电话号码，如果上传号码已加密，此处将输出密文 |
| `data.jobDetails[].customerVariables` | object | 否 | 客户变量，如果未设置则为空 |
| `data.jobDetails[].customerPhoneStatus` | string | 是 | 客户电话拨打状态枚举，枚举值见电话系统状态枚举列表 |
| `data.jobDetails[].duration` | string | 是 | 通话时长（秒） |
| `data.jobDetails[].chatTurnCount` | string | 是 | 对话轮次 |
| `data.jobDetails[].beginTime` | string | 否 | 会话拨打时间。重播的第一次拨打也会触发回调；若进行重播，取最后一次外呼作为最终外呼即可。 |
| `data.jobDetails[].endTime` | string | 否 | 会话挂断时间 |
| `data.jobDetails[].hangupNode` | string | 是 | 挂断节点 |
| `data.jobDetails[].sessionId` | string | 是 | 该会话的唯一标示 |
| `data.jobDetails[].redialTimes` | integer | 是 | 重拨次数，未重拨则为0 |
| `data.jobDetails[].latestCallTime` | string | 是 | 最近的通话时间 |
| `data.jobDetails[].intentLabels` | array | 否 | 意图标签列表，如果对话未命中任何意向标签或答案标签则未空 |
| `data.jobDetails[].intentLabels[].intentName` | string | 是 | 意向标签名称 |
| `data.jobDetails[].intentLabels[].intentType` | string | 是 | 意向标签类型 Component：规则标签 Normal：答案标签 |
| `data.jobDetails[].intentLabels[].uniqueString` | string | 否 | 意向标签名称+类型聚合字段 |
| `data.jobDetails[].triggeredKnowledge` | array | 否 | 触发的知识点，未触发则为空 |
| `data.jobDetails[].turnedManual` | boolean | 是 | 是否转人工 |
| `data.jobDetails[].chatText` | string | 否 | 通话明细，本字段默认不返回，如果需要，请联系言犀平台运营进行配置 |
| `data.jobDetails[].audioPath` | string | 否 | 录音地址，本字段默认不返回，如果需要，请联系言犀平台运营进行配置 |
| `message` | string | 是 | 返回结果描述信息 |
| `state` | string | 是 | 业务处理状态： 1:业务处理成功， 0:业务处理失败 |

查询表把外层 `tenantId` 和响应 `state` 标为字符串，示例分别传整数。保留正式定义和例值类型差异。查询请求示例还含业务 `params.userPin`，请求字段表未列其类型或必填性。查询页列 3 项错误码 `D001`、`D002`、`D003`。

### 对接时需要核对的字段对应

| 业务内容 | 结果明细回调 | 滚动查询 |
|---|---|---|
| 会话标识 | `sid` String | `sessionId` string |
| 电话状态 | `callStatus` Integer | `customerPhoneStatus` string |
| 通话时长、轮次 | `callDuration` Long 秒、`dialogCount` Integer | `duration` string 秒、`chatTurnCount` string |
| 意向标签 | `intentLabels` 逗号分隔 String | `intentLabels[]`，元素含 `intentName`、`intentType`、可选 `uniqueString` |
| 录音和转写 | `audioPath`、`chatText` 按需开通 | 同名字段按需开通 |

以上是文档字段对照。跨回调和查询的会话 ID 一致性、重拨事件去重、录音时效与回调鉴权留待生产配置和联调校验。

<!-- 原页第 229 至 274 行 -->
#### 任务客户名单追加

单次最多 500 人，超出拆分。同一任务的号码不可重复。对象 `params` 必填 `userPin`、`jobId`、`customers`，每条客户必填 `name`、`phone`。自定义 `variable` 可出现在话术中，查询及回调会原样回传。

`async=true` 启用异步。省略或填 false 时同步。异步时可选填 `callbackUrl` 接收名单追加结果；它对应回调合集第Ⅵ节，本小节登记的任务状态回调来自第Ⅲ节。`appendAction=0` 或省略时按平台控制，1 在任务未暂停时启动，2 强制启动。编排启动步骤时需考虑追加动作已触发启动的情况。

| 字段路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `caller` | string | 是 | 调用时的开发者账号 |
| `sign` | string | 是 | 签名值，对请求参数进行签名，如果请求体为空，则对空串""进行签名 |
| `tenantId` | string | 是 | 开发者账号对应的租户ID |
| `params` | object | 是 | 业务参数 |
| `params.userPin` | string | 是 | 有该机器人权限的言犀用户名 |
| `params.jobId` | integer | 是 | Job任务id |
| `params.customers` | array | 是 | 客户列表,单次请求最大值为500,超过需要拆分 |
| `params.customers[].name` | string | 是 | 客户名称 |
| `params.customers[].phone` | string | 是 | 客户号码，同一个任务名单中的客户号码不能重复 |
| `params.customers[].variable` | object | 否 | 客户变量，调用方自定义参数，用于描述客户相关属性，可以在话术模板中充当播报变量，在查询接口及回调接口客户数据中会原样回传 |
| `params.appendAction` | integer | 否 | 名单追加后任务的处理逻辑设置，默认值0 0-任务侧按平台方式控制任务状态 1-追加后判断任务的状态是否为暂停，如果不是暂停，则启动任务 2-追加后强制启动任务 |
| `params.async` | boolean | 否 | 是否进行异步追加，如果为true则异步追加名单，false或为空则同步处理，高于100QPS建议使用异步模式 |
| `params.callbackUrl` | string | 否 | 回调地址，启用异步处理时生效，将名单追加的结果异步回调给追加功能使用方 |

| 字段路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `code` | string | 是 | 返回报文状态码-10000表示成功，其它为失败 |
| `data` | object | 是 | 返回结果数据 duplicateList：重复名单列表 invalidList:异常名单，包含重复名单和其他格式异常的名单 |
| `data.jobId` | integer | 是 | 追加名单的任务ID |
| `data.total` | integer | 是 | 追加的名单总数 |
| `data.successfulCount` | integer | 是 | 追加名单成功数量 |
| `data.invalidCount` | integer | 是 | 追加名单失败数量 |
| `data.invalidFile` | string | 否 | 错误数据对应的下载文件地址 |
| `data.invalidList` | array | 否 | 错误的名单列表 |
| `data.invalidList[].name` | string | 是 | 异常客户名称，和传入数据一致 |
| `data.invalidList[].phone` | string | 是 | 追加的异常客户的电话号码，和传入数据一致 |
| `data.invalidList[].errorMsg` | string | 否 | 错误提示信息，duplicateList中仅会提示联系方式已存在的重复数据 |
| `data.duplicateList` | array | 否 | 重复名单列表 |
| `data.duplicateList[].name` | string | 是 | 异常客户名称，和传入数据一致 |
| `data.duplicateList[].phone` | string | 是 | 追加的异常客户的电话号码，和传入数据一致 |
| `data.duplicateList[].errorMsg` | string | 否 | 错误提示信息，duplicateList中仅会提示联系方式已存在的重复数据 |
| `data.errorMsg` | string | 否 | 错误提示信息 |
| `data.callbackUrl` | string | 是 | 追加名单的回调url地址 |
| `message` | string | 否 | 返回结果描述信息追加导入客户异常 |
| `state` | integer | 是 | 业务处理状态： 1-有效的业务处理成功，0-业务处理失败 |

正式表列 `data.duplicateList`，成功样例写为 `duplicaList`，异常样例写为 `dumplicateList`。两个响应例也未出现表中必填的 `data.callbackUrl` 与 `data.jobId`。异常名单 `invalidList` 包含重复及格式错误数据，不能和重复名单直接相加。实际返回拼写、同步与异步的字段差异待核对。此页 8 项错误码保留原表。


<!-- 原页第 295 至 324 行 -->
#### 任务状态变更回调

API 与运营平台操作产生的任务状态变化均可触发。回调列明 `waiting` 队列中、`running` 执行中、`paused` 暂停中、`finished` 已完成、`stopped` 已结束。第Ⅲ节以暂停任务超过 15 天无变化后自动结束为 `stopped` 的说明，其他转移条件须按对应调度接口核对。

| 外层字段 | 类型 | 含义 |
|---|---|---|
| `state` | String | 成功失败的标识，SUCCESS 代表成功 |
| `code` | String | 返回结果码，10000 代表成功 |
| `result` | String | 异常的描述 |
| `data` | JSON | 返回数据对象的toJSON |

| 字段路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `data.jobType` | Integer | 是 | 任务类型（0-测试 1-正式） |
| `data.tenantId` | long | 是 | 租户ID |
| `data.botId` | long | 是 | 机器人ID |
| `data.contextId` | long | 是 | 话术模板ID |
| `data.jobId` | long | 是 | 任务ID |
| `data.jobName` | string | 是 | 任务名称 |
| `data.status` | string | 是 | 任务状态: waiting 队列中, running 执行中, finished 已完成, paused 暂停中，stopped：已结束 |
| `data.beginTime` | long | 否 | 任务开始时间 |
| `data.endTime` | long | 否 | 任务结束时间 |
| `data.createTime` | long | 是 | 任务创建时间 |
| `data.totalTaskNum` | Integer | 是 | 拨打号码总数 |
| `data.calledTaskNum` | Integer | 否 | 已经拨打的数量 |
| `data.pendingTaskNum` | Integer | 否 | 待拨打的数量 |
| `data.connectedTaskNum` | Integer | 否 | 接通数量 |

无应答或应答非 10000 时，原文写间隔 1 秒重试，单条最多回调 3 次。失败后使用查询接口补偿。文档未说明 3 次是否含首次，以及验签、事件 ID、去重键和乱序处理。正文时间字段为 long，成功例 `beginTime` 为字符串，时间单位未在表中明确。异常例中 `code="-10"` 和 `state="SUCCESS"` 同时出现，接收侧要区分回调业务体中的 `code` 与自己的接收应答。


<!-- 原页第 368 至 368 行 -->
| 结束 | 结束后无法再次追加名单或启动。状态字典将 `stopped` 标为已结束。 | 结束摘要与 `D1803` 在 `finished` 是否允许结束上矛盾。回调原文的 `stopped` 示例描述自动结束，手动结束的具体通知规则未列。 |

<!-- 原页第 512 至 577 行 -->
#### 外呼任务列表查询

页码 `currentPage` 默认 1，`pageSize` 默认 10、最大 100。两个字段在请求表中均为 string。可按任务 ID、任务类型、状态和时间段筛选。返回页码和页大小在表中为 long，同时列 `totalCount`、`nextPage` 等。表中字段位于 `data`，成功例在 `data.page` 下包装分页对象和 `result`，并额外出现 `pageCount`。分页程序应在联调时核对实际层级、末页和空页取值。

列表正式请求表和请求例未列 `params.userPin`，但 `D1501` 错误码引用了它，是否必传待核对。请求例另含内层 `tenantId`，正式表只在外层定义。列表结果例中若干 ID 为整数，字段表写 string，两处证据均保留。该页共 5 项错误码。

##### 正式请求字段（12 项）

| 字段路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `caller` | string | 是 | 系统参数，开发者账号 |
| `sign` | string | 是 | 系统参数，签名 |
| `tenantId` | string | 是 | 系统参数，受开发者账号管理的操作租户数据的租户id |
| `params` | string | 是 | 业务参数 |
| `params.botId` | integer | 是 | 机器人id，需要与tenantId对应 |
| `params.jobIds` | array | 否 | 任务ID列表List<Integer> |
| `params.jobType` | integer | 否 | 任务类型（0:测试 1:正式) |
| `params.status` | string | 否 | 任务状态 示例： failed, 创建失败 waiting: 队列中， running: 执行中, finished: 已完成, paused: 暂停中 canceled: 已取消 stopped: 已结束 |
| `params.startTime` | string | 否 | 查询时间段-开始时间.格式：yyyy-MM-dd HH:mm:ss |
| `params.endTime` | string | 否 | 查询时间段-结束时间，格式：yyyy-MM-dd HH:mm:ss |
| `params.currentPage` | string | 否 | 开始页码,默认1 |
| `params.pageSize` | string | 否 | 每页面数量，默认10，最大不超过100 |

##### 正式响应字段（38 项）

| 字段路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `code` | string | 是 | 返回报文状态码“10000”表示成功，其它为失 败。详见后文“错误码示例” |
| `data` | object | 否 | 分页任务列表信息 |
| `data.result` | array | 否 | 任务信息列表 |
| `data.result[].jobName` | string | 是 | 任务名称 |
| `data.result[].jobId` | string | 是 | 任务id |
| `data.result[].tenantId` | string | 是 | 租户id |
| `data.result[].botId` | string | 是 | 应用/机器人id |
| `data.result[].contextId` | string | 是 | 话术id |
| `data.result[].jobType` | integer | 否 | 任务类型 ,空:默认正式任务 0:测试 1:正式 |
| `data.result[].startupMode` | string | 是 | 任务启动模式 示例： Manual -手动 Timing-定时 Repeat-循环 |
| `data.result[].dialTimeStyle` | string | 是 | 拨打时段限制方式 示例： Simple:简易模式 Workday:工作日模式 Custom:自定义模式 |
| `data.result[].status` | string | 是 | 任务状态 示例: failed, 创建失败 waiting, 队列中 running, 执行中 finished, 已完成 paused, 暂停中 canceled, 已取消 stopped, 已结束 |
| `data.result[].lineId` | string | 是 | 线路ID |
| `data.result[].concurrentNumber` | string | 是 | 线路并发数 |
| `data.result[].redialStatus` | string | 否 | 重呼开关 0-关闭 1-打开 |
| `data.result[].redialTimes` | string | 是 | 重拨次数 |
| `data.result[].redialInterval` | string | 否 | 重拨间隔（分钟） |
| `data.result[].redialReason` | string | 否 | 重拨原因 示例： NeedRedial，意向标签-需重拨； Closed: 关机； Busy: 占线； Missed: 未接/无人接听； Stopped: 停机； Unavailabe: 无法接通； Dead: 空号； ConcurrentCallLoss: 并发呼损； NoAvailableLine: 无可用线路； Reject: 拒接； CallLimit: 呼叫受限； CallerArrears: 主叫欠费； OutboundFail: 外呼失败； Intercepted: 呼出拦截 |
| `data.result[].description` | string | 否 | 任务描述 |
| `data.result[].execBeginTime` | long | 否 | 任务开始时间，任务实际执行的开始时间 |
| `data.result[].execEndTime` | long | 否 | 任务结束时间，任务实际执行的结束时间 |
| `data.result[].createdUserPin` | string | 否 | 任务创建用户 |
| `data.result[].createdTime` | string | 是 | 任务创建时间 |
| `data.result[].updatedUserPin` | string | 否 | 任务修改用户 |
| `data.result[].updatedTime` | string | 否 | 任务修改时间 |
| `data.result[].sendSmsStatus` | string | 是 | 短信发送设置 0-关闭 1-普通挂机短信：未接通、已接通 2-高级挂机短信：接通与意向的组合 条件 |
| `data.result[].blackListStatus` | string | 是 | 黑名单开关 0-关闭 1-打开 |
| `data.currentPage` | long | 是 | 当前页页码 |
| `data.pageSize` | long | 是 | 页面大小 |
| `data.totalCount` | long | 是 | 总数据量 |
| `data.startIndex` | long | 否 | 开始索引 |
| `data.previousPage` | long | 否 | 上一页的页码 |
| `data.firstPage` | boolean | 否 | 是否是首页 |
| `data.lastPage` | boolean | 否 | 是否是最后一页 |
| `data.endIndex` | long | 是 | 结束索引 |
| `data.nextPage` | long | 是 | 下一页页码 |
| `message` | string | 是 | 返回结果描述信息 |
| `state` | integer | 是 | 业务处理状态： 1-有效的业务处理成功，0-业务处理失败 |


<!-- 原页第 868 至 890 行 -->
#### 京东通话状态枚举

附录列出 17 个数字状态，其中 10 个在「是否涉及重拨」原列标为“是”。空白表示表未标记。下列通话码用于核对京东话单和通话结果回调，任务调度状态与 DCC 统一状态需各按自己的字典处理。

| 编号 | 原表类别 | 原表名称 | 涉及重拨 | 含义 |
|---|---|---|---|---|
| `5` | 已接通 | 已接听 | 源表留空 | 真人或手机助手接听均计入。 |
| `9` | 未接通 | 无人接听 | 是 | 无有效接听，文档将语音留言场景也列入说明。 |
| `8` | 未接通 | 占线 | 是 | 通话中、拒接或黑名单等可呈现占线。 |
| `7` | 未接通 | 关机 | 是 | 手机关机。 |
| `11` | 未接通 | 停机 | 是 | 手机停机或服务暂停。 |
| `12` | 未接通 | 拒接 | 是 | 用户拒接。 |
| `6` | 未接通 | 空号 | 是 | 号码不存在、注销、未激活或已过期。 |
| `4` | 未接通 | 无法接通 | 是 | 文档列举信号、运营商排队、来电提醒及转接秘书台等情形。 |
| `1012` | 未接通 | 主叫欠费 | 是 | 原名称写主叫，原说明写目标手机，欠费主体待核对。 |
| `1013` | 未呼出 | 外呼失败 | 是 | 外呼在电话系统或线路侧失败，也可能无法判定失败原因。 |
| `1014` | 未呼出 | 并发呼损 | 是 | 地区、策略等限制导致的并发呼损。 |
| `1018` | 未呼出 | 防骚扰拦截 | 源表留空 | 言犀风控或防骚扰拦截。 |
| `1015` | 未呼出 | 黑名单 | 源表留空 | 言犀平台黑名单。 |
| `1011` | 未呼出 | 呼出拦截 | 源表留空 | 线路黑名单。 |
| `1016` | 未呼出 | 无可用线路 | 源表留空 | 系统找不到可用线路。 |
| `1017` | 未呼出 | 呼叫受限 | 源表留空 | 运营商或客户配置了呼入限制。 |
| `1` | 源表未列 | 待外呼 | 源表留空 | 未进调度池，尚未发起外呼。 |
