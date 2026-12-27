---
title: 'ArcBlock 技术入门实践 6：结业验收与清理'
description: '把前 5 篇串成一条可复跑的验收清单：一条命令对一层能力，回答 10 个自测问题，知道本地验收和部署之间的边界，再把临时实例清理干净。'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 7
tags: ['ARC', 'AFS', 'Blocklet', '教程']
cover: '/images/covers/arcblock-hands-on-06-graduation-zh.jpg'
---

恭喜走到最后。这篇不再教新概念——它只做三件事：

1. 用一张**「能力 → 命令 → 通过标准」**的表，把前 5 篇串起来；
2. 留 10 个自测问题，检验自己是否真懂了「原理」；
3. 告诉你本地验收之后怎么往上走，以及怎样把实验环境删干净。

## 一条命令一层的验收表

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
cd ~/arc-hands-on
```

| 层 | 命令 | 通过标准 |
|---|---|---|
| 实例 | `arc service list` | `tutorial`、`site` 的 STATUS 为 up，端口分别是 4939 / 4941 |
| AFS 路径 | `arc afs ls / -i tutorial` | 能看到 `/work`、`/spaces` 等真实挂载 |
| AFS capability | `arc afs read /work/.meta/.capabilities -i tutorial` | `read: true`；注意 `search: false` |
| AFS 读写 | `arc afs read /work/hello-afs.md -i tutorial` | 能读回 `# Hello AFS`（如删了可重写） |
| Blocklet DSL | `arc dsl validate ./arcblock-tutorial-demo` | `Passed DSL validation` |
| Blocklet check | `arc blocklet check ./arcblock-tutorial-demo --profile minimal-app` | `Passed blocklet check (minimal-app)`，AUP pages 3、agents 1 |
| Blocklet inspect | `arc blocklet inspect ./arcblock-tutorial-demo` | 读出 id、version、did、status |
| Web Device lint | `arc dsl lint ./arcblock-tutorial-site` | `Passed DSL lint` |
| Web Device 构建 | `arc blocklet build ./arcblock-tutorial-site` | `Published … file(s)`；`dist/` 存在 |
| 身份 | `arc did list -i tutorial` | 有一行 `developer DID=… TYPE=developer` |
| Space 数据 | `arc space list -i tutorial --scope all` | instance / user 两个 space 都有根路径 |
| Space 树 | `arc space tree arcblock-tutorial-demo -i tutorial --scope instance` | 看到 `settings/settings-shell/...` 下的文件 |
| MCP 发现 | `curl … /mcp` 的 `tools/list` | 至少有 8 个 `afs_*` 工具 |
| MCP 读 | `tools/call` → `afs_read /work/hello-afs.md` | `content[0].text` 包含 `# Hello AFS`；`isError` 不为 true |
| Web 页面 | 浏览器打开 blocklet URL | 看到 `A tiny complete app.` 与导航 App / Agent / Settings |
| Web Device 页面 | 浏览器打开站点 URL | 看到 `Hello, Web Device` |

## 从零复跑的一条龙

如果你想把整套实验再跑一次，下面是**最小命令序列**（已经假设 arc 装好了）：

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
mkdir -p ~/arc-hands-on && cd ~/arc-hands-on

# 1. AFS
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939
arc afs ls / -i tutorial
arc afs write /work/hello-afs.md --content 'hello from the lab' -i tutorial

# 2. Blocklet
arc blocklet create ./arcblock-tutorial-demo --recipe minimal-app --name arcblock-tutorial-demo
arc dsl validate ./arcblock-tutorial-demo
arc blocklet check ./arcblock-tutorial-demo --profile minimal-app

# 3. Web Device 站点（文件按第 3 篇写完后）
arc dsl validate ./arcblock-tutorial-site
arc blocklet check ./arcblock-tutorial-site
arc blocklet build ./arcblock-tutorial-site

# 4. 运行
arc service stop --instance tutorial
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 \
  --blocklet ./arcblock-tutorial-demo
arc service start --instance site --home /tmp/arc-hands-on-site-home --port 4941 \
  --blocklet ./arcblock-tutorial-site
