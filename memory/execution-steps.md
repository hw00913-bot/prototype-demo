# 京东言犀演示执行步骤

## 步骤 01：查询并保存京东任务关联

### 需求来源

FUNC-006、SC-012、SEQ-012、API-004、PAGE-008、ACTION-023、ACTION-024，FLD-080 至 FLD-084。

### 文件

- index.html
- mock/data.js
- mock/jd-yanxi.js
- js/components/jd-yanxi.js
- js/pages/sys-scene.js
- js/pages/scene-list.js

### Expected Change

create, update

### 工作

在现有抽屉接入京东账号、机器人、任务 ID 与查询回显，保存时再核对租户、机器人和任务的唯一关联。新建本地 Mock 文件以承载虚构账号及任务，组件保存跨页面共用的任务、场景和后续结果状态，避免和其他平台共用的固定样例混写。关联后可在外呼列表定位任务。

### 验收

AC-054、AC-055、AC-056。验证找不到的任务、错误归属、重复绑定、改输入后重查及两轮独立场景。

### 验证

检查页面入口、关联号、状态回显、拒绝原因和外呼列表归属。记录本地浏览器与语法证据。

### Verification Skill

prototype-verifier

### Browser Evidence Tool

playwright-cli when needed

### 依赖

S3 冻结输入。

### 失败处理

先核对 Mock 查询身份及任务键，从场景保存入口复现。

## 步骤 02：导入批次并接收模拟事件

### 需求来源

FUNC-007、FUNC-008、FUNC-009、FUNC-010、SC-013、SC-014、SEQ-013、SEQ-014、API-005 至 API-007、PAGE-009、ACTION-025、ACTION-026，FLD-085、FLD-087 至 FLD-091。

### 文件

- mock/jd-yanxi.js
- js/components/jd-yanxi.js
- js/pages/scene-list.js
- assets/css/app.css

### Expected Change

update

### 工作

复用手动导入与导入记录入口，按姓名、手机号生成校验及回执，按每请求最多 500 人追加。记录成功、重复和其他失败，异常重合行只计一次。模拟状态和首拨回调驱动待拨、任务进度及客户最新结果。按任务、会话归并，原任务保留重拨会话。已结束任务展示追加失败原因并可看历史批次。

### 验收

AC-057 至 AC-064。核对跨批去重、同号可分轮、已结束任务、归属异常、重复及乱序回调。

### 验证

用本地 CSV 走手动导入。检查批次、状态反馈、客户名单和任务范围。用模拟事件验证重复、乱序和错归属的结果。

### Verification Skill

prototype-verifier

### Browser Evidence Tool

playwright-cli when needed

### 依赖

step-01。

### 失败处理

按导入文件、每批回执、事件归属和会话状态定位最早失败处，修复后重验原路径。

## 步骤 03：同步漏收通话并回看两轮

### 需求来源

FUNC-011、FUNC-012、SC-015、SC-016、SEQ-015、SEQ-016、API-008、API-009、PAGE-009、PAGE-010、ACTION-027 至 ACTION-029，FLD-086 至 FLD-088、FLD-091 至 FLD-095。

### 文件

- mock/jd-yanxi.js
- js/components/jd-yanxi.js
- js/pages/scene-list.js
- js/pages/result-records.js

### Expected Change

update

### 工作

在任务详情同步结果，绑定发起时的任务，按模拟游标读取各页，用共同会话键归并，显示补入量与失败反馈。当前任务名单与通话记录复用归并后的数据。按场景筛选保留两轮可追溯记录。

### 验收

AC-065 至 AC-070。首轮补回漏收重拨后有两通，次轮保留一通。重同步或迟到回调保持会话唯一。同步失败保留已入账结果。

### 验证

在本地浏览器从任务详情同步，核对游标请求、每页长度、失败后重试及跨场景查询。检查详情中的任务号、场景、拨打时间和接听状态。

### Verification Skill

prototype-verifier

### Browser Evidence Tool

playwright-cli when needed

### 依赖

step-02。

### 失败处理

从当前任务的本地查询和通话结果定位，保持已有合法会话并修复最早失败步骤。

## 步骤 04：标明京东本地模拟依赖

### 需求来源

项目事实中的京东模拟系统、BR-038 与 AC-070。

### 文件

- related-systems/index.html

### Expected Change

update

### 工作

在现有关联系统入口用简洁文字展示京东负责后台创建、预置模拟任务和中台名单、回调及补查关系。

### 验收

从原型交付导航访问关联系统页，京东展示明确标记本地模拟。

### 验证

打开该入口检查关系说明及本地资源加载。

### Verification Skill

prototype-verifier

### Browser Evidence Tool

playwright-cli when needed

### 依赖

冻结的模拟边界。

### 失败处理

核对关联系统入口及现有统一导航链接。
