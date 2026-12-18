# 现有智能外呼中台原型取证

原型基准提交为 `bf04c7ba644c23eeb7bb26197ba6a2fe93383cc4`。取证来自当前工作区，包含已有工作区修改。
已导入基线为 `ra-智能外呼充值业务评审调整-1f8d50570fd1f220`，仅覆盖充值专题。京东演示按本项目新增专题独立分析。

| 原型位置 | 当前行为与复用点 |
|---|---|
| `js/nav.js:12`、`js/nav.js:19`、`js/nav.js:25` | 现有入口为「外呼列表」「通话记录」「业务场景」。 |
| `js/pages/sys-scene.js:1196` | 厚朴场景可输入任务 ID、查询并回显已有任务、校验重复关联。京东方案参考此交互。 |
| `js/pages/scene-list.js:931`、`js/pages/scene-list.js:1176` | 外呼详情已有手动导入与导入记录。当前按平台应用不同导入规则。 |
| `js/pages/scene-list.js:1412`、`js/pages/result-records.js:696` | 现有通话详情、通话列表和场景名称筛选可承载两轮结果。 |
| `mock/data.js` | 现有原型演示数据入口。 |

## 取证时的文件摘要

| 文件 | SHA-256 |
|---|---|
| `index.html` | `9ec3e4c848380aa40584f990d0a6e2b8e88a703fc71d942ea7603465636309fd` |
| `js/nav.js` | `2dd50fac4876820c18160a4d3c31e36036e51928de0ad9b40e40c13bf4526443` |
| `js/pages/sys-scene.js` | `b562f0d9fa5e1b131c284b2f0d267704441de490b2721722e685c60da2d1f870` |
| `js/pages/scene-list.js` | `ef00b4083dd584aeeabf3ef25b41f5ad1f6f973f77de7db0f3fd8a41a514cf22` |
| `js/pages/result-records.js` | `65e01cc75e09b2fb59c4f929b06444807f10db85fe2369c04d7156db26ad8767` |
| `mock/data.js` | `bd14882dde17d9eb7ef2eac8df6b8bed0bed5c29f23a3ac9820726281978c88d` |
| `config/requirement-analysis.json` | `58f8d37508cb6436d45b0d8751645ee291d5a3205860a547636774c469757222` |
