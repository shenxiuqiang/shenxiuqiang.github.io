---
title: 'ArcBlock 技术入门实践 4：DID、Session 与 DID Space'
description: '用 arc did list、arc space list / tree / path 看清 developer DID、instance DID Space、user DID Space 与 session 视图的区别 — 路径不是授权，凭证也不是万能钥匙。'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 5
tags: ['ARC', 'DID', 'DID Space', '教程']
cover: '/images/covers/arcblock-hands-on-04-identity-spaces-zh.jpg'
---

前 3 篇都是「资源和界面」。这一篇回答另一个问题：**谁在行动？这个调用者能看到哪一份数据？**

ARC 里最容易含混的几个词，先拆开：

| 词 | 当前含义 | 不要误解 |
|---|---|---|
| **DID** | 主体 / 已验证调用者上下文的标识，用于给存储划定作用域 | 路径字符串里出现 DID 不等于已认证 |
| **DID Space** | 通过 AFS 挂载的、按 DID 分区的持久存储 | 第二套并行的文件系统协议 |
| **Data Space** | 讨论 caller 数据上下文与视图的文档术语 | 另一套公开 SDK 或生命周期 API |
| **`/user`、`/tmp`、`/space`** | 为某个 caller 与 session 组合的受约束 AFS 视图 | 用 CLI 也能直接看到的普通目录 |

## 你会学到

- 为什么「启动一个实例」就会得到一个 DID，但**不需要**钱包或登录；
- 怎样用 `arc did list`、`arc space list`、`arc space tree`、`arc space path` 检查本地数据；
- instance DID Space 与 user DID Space 的区别；
- session 视图（`/user`、`/tmp`、`/space`）为什么在 CLI 里看不到。

## 原理：身份先于数据，但身份不等于授权