```

然后是第 5 篇的两条 curl：`tools/list` 与 `afs_read`。

## 10 个自测问题

能用自己的话回答 8 个以上，就说明你建立了可迁移的心智模型：

1. ARC、AFS 和 Blocklet 的关系是什么？各管什么？
2. 一条 AFS 路径如何路由到 Provider？`mount` 在第几步？
3. `list`、`search`、`query` 有什么区别？为什么 `search: false` 时不是「文件不存在」？
4. Blocklet 的 **package** 和 **instance** 各是什么？
5. `arc dsl validate` 和 `arc blocklet check` 各自检查什么？
6. 为什么 `arc blocklet dev` 不能当本地 HTTP 服务器？`arc blocklet build` 又做了什么？
7. AUP 和 Web Device 的区别是什么？`.route/web` 不写会怎样？
8. DID、DID Space、Data Space 各是什么？为什么 path 里有 DID 不等于有权限？
9. 为什么 CLI 里看不到 `/user`、`/tmp` / `/space`？那几个视图在什么条件下才会出现？
10. 四道闸分别由谁决定？为什么有了 owner 凭证也不一定能写？

## 本地验收之后：下一步往哪走

### 构建产物与发布边界

`arc blocklet build ./arcblock-tutorial-site` 已经把构建产物放进了 `dist/`。
**本地验收做完了，不等于已经发布。** 官方文档把发布路径分得很清楚：

| 路径 | 何时需要 | 状态 |
|---|---|---|
| `arc blocklet run` / `arc service start --blocklet` | 日常本地验收 | 已验证的起点 |
| `arc deploy <path> --publish` | 本地 DID Space 发布 | 需要 snapshot 密钥（如 `AFS_DID_SPACE_SNAPSHOT_SECRET`） |
| `arc deploy <path> --server <url>` | 远程 DID Space 发布 | 官方文档标为 experimental / 未验证 |
| `arc blocklet deploy <dir> --project <name>` | Cloudflare Pages | 平台路径，需要自己的 CF 凭证 |

记住官方那句提醒：**发布与部署不能替代本地直接运行。** 要到真正发布时，先读 [发布与部署](https://www.arcblock.io/zh/docs/blocklets/publish-deploy/)，按你自己的环境逐项验证，别把「本地能跑」说成「已部署」。

### 推荐继续学的官方入口

| 想继续学 | 从哪里开始 |
|---|---|
| AFS 的合同与 Provider | [AFS 核心合同](https://www.arcblock.io/zh/docs/afs/core-contract/) · [编写 Provider](https://www.arcblock.io/zh/docs/afs/author-a-provider/) |
| AUP 的 DSL、事件、绑定 | [AUP 概念](https://www.arcblock.io/zh/docs/aup/concepts/) · [DSL 语言参考](https://www.arcblock.io/zh/docs/aup/dsl-language-reference/) |
| Web Device 的内容对象与站点 | [内容对象](https://www.arcblock.io/zh/docs/web-device/content-and-objects/) · [site 配置](https://www.arcblock.io/zh/docs/web-device/site-configuration/) |
| 身份与数据空间 | [Caller 上下文](https://www.arcblock.io/zh/docs/identity-data-spaces/caller-context/) · [Session 数据](https://www.arcblock.io/zh/docs/identity-data-spaces/session-data/) |
| Agent Access 的授权与设备流 | [授权客户端](https://www.arcblock.io/zh/docs/agent-access/authorize-a-client/) · [device grant](https://www.arcblock.io/zh/docs/agent-access/device-grant/) |
| 官方 CLI 参考 | [ARC CLI](https://www.arcblock.io/zh/docs/arc-cli/) · `arc <cmd> --help` |
| 更深的文章 | 本站 [ARC 从入门到实战](/zh/blog/arc-tech-overview/) 系列与 [AFS 教程](/zh/blog/afs-intro/) |

### 一个值得做的加餐

把 `/work/hello-afs.md` 的内容换成你自己写的三行，然后：

1. 用 `arc afs read …` 确认；
2. 用第 5 篇的 `tools/call` 再通过 MCP 读一遍；
3. 把 `arcblock-tutorial-demo` 的 `.aup/app.aup` 文案改成中文，重新 `dsl validate`、重启实例、刷新页面。

做完这三个动作，你经历了「写入 → 两种视角观察 → 修改 → 重新校验 → 重新运行」的完整闭环，这比读十篇概念文章更有用。

## 清理实验环境

玩完之后，把本系列的临时实例和目录清掉。

先确认要删的是**本系列的**名字，别删到你的日常实例：

```bash
arc service list
```

然后：

```bash
arc service stop --instance tutorial
arc service stop --instance site

arc service delete --instance tutorial --yes
arc service delete --instance site --yes
```

`arc service delete` 会删除实例的**记录与数据**（data 在 `/tmp/arc-hands-on-home` 或 `/tmp/arc-hands-on-site-home`）。
`--yes` 跳过确认提示；也可以先 `arc service delete --instance tutorial --dry-run` 看它会删什么。

最后清理文件：

```bash
rm -rf ~/arc-hands-on /tmp/arc-hands-on-instances
```

> 先确认路径是自己建的临时目录，再删除。若你按第 4 篇在别的目录创建过 DID Space，不要误删。
> `ARC_INSTANCES_DIR` 只是本 shell 的临时登记表，退出这个终端就失效了。

## 你完成了

从安装 `arc` 到让 Agent 通过 MCP 读到文件，你已经亲手走过 ARC 的五层：

```text
arc CLI → ARC 实例 → AFS 路径 / Provider
                    → Blocklet（package / instance）
                    → AUP / Web Device
                    → DID / DID Space
                    → Agent Access / MCP
```

去读官方文档的时候，你不再是背名词，而是在找「这一层的合同在哪」。这就是这套入门实践的终点，也是你继续深入研究的起点。
