# 系统时序接口核验矩阵

> 项目：智能外呼充值业务评审调整  
> 生成时间：2026-09-07T11:17:13+08:00  
> 本文档由结构化事实源自动汇编。

S4 先按业务场景核验接口；S5 再回填实际时序引用。关联时序为空不代表不需要接口。

| ID | 接口/事件 | 提供方 | 来源场景 | 关联时序 | 核验状态 | 认证 | 超时 | 幂等 | 限流 | 来源 |
|---|---|---|---|---|---|---|---|---|---|---|
| API-001 | D智链外部充值单读取与关联 | 本期不接入外部提供方 | SC-002、SC-003、SC-005、SC-009、SC-010 | — | not_required | — | — | — | — | inputs/source-index.json#SRC-021、inputs/source-index.json#SRC-024、inputs/source-index.json#SRC-025、inputs/source-index.json#SRC-030 |
| API-002 | 新增外部账号认证或账号补全服务 | 本期不接入外部提供方 | SC-002、SC-003、SC-005、SC-009、SC-010 | — | not_required | — | — | — | — | inputs/source-index.json#SRC-021、inputs/source-index.json#SRC-023、inputs/source-index.json#SRC-024 |
| API-003 | 新增外部用量报表与租户检索服务 | 本期不接入外部提供方 | SC-008、SC-011 | — | not_required | — | — | — | — | inputs/source-index.json#SRC-021、inputs/source-index.json#SRC-023、inputs/source-index.json#SRC-024、inputs/source-index.json#SRC-026、inputs/source-index.json#SRC-028 |

## 待处理缺口

- 无未处置的接口缺口。
