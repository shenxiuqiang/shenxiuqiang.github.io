---
title: '从「Open Instance」的困惑出发：Blocklet Manager 实例管理设计建议'
description: '一个按钮同时承担打开应用、管理实例和进入 ARC 控制台的职责，很容易走错。本文从 didmail-server 的实际体验出发，讨论 Blocklet Manager 的实例入口模型，并给出以实例详情页和 Surface 选择器为核心的改进建议。'
pubDate: '2026-12-05'
category: 'insight'
tags: ['ARC', 'Blocklet', 'DX', '产品设计']
cover: '/images/covers/blocklet-manager-instance-ux.jpg'
---

> 一句话：现在的「Open Instance」把“打开应用”“管理实例”“进入平台控制台”混成了一个按钮；建议改成“实例详情页 + Surface 选择器”。

在 ARC `2.0.0-beta.91` 上，我本地运行了一个带独立 `publicOrigin` 的 Blocklet：DIDMail Server。它让一个原本不明显的问题变得很具体——**Blocklet Manager 的「Open Instance」到底应该打开什么？**

从实例卡片点「Open Instance →」，打开的是：

```text
http://didmail-server.localhost:52110/
```

这是实例端口上的 Blocklet 根页面。但这个应用真正的业务入口在另一个 origin：

```text
http://didmail-server.localhost:8788/
```

而 ARC 的实例/平台管理页又是另一个路径：

```text
http://didmail-server.localhost:52110/.well-known/service/admin/home
```

一个按钮，三个入口。用户想管理实例，却被带到业务 UI；想进业务，又可能被带到控制端口；想找 ARC 管理页，只能自己拼路径。

![Blocklet Manager 中的 didmail-server 实例卡片](/images/posts/blocklet-manager-instance-ux/manager.webp)

这不是要 Blocklet Manager 接管应用业务，而是希望把「实例管理」和「应用入口」分开。下面是我看到的缺陷和一些改进建议。

## 现在体验里的几个问题

### 1. 「Open Instance」语义不明确

它打开的是应用根 URL，不是实例管理页。对于一个多 surface 的应用，根路径可能只是公开首页，甚至只是控制端口上的预览地址；它既不是业务后台，也不是 ARC 的实例控制台。

### 2. 用实例端口推导入口，忽略 `publicOrigin`

Blocklet URL 目前看起来是 `<site domain>:<instance port>/`。当应用配置了不同的公开 origin、反向代理或多域名时，按钮打开的是预览地址；在控制端口上，应用自己的 `/api/*` 还可能 404。

DIDMail 就是典型例子：页面的业务 API 在 `8788`，ARC 控制端口在 `52110`。这不是配置错误，而是两个平面本来就不同。

### 3. 没有 surface 概念

应用公开面、管理面、API/MCP、ARC 控制台没有被区分，也没有认证方式、健康状态、角色等元数据。Manager 只知道“实例端口”，不知道“这个应用有哪些语义入口”。

### 4. 启动 URL 不可配置

`blocklet.yaml` 的 `sites` 主要描述域名和 `bindings`（URL → page/AFS），当前 `arc service` 也没有 `--url` 参数；无法按实例覆盖入口。遇到 `publicOrigin` 与实例端口不一致时，只能绕。

### 5. 实例管理能力分散

生命周期、配置、日志、指标、备份、审计没有统一的实例详情页；高风险操作缺少影响说明、预计中断时间和审计上下文。用户很难在一个地方回答“这个实例现在健康吗、谁动过它、下一步该做什么”。

### 6. 端口/配置漂移不可见

实例用 `--port 0` 重启后端口会变化，Blocklet 的私有配置可能仍指向旧端口，外部入口失效。实例页应该检测并提示这类 drift，而不是等用户看到一个 503/404。

## 建议的目标信息架构

```text
Instances（实例列表）
└── Instance detail（统一实例管理页，点击实例的默认目标）
    └── Surfaces（应用 / 管理 / API / ARC 控制台）
```

- 点击实例名或卡片 → **实例总览页**，而不是应用根页面。
- 「Open」变成 **surface 选择器**：App / Admin / ARC console / API / Docs；每个入口标注 URL、认证方式、健康状态，支持复制和二维码。
- 实例页是控制台，应用/后台是叶子。

一个具体的交互可以是：

```text
[Manage instance]  [Open app ▾]
                     ├─ App
                     ├─ Admin
                     ├─ ARC console
                     └─ API / Docs
```

主按钮去管理页，`Open` 下拉去具体 surface。用户不需要猜。

## Manifest 与运行时：让 Surface 成为一等公民

