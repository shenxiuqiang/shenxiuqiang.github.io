---
title: '拆开 @arcblock/payment-service：ARC 2 的支付内核走到了哪一步'
description: '通过 npm 产物源码级拆解 @arcblock/payment-service 1.29.15：它是不是 ARC 2 的新支付组件？离可接入还差什么？'
pubDate: '2026-12-28'
category: 'engineering'
tags: ['ARC', 'PaymentKit', 'Blocklet', '支付', '源码阅读']
cover: '/images/covers/arcblock-payment-service-source-review-zh.jpg'
---

> **2026-12-28 后续更新**：ArcBlogHub 已并入 ArcBlog 的 `network/` 子系统，不再是独立仓库。本文保留的是迁移前的源码分析与当时结论。

> 本文只分析 `@arcblock/payment-service@1.29.15` 的 npm 发布产物，以及本机的 ARC `2.0.0-beta.104`。它不是官方文档，也没有跑真实支付。事实、推断和未验证项会分开写。

前一轮调研里，我曾经把 `@blocklet/payment-js` 当成主题市场收款的技术路线。后来重新核对文档，才发现 PaymentKit 的 SDK 文档已经被标成 `legacy`，依赖的是旧的 Blocklet Server 组件模型。

于是问题变成：ArcBlock 有没有一个面向 ARC 2 的新支付包？

npm 上确实有一个名字更“新”的包：

