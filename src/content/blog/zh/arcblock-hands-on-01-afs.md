---
title: 'ArcBlock 技术入门实践 1：用 arc afs 读懂 AFS'
description: '从 arc afs explain 到 /work 里的读写删：用几个命令摸清 AFS 的路径、mount、Provider 与 capability，并明白 list、search、query 为什么不是一回事。'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 2
tags: ['ARC', 'AFS', '教程']
cover: '/images/covers/arcblock-hands-on-01-afs-zh.jpg'
---

上一篇把 `tutorial` 实例跑起来了。这一篇只做一件事：**用 `arc afs` 亲眼看到 AFS 的四个概念——路径、mount、Provider、capability。**

先记住一句官方文档里的话：

> 把路径当作接口边界，而不是「所有数据都在同一存储里」的证据。

[[官方：AFS 概览](https://www.arcblock.io/zh/docs/afs/overview/)]

## 你会学到

- `arc afs explain / ls / stat / read / write / search` 各自做什么；
- 一条路径背后是「路径 → mount → Provider → 后端」的哪一段；
- `capability` 从哪里读，以及「没有 search 能力」是什么样子；
- 只在自己拥有的 `/work` 里做写、读、删的完整闭环。

## 原理：路径是契约，不是文件夹

AFS（Agentic File System）把不同的数据源统一成一个**按路径寻址**的命名空间。一次操作大致这样走：

```text
你给的 /work/hello.md
        │
        ▼
   AFS 路径路由
        │ 前缀匹配
        ▼
     mount（挂载点）
        │
        ▼
    Provider  ← 它只执行自己声明支持的操作
        │
        ▼
     后端数据（本地文件、DID Space、远程 API……）
```

三个容易混淆的点：

| 概念 | 含义 | 容易错在哪 |
|---|---|---|
| **path** | 虚拟地址，例如 `/work/hello.md` | 它不一定是磁盘路径 |
| **mount** | 把一段路径前缀交给某个 Provider | `mount add` 成功不代表马上可读 |
| **Provider** | 真正实现 `list` / `read` / `write` / `search` 的模块 | 一个 Provider 不必支持全部操作 |

AFS 的**核心操作**包括 `list`、`read`、`write`、`delete`、`stat`、`search`、`exec`、`explain` 等。
**Provider 可以只实现其中一部分**，所以「这条路径能不能搜」要看它自己的声明，而不是猜。

- `list`：枚举目录。
- `search`：Provider 定义的自由文本检索——覆盖与排序由 Provider 决定。
- `query`：`/.actions/query` 上的结构化查询能力，独立且可选。

## 动手：从 `/` 走到 `/work`

先确认 `tutorial` 实例还在。新开的终端要先恢复环境变量：

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
arc service list
```

看不到 `tutorial` 就重新启动它：

```bash
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939
```

> 如果第 2 篇之后你给实例加了 Blocklet，也可以用 `arc service stop -i tutorial` 后再带 `--blocklet` 启动；本课不需要 Blocklet。

### 1. 先让 AFS 解释自己

```bash
arc afs explain
```

节选（`arc 2.0.0-beta.91` 实测）：

```text
AFS Overview
============

AFS (Agentic File System) is a virtual filesystem that unifies different data sources into a single namespace.

Core Concepts:
- mount: Mount a data source to a virtual path
- path: Virtual path, e.g., /src, /data
- uri: Data source address, e.g., fs://, git://, sqlite://

Data Flow:
  User Path -> AFS -> /{mount} -> Provider -> Actual Data
```

再问一条具体的路径：

```bash
arc afs explain /work -i tutorial
```

```text
PATH /work

TYPE
directory

SIDE EFFECTS
- none
```

`explain` 是「看合同」的动作，它不会改任何东西。

### 2. 看根命名空间和 stat

```bash
arc afs ls / -i tutorial
arc afs stat / -i tutorial
```

你会看到自己实例真实挂载的路径。我这边（beta.91）的根里包含这些名字：

```text
/blocklet-manager
/scheduler-state
/spaces
/peers
/work
/web
/modules
/.knowledge
/.meta
/.actions
/registry
```

`stat /` 节选：

```text
PATH=/
KIND=...
CHILDREN=...
ACTIONS=mount,unmount,read,list,inspect-context,write,query,aggregate,delete,batchDelete
```

**你的列表和数字会不同**。这不是固定 demo 树——它反映你机器上的真实 mount。看列表时先问：哪些是系统挂载，哪些是我可以安全试验的？

本课用 `/work`：它是一个真实可写的目录型 mount。先只读确认：

```bash
arc afs ls /work -i tutorial
arc afs stat /work -i tutorial
```

### 3. 读 capability（本课最重要的动作）

不要猜一个 Provider 会什么。AFS 把能力声明放在路径下的 `.meta/.capabilities`：

```bash
arc afs read /work/.meta/.capabilities -i tutorial | head -60
```

节选（做了删减）：

```json
{
  "schemaVersion": 1,
  "provider": "did-space-files",
  "operations": {
    "read": true,
    "list": { "supported": true, "features": { "includeContent": true } },
    "stat": true,
    "write": { "supported": true, "features": { "ifMatch": true, "dryRun": true } },
    "delete": { "supported": true, "features": { "ifMatch": true } },
    "search": false,
    "exec": true,
    "explain": true,
    "query": true
  }
}
```

注意 `search: false`。**这告诉我们：`/work` 大概率搜不到东西。**（不是所有 Provider 都支持全文搜索；`search` 的覆盖范围由 Provider 自己定义。）

### 4. 写 → 读 → stat → 搜 → 删

在 `/work`（我确认过可写的 mount）里写一个文件：

```bash
arc afs write /work/hello-afs.md \
  --content $'# Hello AFS\n\nFirst file from the tutorial.' \
  -i tutorial
```

```text
OK /work/hello-afs.md
```

读回来：

```bash
arc afs read /work/hello-afs.md -i tutorial
```

```text
# Hello AFS

First file from the tutorial.
```

看一眼元数据（大小是 42 字节）：

```bash
arc afs stat /work/hello-afs.md -i tutorial
```

```text
PATH=/work/hello-afs.md
KIND=fs:file
SIZE=42
MODIFIED=...
```

现在我们验证前面读到的 `search: false`：

```bash
arc afs search /work Hello -i tutorial
```

我实际得到：

```text
No results found
```

这不是「文件不存在」，而是这个 Provider 没有声明 `search`。**读 capability 比猜命令行为更可靠。**

最后清理（你确认删除的就是自己刚写的文件）：

```bash
arc afs delete /work/hello-afs.md -i tutorial --yes
```

```text
OK /work/hello-afs.md
```

如果要保留这个文件给第 5 篇的 MCP 实验，**先不要删**；第 5 篇会通过 MCP 再读它一次。

## 自检

- [ ] 不看文档，说出「路径 → mount → Provider → 后端」这四个词各是什么。
- [ ] 能解释为什么 `arc afs search /work Hello` 会返回空（提示：不是没有这个文件）。
- [ ] 能说出 `list`、`search`、`query` 的区别。
- [ ] 知道为什么不要随手对未知路径 `write` / `delete` / `exec`。
- [ ] 能用 `arc afs stat` 验证一次读写是否真的生效。

## 跑不通时

| 现象 | 先检查 |
|---|---|
| `No data found for path: /work` | 你连的是不是 `tutorial` 实例？有没有漏掉 `-i tutorial`？ |
| `Path not found: ...` | `arc afs ls / -i tutorial` 里有没有这条路径？不要猜路径 |
| 换终端后 command not found / 找不到实例 | 重新 `export ARC_INSTANCES_DIR=...`，再 `arc service list` |
| `arc afs search` 没结果 | 先 `arc afs read <path>/.meta/.capabilities`，看 `search` 是否为 `true` |
| `EADDRINUSE` | 4939 被占用：换一个端口（或 `--port 0` 自动分配），后面的命令跟着换 |
| `arc afs write` 静默无变化 | 看 `stat` / `read` 结果；不是所有路径可按你的身份写入 |

需要更完整的手册时：

```bash
arc afs --help
arc skill show afs
```

## 延伸阅读

- [AFS 概览](https://www.arcblock.io/zh/docs/afs/overview/)
- [AFS 快速开始](https://www.arcblock.io/zh/docs/afs/getting-started/)
- [本地巡检 AFS](https://www.arcblock.io/zh/docs/afs/local-inspection/)
- [核心合同](https://www.arcblock.io/zh/docs/afs/core-contract/)
- [Search 与 query](https://www.arcblock.io/zh/docs/afs/search-and-query/)
- 本站：[AFS 从入门到实战](/zh/blog/afs-intro/)

下一步：把一堆散文件变成应用——[创建、校验并运行第一个 Blocklet](/zh/blog/arcblock-hands-on-02-blocklet/)。