给 Blocklet 增加 surface 声明（示意）：

```yaml
surfaces:
  - id: app
    role: public
    path: /
  - id: admin
    role: admin
    path: /admin
    auth: arc-session
  - id: api
    role: api
    path: /api
```

- Manifest 声明**路径/角色/认证**；实例配置解析**实际 origin/端口**。
- ARC 负责 `console` surface；Blocklet 负责 `app`、`admin`、`api` 等。
- 允许实例级覆盖 `app`/`admin` 的 origin，解决 `publicOrigin` 与实例端口不一致的问题。
- 没有声明 surface 时回退到根 URL，并明确标为「未分类入口」，不要默认它等于管理页。

这样 Manager 不需要猜，也不需要把“根路径”当成“管理入口”。

## 实例管理页应包含的功能

如果让我设计统一的实例管理页，它会包含下面这些内容。我按优先级分组，而不是一次全做。

### P0：没有就不算管理页

- **实例身份与状态**：ID、DID、package/version、purpose、role、端口、uptime、健康状态。
- **Surfaces**：公开应用、管理后台、ARC 控制台、API/MCP、文档；每个入口可复制、可打开、可标记“需要登录”。
- **生命周期**：start / stop / restart；操作前说明影响范围与预计中断。
- **配置查看**：端口、`publicOrigin`、`arcOrigin`、环境变量；密钥只显示已设置/未设置，不回显。
- **日志**：实时 tail、级别/时间过滤、脱敏下载。
- **访问**：owner/admin、实例 DID、API Key、会话撤销。
- **审计**：谁在什么时候做了什么、结果如何，不可篡改。
- **升级/回滚、备份/恢复**：当前版本、可用版本、升级前检查、回滚入口、最近备份时间。

### P1：让管理页好用

- **指标与告警**：协议 ingress、AFS、链、成员服务、证书、磁盘；异常置顶为 Attention。
- **配置历史与 diff**：明确“需要重启”，支持回滚。
- **每个 surface 的自定义 launch URL**：解决 DIDMail 这种公开 origin 与实例端口不同的情况。
- **维护模式 / drain**：停止接收新请求、保留读、显示维护页。
- **定时任务**：上次/下次运行、失败重试、暂停、立即运行。
- **网络**：DID 邻居、peers、别名、TLS、IP allowlist。
- **诊断包与 RBAC**：一键导出脱敏 support bundle；owner/admin/operator/viewer 权限矩阵。

### P2：平台化

- **多实例总览**：版本漂移、容量、告警、批量操作、对比。
- **金丝雀升级与自动回滚**：按实例灰度，失败自动回滚。
- **策略模板、变更审批、容量/成本趋势**。
- **CLI/API 对齐**：`arc instance open <id> --surface app|admin|console`、`arc instance surfaces`、`arc instance logs`，全部支持 `--json`。

## 一个具体例子：DIDMail Server

以 DIDMail Server 为例，三个入口分别是：

| Surface | URL |
| --- | --- |
| App | `http://didmail-server.localhost:8788/` |
| Admin | `http://didmail-server.localhost:8788/zh/admin/` |
| ARC console | `http://didmail-server.localhost:52110/.well-known/service/admin/home?locale=zh` |

现在的「Open Instance」只覆盖了实例端口上的根地址。如果实例页有 surface 选择器，这三个入口就会非常清楚，也不会再把“业务后台”和“ARC 平台管理”混在一起。

在 DIDMail 这边，我做了一个过渡方案：在业务后台新增一个只读的 **ARC 实例** 页面，显示业务入口、实例身份和协议状态，并提供两个明确按钮——打开业务后台、打开 ARC 控制台。它不提供启停、改端口等特权操作，这些仍然留在 ARC 控制台。

![DIDMail 后台中的只读 ARC 实例页](/images/posts/blocklet-manager-instance-ux/instance-page-zh.webp)

这个页面不是要替代 Blocklet Manager，而是说明：**应用可以主动暴露自己的 surface，Manager 只需要把它们呈现出来。**

## 结语

我的建议可以概括为一句话：

> **实例列表负责“找实例”，实例详情页负责“管实例”，Surface 负责“用实例”；三者不要混在一个按钮里。**

这不是 bug 报告，而是产品设计建议。Blocklet 的价值在于“一个 package 可以有多个 surface”；如果 Manager 仍然把实例当成“一个 URL”，这个能力就很难被用户看见。

如果你也遇到类似场景——尤其是 `publicOrigin` 与实例端口不一致、或者应用同时有公开面和管理面——欢迎一起讨论。