[`@arcblock/payment-service@1.29.15`](https://www.npmjs.com/package/@arcblock/payment-service/v/1.29.15)。

它没有 README，也没有独立文档。我把 tarball 拉下来，从类型声明、bundle 的模块边界、依赖和运行时导出四个角度，把它拆了一遍。

## 先说结论

**它确实是一条面向 ARC host 的新接口方向，但现在还不能称为“已验证可用的 ARC 2 生产支付路径”。**

理由有三层：

1. 它不是一个简单的支付按钮 SDK，而是把一整套 PaymentKit 内核做成宿主可嵌入的工厂。它提供 DB、锁、租户、身份、密钥、队列、cron 等槽位，并新增了 ARC/Node 用的 DID Connect runtime。
2. 但从包的注释看，它还处在“把 Blocklet 内核逐步抽出来”的迁移阶段：类型声明自称 **Phase 7 (W2-0)**，实现仍是从 `blocklets/core/api/src` 重新导出，后面还有 Phase 8–12。
3. 最重要的是：**当前安装的 ARC `2.0.0-beta.104` 根本没有启用 embedded payment**。`/.well-known/payment` 实测返回 HTTP 501，`arc --help` 里没有 payment 命令。

所以更准确的说法是：**新方向存在，开关还没打开。**

## 一个没有 README 的官方包

npm 元数据里，这个包 2026-06-11 创建，1.29.15 发布于 2026-07-03。解包后的数字很直观：

| 项目 | 值 |
|---|---:|
| 解包大小 | 约 21 MB |
| 文件数 | 611 |
| `dist/index.js` | 约 2.9 MB |
| 内嵌的源模块边界 | 314 个 |
| 依赖数 | 44 个 |

包里没有 README，没有 `repository` 字段，没有 LICENSE 文件，也没有 source map。tarball 的 SHA-256 是：

```text
60db3a4408c9922fb30abd2a8b3b6db14c6e0bf8b9a14d95e114ab9a7f142e15
```

这不是一个在文档网站上有完整使用说明的产品包，更像是一个刚刚从内部 monorepo 边界拆出来的发布物。我装了一个临时副本，ESM `import()` 能成功，`getPaymentCoreSqlMigrations()` 返回 9 个 SQL 迁移；但仅此而已——没有初始化数据库，也没有启动完整服务。

## 它不是一个“支付小工具”

类型声明里的注释说，这个模块在 import 时是不做副作用的：只定义类型和一个工厂；Hono app、Sequelize、队列、cron 等重依赖都在调用工厂时才加载。

但我数了一下 bundle 里的模块边界，它实际上包含：

- 42 个 `/api/*` 资源路由挂载组；
- 14 个 `/connect/*` 处理器模块，覆盖 collect、pay、setup、subscribe、recharge、delegation、overdraft protection 等流程；
- 16 个后台队列；
- 9 个 SQL 迁移，静态 SQL 里创建 45 张表；
- 38 张带 `instance_did` 的租户表。

资源面包括商品、价格、定价表、Checkout Session、Payment Intent、Payment Link、订阅、发票、退款、优惠券、Promotion Code、Credit Grant、Meter、Usage Record、Entitlement、Payout、Stripe / App Store / Google Play 集成等等。

换句话说，这不是“给主题市场加一个付款按钮”的库，而是一整个支付平台。对一个只想卖几个主题的市场来说，它的能力和运维面都远大于需求。

## 宿主需要提供什么

主入口是：

```ts
createEmbeddedPaymentService(slots)
```

它的槽位大致是：

```ts
{
  config: Record<string, any>;
  db: { sequelize: any };
  tenancy?: { mode: 'single'; instanceDid: string }
         | { mode: 'multi'; listInstanceDids?: ... };
  identity?: IdentityDriver;
  secrets?: SecretsDriver;
  locks?: LocksDriver;
  queue?: QueueHostHooks;
  cron?: CronDriver;
  didConnectRuntime?: any;
  storage?: any;
  staticHandler?: (app) => void;
  logger?: ...;
}
```

几个关键约束来自源码：

- `config` 与 `db.sequelize` 必须有；
- 单租户模式必须有 `instanceDid`（或者 `BLOCKLET_APP_PID`）；
- 多租户模式必须提供 `identity` 和 `secrets`；
- `tenancy.mode` 与 `config.PAYMENT_TENANT_MODE` 冲突会直接报错；
- `config` 的类型只是 `Record<string, any>`。它实际读取大量 `PAYMENT_*`、`BLOCKLET_*`、`STRIPE_*` 等环境式配置，并没有公开的值级 schema。

创建后的对象给你：

- `handler`：完整的 Hono app；
- `http.fetch(request, { basePath })`：Web Fetch 的宿主入口；
- `http.resourceRoutes`：只有资源路由的子集，不包含 `/connect/*`；
- `rpc.entitlements.check` 与 `rpc.meterEvents.report`；
- `lifecycle.start()` / `stop()`；
- `bootstrapTenant()` 与 `provisionTenant()`。

`http.fetch` 会按 `basePath` 去掉 `/.well-known/payment` 这类前缀，并且用 `arrayBuffer()` 保住原始请求体。这不是小细节：Stripe webhook 的签名验证必须用 raw body，重序列化 JSON 会让签名失效。

## 启动不是一个“空动作”

`createEmbeddedPaymentService()` 本身只建对象，不打开端口、不启定时器。但 `lifecycle.start()` 会：

- 启动 16 个队列；
- 初始化 cron、事件广播、resource/user handlers；
- 在单租户模式自动 `bootstrapTenant()`；多租户模式则要宿主提供租户枚举。

`bootstrapTenant()` 也不只是建索引：它会同步货币 logo、创建 overdraft protection 价格、安排汇率健康检查；生产模式会尝试注册 webhook，还会调用 `ensureStakedForGas()`。后一步可能触发链上 staking 操作，虽然错误会被 catch，但这仍然不是无副作用的初始化。

`provisionTenant()` 会在缺少 ArcBlock payment method 时，种入 ABT mainnet 和 TBA beta 两种基础支付方式。包没有在工厂里自动跑 SQL migration，所以在真实接入时，“先迁移、再 provision、再 start”的责任需要由宿主自己明确。

另外，源码使用模块级全局：config、Sequelize、drivers、AsyncLocalStorage context 和 `servicesStarted` 都是共享的。可见的设计是**一个进程一个 payment core**，多租户靠 `tenancy` 区分，而不是在同一进程里创建多个不同配置的实例。

## ARC 的适配已经出现，但还在过渡

新包里能看到明确为 ARC 写的部件：

- `createNodeDidConnectRuntime()`：基于 `@arcblock/did-connect-js`，用租户 identity 动态产生签名钱包；
- `createEmbeddedIdentityServices()`：给宿主提供业务钱包和 directory；
- `createEmbeddedPaymentService` 的槽位里有 `identity`、`secrets`、`tenancy`，不再要求整个服务直接长在 Blocklet 环境里。

这是“新代”的证据——它不是旧的 `@blocklet/payment-js` 客户端换名。

但它仍带着明显的旧环境痕迹：

- 44 个依赖中有 7 个 `@blocklet/*` / `@abtnode/*`、4 个 `@arcblock/*`；
- 默认的认证、CSRF、logger、event bus 仍会调用 `@blocklet/sdk`；
- `isProduction()` 看的是 `BLOCKLET_MODE`，不是 `NODE_ENV`；
- 默认的 secret 驱动用旧 SDK；类型注释明确说，非 Blocklet 的 ARC host 必须注入 AUTH_SERVICE 支持的 DID Connect runtime，否则会因缺 `BLOCKLET_APP_SK` 失败。

它更像是“把老内核改成能装进 ARC 的接口”，而不是一栋已经盖好的新楼。

## 一个必须理解的信任边界

我看源码时最在意的是 `x-user-*` 请求头。

`authenticate()` 会直接读取 `x-user-did`、`x-user-role`、`x-user-provider` 等头，构造当前用户。`contextMiddleware()` 也会先读 `x-user-did`，把它作为 `requestedBy`。

这意味着：**如果你把这个 Hono app 挂到公网，却让浏览器自己填 `x-user-role: owner`，你就把身份签发权交给了客户端。**

包提供了一个 `injectCaller(headers, caller)` 来做边界。它会先删掉全部 `x-user-*`，再按宿主已经验证过的 caller 写回头；DID 还会补上 `did:abt:` 前缀，`x-user-fullname` 会用 URI 编码。

我用一个最小 smoke test 验证了：输入伪造的 `x-user-role: owner` 与 `x-user-did: evil`，再注入一个 `admin` caller，伪造成的头被删掉并重建。这是正确的设计，但**前提是宿主必须真的在 `http.fetch` 前调用它**。

其他安全细节也值得列进接入检查表：

- Stripe webhook 是用 `stripe.webhooks.constructEvent(raw, signature, secret)` 对原始 body 验签的；
- 存在 `PAYMENT_DISABLE_CSRF=true`、开发 fake auth、跳过 App Store / Google Pub/Sub 验签等开关，生产环境要逐项确认关闭；
- 源码里的 `PAYMENT_LIVEMODE` 默认是 **true**；要测试，必须显式设成 false，而不是以为“默认是开发模式”；
- 默认 secret 驱动与部分 session 验证仍来自旧 `@blocklet/sdk`。想要纯 ARC 身份体系，必须自己接入 ARC 的 `CallerInfo` / DID Connect 会话并注入支持。

## 单次购买能变成主题许可吗？

这是最关系到 ArcBlogHub 的问题。

源码里有 `entitlements`、`entitlement_grants`、`entitlement_products` 三张表，也有 `rpc.entitlements.check({ customerDid, featureKey })`。我看了它的 `checkEntitlement` 实现：它先找覆盖这个 product 的订阅，找不到再找 `metadata.product_id` 匹配的 `CreditGrant`，返回 `active`、渠道、到期时间和 `source`。

概念上，这可以作为“用户买了哪个主题”的占位：把主题版本映射成 product，再查 entitlement。

但源码并没有直接证据表明，一次 Checkout 完成后会自动生成正确的主题许可。单次购买会形成什么 grant、是否过期、退款后是否撤销，需要到启用后的 G0 里做完整链路验证。**不能因为表都在，就认为主题许可证已经现成。**

## 回到 ARC：现在到底能不能用

当前本机安装的是 `arc 2.0.0-beta.104 (02dc3c46)`：

- `arc --help` 里没有 payment 命令；
- 运行时包含 `PAYMENT_ENABLED2 = false`；
- 请求 `http://arcblog.localhost:4939/.well-known/payment` 返回：

```json
{
  "ok": false,
  "error": "payment is not enabled on this server",
  "code": "AFS_UNSUPPORTED",
  "reason": "payment-not-enabled"
}
```

所以至少在 2026-12-28 这个时间点，**ARC 自己的 embedded payment 还没有打开**。`@arcblock/payment-service` 是 `arc` 未来可以承载的支付内核候选，还不是“装上它就能收钱”的现成服务。

顺便补一句：旧的 `@blocklet/payment-js` 文档仍是 `legacy`，依赖 `@blocklet/sdk/lib/component` 的组件调用模型。两条路线不能混着用，也不能把旧 SDK 的 Checkout 设计当作新包的 API 合同。

## 我的判断

`@arcblock/payment-service` 值得继续追踪。它至少证明：ArcBlock 在为 ARC 做“支付内核与宿主解耦”的改造，而且已经出现了面向 ARC 的身份 runtime 和嵌入式 socket。

但对一个要讲清楚可信边界的项目来说，现在还缺：

- 官方启用与使用文档；
- 可访问的源码仓库与 license；
- ARC host 的最小可运行示例；
- 单次购买 → entitlement → 主题许可证的端到端验证；
- 对旧 SDK 依赖、环境变量和静态 UI bootstrap 的清理。

因此我在 ArcBlogHub 的规划里，继续把支付标成 **BLOCKED**：v0.4 只做免费主题、审核、DID 与主题契约；等 ARC 真正启用 embedded payment 后，再做 G0 的最小验证。

**新方向已经出现。它还不是新承诺。**
