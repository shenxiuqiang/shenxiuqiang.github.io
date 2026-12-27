---
title: 'ArcBlock 技术入门实践 0：学习地图与环境准备'
description: '动手学 ARC：装好 arc、启动一个隔离实例，再按 6 个实验掌握 AFS、Blocklet、AUP / Web Device、身份与 Agent Access。这一篇给出学习路线、心智地图和第一条可验收的命令。'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 1
tags: ['ARC', 'AFS', 'Blocklet', '教程']
cover: '/images/covers/arcblock-hands-on-00-roadmap-zh.jpg'
---

这套「ArcBlock 技术入门实践」不打算再讲一遍名词词典，而是想带你**真的把它跑起来**。

全系列只用一个可以随手删掉的本地实例：从 `arc` 的第一条命令开始，依次摸清 AFS、Blocklet、AUP / Web Device、DID Space，最后让一个外部 AI Agent 通过 MCP 读到你的数据。

学完之后，你应当能独立回答三个问题：

- ArcBlock 的 AFS、Blocklet、AUP、Web Device 各管什么、边界在哪？
- 一个 Blocklet 从创建、校验到本地运行，完整经过哪些命令？
- 怎样让 Agent 通过 MCP 访问一个 ARC 应用里的资源？

## 学习路线

| 篇 | 你会做成什么 | 关键命令 | 大约用时 |
|---|---|---|---|
| **0** 本篇 | 装好 `arc`，启动 `tutorial` 实例 | `arc --version`、`arc service start` | 15 分钟 |
| **[1. 用 arc afs 读懂 AFS](/zh/blog/arcblock-hands-on-01-afs/)** | 巡检路径、读 capability、在 `/work` 里读写一个文件 | `arc afs ls / stat / read / write / search` | 25 分钟 |
| **[2. 创建、校验并运行第一个 Blocklet](/zh/blog/arcblock-hands-on-02-blocklet/)** | 用 `minimal-app` recipe 跑起一个应用 | `arc blocklet create / check / inspect`、`arc dsl validate` | 30 分钟 |
| **[3. 用 AUP 和 Web Device 做页面](/zh/blog/arcblock-hands-on-03-aup-web-device/)** | 从空目录做一个以「Hello, Web Device」为内容的静态站点 | `arc dsl lint`、`arc blocklet build` | 40 分钟 |
| **[4. DID、Session 与 DID Space](/zh/blog/arcblock-hands-on-04-identity-spaces/)** | 看清 developer DID、instance / user space 和 session 视图的边界 | `arc did list`、`arc space list / tree / path` | 20 分钟 |
| **[5. 让 Agent 通过 MCP 接入](/zh/blog/arcblock-hands-on-05-agent-access/)** | 用 curl 调 `tools/list`，让 Agent 读到你写的文件 | `POST /mcp`、`tools/call` | 25 分钟 |
| **[6. 结业验收与清理](/zh/blog/arcblock-hands-on-06-graduation/)** | 一条龙复跑全部检查，知道下一步去哪 | `arc blocklet build`、`arc service delete` | 15 分钟 |

全部走完大约 **2～3 小时**；如果只照着命令敲一遍，1 小时以内也能完成。

## 先建立一张心智地图

