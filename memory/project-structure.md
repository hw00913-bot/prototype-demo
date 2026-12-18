# 项目结构摘要

## 可编辑业务文件清单

| 路径 | 类型 | 责任 | 本期边界 |
|---|---|---|---|
| `index.html` | 入口 | 按顺序加载数据、组件与页面 | 注册京东演示数据和本地组件 |
| `mock/data.js` | 数据 | 全局平台字典与现有演示数据 | 在平台字典登记京东言犀，保护其他供应商数据 |
| `mock/` | 数据 | 静态样例 | 允许新增京东虚构账号、任务与已确认的接口回数样例 |
| `js/components/` | 组件 | 跨页面状态和通用逻辑 | 允许增设京东任务关联、名单、回调、补查共用的本地演示组件 |
| `js/pages/sys-scene.js` | 页面 | 业务场景表单、已有任务查验与关联 | 承载 PAGE-008，复用原有表单与抽屉 |
| `js/pages/scene-list.js` | 页面 | 任务卡片、详情、名单与导入回执 | 承载 PAGE-009，保留其他平台分支 |
| `js/pages/result-records.js` | 页面 | 场景筛选、通话列表和详情 | 承载 PAGE-010，追加当前场景的仓储结果 |
| `assets/css/app.css` | 样式 | 当前桌面管理后台样式 | 必要时为京东区域补局部样式 |
| `related-systems/index.html` | 展示 | 关联系统 | 标明京东为本地模拟依赖 |

## 页面与入口

- `index.html` 是静态入口，当前项目用本地 HTTP 服务。
- `config/nav.json` 与 `js/nav.js` 提供导航。现有页面键为 `sys-scene`、`scene-list`、`result-records`。
- `js/pages/sys-scene.js` 的查询与保存场景交互可作为京东关联的复用结构。
- `js/pages/scene-list.js` 的「查看外呼」抽屉已有数据概览、呼叫名单和任务详情。
- `js/pages/result-records.js` 的通话记录列表已有场景筛选和详情。

## 公共组件与复用边界

`js/common.js` 提供结果提示和公共交互。现有阿里外呼与充值组件保留各自行为。京东数据归属、回调归并与补查在单一业务组件内维护，避免三个页面分别写同一通话。

## 数据与配置来源

`mock/data.js` 包含现有业务场景、平台、任务、通话和导入数据。新增京东样例置于 `mock/`，对照 `config/requirement-analysis.json` 指向的已校验包和 `memory/field-map.md`。生产接口配置由实际接入阶段另行核验。

## 可选交付与流程图位置

`docs/interaction.html` 保留底座的历史说明引用。旧标注证据已归档。当前 S2 开关按计划交付可点击原型。冻结交接入口保留 PAGE/SEQ/SC 和页面结构 HTML，业务流程与时序使用结构化事实。

## 不纳入实现/交付的目录

`tools/prototype-loop-orchestrator/` 与 `tools/` 为控制和验证工具。 `inputs/requirement-analysis/` 为只读冻结包。 `.loop-history/` 与 `requirement-analysis/` 保存历史轮次和上游需求。其他业务页面按相邻回归核对。
