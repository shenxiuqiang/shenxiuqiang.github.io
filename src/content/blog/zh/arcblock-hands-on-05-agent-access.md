---
title: 'ArcBlock 技术入门实践 5：让 Agent 通过 MCP 接入你的 Blocklet'
description: '每一个 ARC Blocklet 都自带 /mcp：先 curl 出 tools/list，再用 tools/call 让 Agent 读到你写在 /work 的文件，最后把端点加进 Claude Code 或 Codex CLI。'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 6
tags: ['ARC', 'MCP', 'Agent Access', '教程']
cover: '/images/covers/arcblock-hands-on-05-agent-access-zh.jpg'
---

到现在为止，你写的 `/work/hello-afs.md` 和 `arcblock-tutorial-demo` 都只能在本机终端里看到。
**Agent Access 解决的最后一个问题是：外部的 AI Agent 怎么发现、连接、认证并调用一个运行中的 Blocklet？**

答案的第一句话很短：**每个运行在 ARC 上的 Blocklet，都在 `/mcp` 暴露了一个 MCP 端点。**

## 你会学到

- 用 curl 调 `tools/list`，确认一个 Blocklet 暴露了哪些工具；
- 用 `tools/call` 调 `afs_list`、`afs_read`，让「Agent 视角」读到你写的 AFS 文件；
- 理解四道闸：方法白名单、凭证、路径策略、Provider 能力；
- 把本地 `/mcp` 加进 Claude Code / Codex CLI，或走 `arc mcp` 的 stdio 桥。

## 原理：三个入口、四道闸

### 同一份数据的三个入口