记住下面这几句话，剩下的都是推论（这是官方[架构心智模型](https://www.arcblock.io/zh/docs/architecture/mental-model/)的入门版）：

| 名词 | 它回答的问题 | 不要把它当成 |
|---|---|---|
| **ARC** | 运行时：挂载 Provider、运行 Blocklet、暴露 CLI 与服务入口 | 和 AFS 同一件事 |
| **AFS** | 「资源在哪，Provider 支持哪些操作？」 | 一个磁盘目录或单一数据库 |
| **Blocklet** | 「应用怎么打包、怎么运行成 instance？」 | 只是一个网站 |
| **AUP** | 「交互式界面怎么用声明式语义 tree 描述？」 | HTML / CSS 或站点内容模型 |
| **Web Device** | 「站点目录怎么渲染成静态 HTML？」 | 交互式 AUP session |
| **DID / DID Space** | 「谁在调用，这个调用者能看到哪份数据？」 | 路径里写了个 DID 就等于授权 |
| **Agent Access** | 「外部 Agent 怎么发现、连接、认证、调用？」 | 另一种 UI |

如果只记一条主线：

```text
arc CLI  →  ARC 实例  →  AFS 路径  →  mount  →  Provider  →  真正的数据
                              ↑
                     Blocklet / AUP / Web Device / DID Space
                              ↑
                     外部 Agent 通过 MCP 接入
```

更正式的总览可以看官方 [ARC 架构](https://www.arcblock.io/zh/docs/architecture/)，或者本站此前的 [ARC 技术总览](/zh/blog/arc-tech-overview/)。

## 准备环境

你只需要：

- macOS 或 Linux 的终端（Intel / Arm 都可以）；
- `curl`；
- 一个可以写入的临时目录。

**不需要**预装 Node.js，**不需要**登录账号，**不需要**钱包、DID、云服务器或付费。整套实验都在本机完成。

### 1. 建一个工作目录，并隔离实例登记

```bash
mkdir -p ~/arc-hands-on
cd ~/arc-hands-on
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
```

`ARC_INSTANCES_DIR` 把本系列的实例登记表放进临时目录，**不会动到你已有的 `default` 实例**。
这个环境变量只在当前终端窗口生效；新开窗口就重新 `export` 一次。

### 2. 安装 arc，确认版本

```bash
curl -fsSL https://arc.arcblock.io/install.sh | bash
arc --version
```

我在 2026-12-27 实测的输出：

```text
2.0.0-beta.91 (28a257dc) 2026-12-03
```

`arc` 的版本号里真正用来区分构建的是括号里的短 commit。不同版本之间命令与参数可能不同——如果对不上，以你自己的 `arc --help` 为准，这也是官方文档反复强调的。

如果提示 `command not found`，重开一个终端；安装器会改你的 shell 配置。

### 3. 看一眼命令面

```bash
arc --help
```

这一屏里，本系列会用到的顶层命令是：

| 命令 | 管什么 |
|---|---|
| `arc service` | 启停本地 ARC 实例（本教程用 `tutorial` 和 `site`） |
| `arc afs` | 对 AFS 路径做 `ls`、`read`、`write`、`stat`、`search`、`explain` 等 |
| `arc blocklet` | Blocklet 的 create / check / build / run / inspect |
| `arc dsl` | 校验、检查、格式化 AUP DSL |
| `arc did` | 身份 |
| `arc space` | 本地 DID Space 数据 |
| `arc mcp` | 把 stdio MCP 客户端桥接到本地 daemon |

别忘了它自带教程：

```bash
arc skill list
arc skill show afs    # 或 mcp / blocklet / daemon
```

### 4. 启动一个隔离实例

```bash
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939
```

输出会包含这些字段（这是真实结构，端口按你的设置走）：

```text
AFS Service started
  Endpoints:
    http://localhost:4939/explorer
    http://localhost:4939/mcp
  Instance: tutorial
  Status:   up
  Port:     4939
  URL:      http://localhost:4939
  Home:     /tmp/arc-hands-on-home
```

把 `-i tutorial` 加到操作命令后面，就像：

```bash
arc afs ls / -i tutorial | head
arc afs stat / -i tutorial
```

输出里的根路径会是 `/work`、`/spaces`、`/web` 等——**你的输出可能比这里多或少**，那是你机器上真实挂载的 Provider，不是固定 demo 树。

> 端口 4939 被占用时换一个（或省略 `--port`，让内核分配）。后面所有命令沿用同一个端口即可。
> 本系列除 `tutorial` 外还会用名为 `site` 的实例，见第 3 篇。

### 5. 第二个常用命令：查看实例

```bash
arc service list
```

它告诉你每个实例的名字、ID、端口和状态；`arc service logs -i tutorial | tail` 能看最近的日志。

## 本系列的每篇怎么读

每篇都按同一个结构写：

1. **你会学到**：本篇的学习目标；
2. **原理**：3～5 分钟，先建立正确的心智模型；
3. **跟着做**：有顺序的步骤、可复制的命令、**我实际看到的输出**；
4. **自检**：几条判断题或验收命令，确保你没有「误以为成功」；
5. **跑不通时**：常见错误与下一步；
6. **延伸阅读**：官方文档链接。

走完一篇，就对照「自检」逐条打勾再进入下一篇。

## 版本与边界

- 这套教程的实测环境：macOS，`arc 2.0.0-beta.91 (28a257dc) 2026-12-03`，2026-12-27。
- 官方文档快照（2026-12-26）中的例子多基于 `2.0.0-beta.28` 或 `2.0.0-beta.48`。概念与主路径稳定，但**输出、端口、URL 和个别旗标**可能已有变化。
- 本系列只做**本地只读巡检 + 自己在 `/work` 里的写入**。不会做远程部署、链上交易或修改别人的环境。

## 下一步

进入第 1 篇，从 `arc afs explain` 开始认识 ARC 的路径世界：

→ [用 arc afs 读懂 AFS](/zh/blog/arcblock-hands-on-01-afs/)