官方[身份与数据空间](https://www.arcblock.io/zh/docs/identity-data-spaces/overview/)描述的链路是：

```text
受信凭据（cookie JWT / Bearer JWT / blocklet-… access key）
        │
        ▼
    CallerInfo（did、roles、authMethod…）
        │
        ▼
   为该 caller 构造 session 视图
        ├─ /user   （DID Space provider 的 user 片段）
        ├─ /tmp    （session 本地）
        └─ /space  （可选）
        │
        ▼
   DID Space provider 持久化数据（system / user 角色前缀）
```

关键结论：

1. **凭证解决的是「你是谁」**；权限还要由调用者的角色与 **blocklet 的路径策略** 决定。
2. **路径不是授权决定**：把一个路径拼成 `/spaces/<did>/...` 不会让你获得访问权。
3. **CLI 和 session 视图不是同一个世界**：你在终端里看的是 instance world；`/user`、`/tmp`、`/space` 是运行时按 caller 组装出来的。

所以，在纯本地、没有 login 的实验里，我们仍然能看见：

- 这个实例自己的 **developer DID**；
- 这个实例的 **instance DID Space**（`system` 角色）与 **user DID Space**（`user` 角色）在磁盘上的位置；
- 刚刚那个 Blocklet 落在 space 里的文件。

## 动手：在自己的实例里看身份和空间

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
```

### 1. 看这个实例的 developer DID

```bash
arc did list -i tutorial
```

```text
developer DID=z1... TYPE=developer
```

（`z1...` 是你的实例自己生成的 DID，每次不一样，不要照抄。我们的脚本里也把它当成「测试身份」。）

`arc did` 还有其他子命令：

```bash
arc did --help
```

`did init` 用来生成 DID 身份；`did issue` / `did verify` 处理 verifiable credential；`did issuer` 管理信任的签发者。**本系列不需要你先做这些**：只用刚启动的本地 developer 身份。

> 在 CLI 的输出里看到 DID，不代表你能访问它名下的所有数据——该看路径所在 Provider 与调用者的权限。

### 2. 看 space 列表

```bash
arc space list -i tutorial --scope all
```

（`--scope` 可以取 `instance` / `user` / `all`，默认 `instance`。）

节选：

```text
Instance DID Space  z1...
  Root: /tmp/arc-hands-on-home/.afs/spaces
  DID                  Files  Last Modified
  ───                  ─────  ─────────────
  arcblock-tutorial-demo    6  —

User DID Space  z1...
  ...
  arcblock-tutorial-demo    0  —
```

两个 space 是同样的 DID、不同的角色片段：**instance** 是实例侧（system）的数据，**user** 是调用者侧的数据。上一课启动的 Blocklet 自动创建了 6 个 settings 文件在 instance 侧。

### 3. 看这 6 个文件是什么

```bash
arc space tree arcblock-tutorial-demo -i tutorial --scope instance
```

节选：

```text
arcblock-tutorial-demo:
[d] /settings  (96 B)
[d] /settings/settings-shell  (96 B)
...
    /settings/settings-shell/app/settings.aup  (562 B)
    .../app/arc-system/access/policies/session-ttl-minutes.json  (45 B)
    .../app/instance-settings/workspace/identity/workspace-name.json  (74 B)
    .../app/package-definition/site/brand/app-name.json  (63 B)
    .../app/user-settings/profile/personal/display-name.json  (48 B)
```

这就是上一课 `arc blocklet recipe explain minimal-app` 里说的「settings files: 5 + settings.aup」：一个 Blocklet 的 settings 有默认实体，落在 DID Space 的 instance 侧。

### 4. 找一条逻辑路径，确认它落在 AFS 的哪

```bash
arc space path arcblock-tutorial-demo / -i tutorial --scope instance
```

```text
/spaces/z1.../blocklets/arcblock-tutorial-demo/system
```

这是一条 **AFS 逻辑路径**。它与你在第 1 课学的 `/work` 是同一张路径网里的东西：

```bash
arc afs ls /spaces -i tutorial
```

```text
/spaces/z1.../blocklets/arcblock-tutorial-demo/system
/spaces/work-z1...
```

> 如果你机器的 `AFS_DID_SPACE_SCOPE_SECRET` 已设置、开启了 de-identification，目录会变成 HMAC 后的形式，和样例不同。以你命令真实打印的路径为准。

### 5. 为什么 `/user`、`/tmp` 在 CLI 里是空的？

```bash
arc afs stat /user -i tutorial
arc afs stat /tmp -i tutorial
```

你会得到类似：

```text
ERROR: No data found for path: /user
ERROR: No data found for path: /tmp
```

这**不是权限报错**，也不是它们不存在——是当前 CLI 没带调用者上下文。按前面的链路：

- 一个线程有受信凭据 → 得到 `CallerInfo` → 构造 session → 才会为这个 caller 叠上 `/user`、`/tmp`、可选的 `/space`；
- 你在终端里看到的实例 world，只有 `/spaces` 等共享为 instance world 的挂载点。

**路径存在性 ≠ 权限**：反过来，就算某个路径出现在一个视图里，也仍要过该 Provider 的策略。

## 自检

- [ ] 用一句话解释 DID、DID Space、Data Space 的区别。
- [ ] 说出 instance DID Space 与 user DID Space 各存什么。
- [ ] 解释 `arc space tree` 里的 6 个文件是从哪里来的（提示：上一课的 `minimal-app` recipe）。
- [ ] 解释为什么 `arc afs stat /user -i tutorial` 是 `/user` 不可见，而不是权限问题。
- [ ] 能说出「路径里有 DID」与「已认证」是两件事。

## 跑不通时

| 现象 | 先检查 |
|---|---|
| `arc space list` 列出的是你日常的很多 space | 是不是忘了 `-i tutorial`（不指定 instance 会用你默认实例） |
| `arc space tree` 报 App space not found | 是否已按第 2 篇跑过 `--blocklet ./arcblock-tutorial-demo` |
| 目录路径与文章不同 | 可能开启了 de-identification；读你输出里真实的路径 |
| `arc space tree ... --scope all` 报错 | `tree` / `path` 只接受 `instance` / `user`，`all` 只给 `list` 用 |
| `arc did check -i tutorial` 报「没有 entity manifest」 | `did check` 检查的是当前目录的实体；本课用 `arc did list -i tutorial` 即可 |

## 延伸阅读

- [身份与数据空间 概览](https://www.arcblock.io/zh/docs/identity-data-spaces/overview/)
- [Caller context](https://www.arcblock.io/zh/docs/identity-data-spaces/caller-context/)
- [DID 作用域存储](https://www.arcblock.io/zh/docs/identity-data-spaces/did-space/)
- [Session 数据](https://www.arcblock.io/zh/docs/identity-data-spaces/session-data/)
- [本地检查空间](https://www.arcblock.io/zh/docs/identity-data-spaces/local-inspection/)
- 本站：[Identity & Data Spaces 从入门到实战](/zh/blog/identity-data-spaces-intro/)

下一步：把这个应用打开门，交给外部的 AI Agent——[让 Agent 通过 MCP 接入](/zh/blog/arcblock-hands-on-05-agent-access/)。