官方 [Agent Access](https://www.arcblock.io/zh/docs/agent-access/) 给出三条连接方式：

| 客户端会什么 | 入口 |
|---|---|
| 会说 MCP | `POST <host>/mcp`，streamable HTTP，无状态 |
| 只会发 HTTP | `POST <host>/api/afs/rpc`，JSON-RPC 信封 |
| 只会抓文本 | `GET <host>/llms.txt`，一个指向另外两条的指针 |

三个入口访问的是同一份数据。这里我们走 `/mcp`。

### 四道闸（一次调用成功的条件）

| # | 闸 | 谁决定 | 失败长什么样 |
|---|---|---|---|
| 1 | 方法白名单 | 运行时 | `401` + `WWW-Authenticate` |
| 2 | 凭证 | 你的 Bearer token / session cookie | `401` + `WWW-Authenticate` |
| 3 | **路径策略** | **blocklet 是否为这条路径向网络开放** | `200`，`isError` + `AFS_FORBIDDEN` |
| 4 | Provider 能力 | 该路径背后的 provider 实现了什么 | `200`，`isError` + 不支持 |

**有一张凭证不等于四道闸都过。** 凭证只过第 2 道；第 3、4 道仍可能把你拒掉，连 owner 身份也一样。

匿名能做什么：`initialize`、`tools/list`、`resources/list`、`prompts/list`，以及 `tools/call` 调 `afs_read` / `afs_list` / `afs_search` / `afs_stat` / `afs_explain`。
匿名不能调 `afs_write`、`afs_delete`、`afs_exec`。

一个重要的本地例外：**同一台机器上的 loopback socket peer（Node 运行时）会被当作 operator**，本地写工具不带凭证也会响应。但这条只存在于本机；部署到远端就不是这样了。

## 动手：先用 curl 看 MCP，再接入 Agent

先确认 `tutorial` 实例还在（它应该带 `arcblock-tutorial-demo` 并监听 4939）：

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
arc service list
```

### 1. 不用客户端，先 `tools/list`

```bash
curl -sS -X POST http://localhost:4939/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' \
  | python3 -c 'import sys,json; print([t["name"] for t in json.load(sys.stdin)["result"]["tools"]])'
```

我这边（`tutorial` 实例，beta.91）的输出：

```text
['channel_session', 'channel_wait', 'channel_post', 'afs_read', 'afs_list', 'afs_write', 'afs_delete', 'afs_search', 'afs_exec', 'afs_stat', 'afs_explain']
```

你至少应该看到 **8 个 `afs_*` 工具**：`afs_read`、`afs_list`、`afs_search`、`afs_stat`、`afs_explain`，以及需要凭证的 `afs_write`、`afs_delete`、`afs_exec`。
我这里的 3 个 `channel_*` 是本地实例额外带的 channel 工具。

两个细节：

- **不需要先 `initialize`**：这个端点无状态，匿名 `tools/list` 直接可用，也不需要保存 `mcp-session-id`。
- 想看到完整 JSON，去掉管道里的 `python3` 即可。响应大，用 `jq` 或 python 过滤更舒服。

### 2. 用 `tools/call` 看 `/work`

我们在第 1 篇写过 `/work/hello-afs.md`。如果已经删了，先重写：

```bash
arc afs write /work/hello-afs.md \
  --content $'# Hello AFS\n\nFirst file from the tutorial.' \
  -i tutorial
```

现在从「Agent 的视角」列一下 `/work`：

```bash
curl -sS -X POST http://localhost:4939/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"afs_list","arguments":{"path":"/work"}}}'
```

我得到的响应（主体）：

```json
{
  "result": {
    "content": [
      { "type": "text", "text": "ENTRY /work/hello-afs.md KIND=fs:file SIZE=42\nTOTAL 1" }
    ]
  },
  "jsonrpc": "2.0",
  "id": 2
}
```

再读它的内容：

```bash
curl -sS -X POST http://localhost:4939/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"afs_read","arguments":{"path":"/work/hello-afs.md"}}}'
```

```json
{
  "result": {
    "content": [
      { "type": "text", "text": "NODE /work/hello-afs.md\nSIZE 42\nVERSION ...\nCONTENT \"# Hello AFS\\n\\nFirst file from the tutorial.\"" }
    ]
  },
  "jsonrpc": "2.0",
  "id": 3
}
```

**你刚刚已经完成了一次「Agent 会做」的调用**：先 `tools/list` 发现可用的工具，再 `tools/call` 调 `afs_read`。
**判断成功要看 `result.isError`**——不是 HTTP 200 就代表成功。例如写一个未开放的路径时，HTTP 可能是 200，但 `result.isError` 为 `true`，文本里是 `AFS_FORBIDDEN`。

### 3. 接入一个真正的 MCP 客户端

#### Claude Code（如果已安装）

```bash
claude mcp add --transport http arc http://localhost:4939/mcp
claude mcp list
```

#### Codex CLI

```bash
codex mcp add arc --url http://localhost:4939/mcp
codex mcp list
```

连接是匿名的，读工具立刻可用。要越过「匿名允许」的范围，再按官方文档走 OAuth 登录：

```bash
claude mcp login arc
# 或
codex mcp login arc
```

登录用浏览器打开同意页并选择访问级别；凭证是 `blocklet-…` 前缀的 Bearer token。
**即使登录，也不会自动获得写入权限**——还要 blocklet 已经把这条路径向网络开放。

#### 只有 stdio 的客户端

如果你只能用 stdio MCP，用 ARC 自带的桥：

```bash
arc mcp          # 桥接到本地 daemon（自动复用/启动）
```

它把 stdio 的 MCP 连到**本地** daemon。能直接说 streamable HTTP 的客户端，直接用上面的 `/mcp` 地址就好。

### 4. 换个域名就是生产级的接入模型

把一个 Blocklet 部署到远方后，它的地址会是 `https://<host>/mcp`。
发现文档在 `https://<host>/.well-known/mcp.json`；授权相关文档则是 `/.well-known/oauth-protected-resource`、`/.well-known/oauth-authorization-server`。
没有浏览器的 CLI / CI 用 **device grant** 取 token：发起设备授权 → 人在浏览器同意 → 在 token 端点拿到 `blocklet-…` access key → 作为 `Authorization: Bearer …` 发请求。

这套细节本课不展开，官方文档完整写了：

- [连接客户端](https://www.arcblock.io/zh/docs/agent-access/connect-a-client/)
- [接入你的工具](https://www.arcblock.io/zh/docs/agent-access/clients/)
- [授权客户端](https://www.arcblock.io/zh/docs/agent-access/authorize-a-client/)
- [无浏览器时取得凭证](https://www.arcblock.io/zh/docs/agent-access/device-grant/)
- [访问分档](https://www.arcblock.io/zh/docs/agent-access/access-tiers/)

## 自检

- [ ] 能说出「同一份数据的三个入口」分别是什么。
- [ ] 能背出四道闸，以及为什么仅凭证不够。
- [ ] 能不看本文，用 curl 完成 `tools/list` 和一次 `afs_read`。
- [ ] 知道 `result.isError` 才是判断 `tools/call` 成功与否的地方。
- [ ] 知道 loopback operator 是本地特例，不适用于远端。
- [ ] 知道一套凭证只属于一个 blocklet，不是跨 blocklet 的全局凭证。

## 跑不通时

| 现象 | 先检查 |
|---|---|
| `Connection refused` | `tutorial` 到底在不在？端口还是 4939 吗？看 `arc service list` |
| 401 + `WWW-Authenticate` | 你调的是匿名不允许的方法（如 `afs_write`）；或者凭证无效 |
| 200，但 `isError: true` | 看文本：`AFS_FORBIDDEN` 是路径策略；「不支持」是 Provider capability |
| `tools/list` 少了工具 | 看该 Blocklet 声明了什么；不同 blocklet 的 tools 列表可以不同 |
| Claude/Codex 没装上 | 可以先跳过第 3 步，用 curl 验证已经完成的核心 |

## 延伸阅读

- [Agent Access 概览](https://www.arcblock.io/zh/docs/agent-access/)
- [理解 Agent Access](https://www.arcblock.io/zh/docs/agent-access/understand/)
- [工具](https://www.arcblock.io/zh/docs/agent-access/tools/)
- [AFS over HTTP](https://www.arcblock.io/zh/docs/agent-access/afs-over-http/)
- [Discovery surfaces](https://www.arcblock.io/zh/docs/agent-access/discovery-surfaces/)
- 本站：[Agent Access 从入门到实战](/zh/blog/agent-access-intro/)

下一步：把 5 个实验连成一次完整验收——[结业验收与清理](/zh/blog/arcblock-hands-on-06-graduation/)。
