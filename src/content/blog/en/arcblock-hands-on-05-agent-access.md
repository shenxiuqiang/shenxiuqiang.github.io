---
title: 'ArcBlock Hands-On Labs 5: Connect an Agent to Your Blocklet over MCP'
description: 'Every ARC Blocklet exposes /mcp: call tools/list with curl, use tools/call to let an agent read the file you wrote in /work, then add the endpoint to Claude Code or Codex CLI.'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 6
tags: ['ARC', 'MCP', 'Agent Access', 'Tutorial']
cover: '/images/covers/arcblock-hands-on-05-agent-access-en.jpg'
---

So far, both `/work/hello-afs.md` and `arcblock-tutorial-demo` are visible only from your terminal.
**Agent Access answers the final question: how does an external AI agent discover, connect to, authenticate against, and call a running Blocklet?**

The first sentence of the answer is short: **every Blocklet running on ARC exposes an MCP endpoint at `/mcp`.**

## What you will learn

- Call `tools/list` with curl and see which tools a Blocklet exposes;
- Use `tools/call` with `afs_list` and `afs_read` to read your AFS file from an "agent's point of view";
- Understand the four gates: method allowlist, credential, path policy, provider capability;
- Add the local `/mcp` endpoint to Claude Code or Codex CLI, or use the `arc mcp` stdio bridge.

## Principle: three entry points, four gates

### Three entry points for the same data

The official [Agent Access](https://www.arcblock.io/en/docs/agent-access/) docs give three ways to connect:

| What your client speaks | Entry point |
|---|---|
| MCP | `POST <host>/mcp`, streamable HTTP, stateless |
| Plain HTTP | `POST <host>/api/afs/rpc`, a JSON-RPC envelope |
| Plain text | `GET <host>/llms.txt`, a pointer to the other two |

All three reach the same data. We use `/mcp`.

### The four gates (what a successful call must pass)

| # | Gate | Decided by | Failure looks like |
|---|---|---|---|
| 1 | Method allowlist | The runtime | `401` + `WWW-Authenticate` |
| 2 | Credential | Your bearer token / session cookie | `401` + `WWW-Authenticate` |
| 3 | **Path policy** | **Did the blocklet open this path to network clients?** | `200` + `isError` + `AFS_FORBIDDEN` |
| 4 | Provider capability | What the path's provider implements | `200` + `isError` + unsupported |

**A credential does not clear all four gates.** It only clears gate 2; gates 3 and 4 can still reject you, even as owner.

Anonymous callers can use `initialize`, `tools/list`, `resources/list`, `prompts/list`, and `tools/call` for `afs_read` / `afs_list` / `afs_search` / `afs_stat` / `afs_explain`.
Anonymous callers cannot call `afs_write`, `afs_delete`, or `afs_exec`.

One important local exception: **a loopback socket peer on the same machine (Node runtime) is treated as operator**, so local write tools respond without a credential. That exists only on this machine; a deployed remote is different.

## Do it: inspect MCP with curl, then connect an agent

First confirm the `tutorial` instance is alive (it should carry `arcblock-tutorial-demo` on port 4939):

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
arc service list
```

### 1. Without any client, call `tools/list`

```bash
curl -sS -X POST http://localhost:4939/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' \
  | python3 -c 'import sys,json; print([t["name"] for t in json.load(sys.stdin)["result"]["tools"]])'
```

My output (`tutorial` instance, beta.91):

```text
['channel_session', 'channel_wait', 'channel_post', 'afs_read', 'afs_list', 'afs_write', 'afs_delete', 'afs_search', 'afs_exec', 'afs_stat', 'afs_explain']
```

You should see at least the **eight `afs_*` tools**: `afs_read`, `afs_list`, `afs_search`, `afs_stat`, `afs_explain`, plus the authenticated `afs_write`, `afs_delete`, `afs_exec`.
The three `channel_*` here are extra channel tools from my local instance.

Two details:

- **You do not need `initialize` first**: the endpoint is stateless; anonymous `tools/list` works directly and there is no `mcp-session-id` to store.
- To see the full JSON, drop the `python3` filter. The response is large; filter with `jq` or python.

### 2. Use `tools/call` to look at `/work`

We wrote `/work/hello-afs.md` in post 1. If you deleted it, write it again:

```bash
arc afs write /work/hello-afs.md \
  --content $'# Hello AFS\n\nFirst file from the tutorial.' \
  -i tutorial
```

Now list `/work` from an agent's point of view:

```bash
curl -sS -X POST http://localhost:4939/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"afs_list","arguments":{"path":"/work"}}}'
```

The response I got (body):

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

Then read its content:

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

**You have now made the exact kind of call an agent makes**: `tools/list` to discover tools, then `tools/call` for `afs_read`.
**Judge success by `result.isError`** — HTTP 200 alone is not success. For example, writing a path that has not been opened may return HTTP 200 but `result.isError: true`, with `AFS_FORBIDDEN` in the text.

### 3. Connect a real MCP client

#### Claude Code (if installed)

```bash
claude mcp add --transport http arc http://localhost:4939/mcp
claude mcp list
```

#### Codex CLI

```bash
codex mcp add arc --url http://localhost:4939/mcp
codex mcp list
```

The connection is anonymous, so read tools work immediately. To go beyond anonymous access, follow the official OAuth login flow:

```bash
claude mcp login arc
# or
codex mcp login arc
```

Login opens a consent page in a browser and asks you to choose an access level; the credential is a `blocklet-…` prefix bearer token.
**Even after login you do not automatically get write access** — the blocklet must also have opened that path to network clients.

#### Clients that only speak stdio

If your client only supports stdio MCP, use ARC's built-in bridge:

```bash
arc mcp          # bridge to the local daemon (starts/reuses it as needed)
```

It bridges stdio MCP to the **local** daemon. If the client can speak streamable HTTP, point it at the `/mcp` URL above.

### 4. A different host means the production access model

After deploying a Blocklet, its address is `https://<host>/mcp`.
The discovery document is at `https://<host>/.well-known/mcp.json`; authorization documents are `/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`.
CLI / CI without a browser uses **device grant**: start device authorization → a human approves in a browser → obtain a `blocklet-…` access key from the token endpoint → send it as `Authorization: Bearer …`.

We will not cover those details here; the official docs do:

- [Connect a client](https://www.arcblock.io/en/docs/agent-access/connect-a-client/)
- [Connect your tool](https://www.arcblock.io/en/docs/agent-access/clients/)
- [Authorize a client](https://www.arcblock.io/en/docs/agent-access/authorize-a-client/)
- [Credentials without a browser](https://www.arcblock.io/en/docs/agent-access/device-grant/)
- [Access tiers](https://www.arcblock.io/en/docs/agent-access/access-tiers/)

## Self-check

- [ ] Name the three entry points for the same data.
- [ ] Recite the four gates and why a credential is not enough.
- [ ] Do `tools/list` and a `tools/call` for `afs_read` with curl, without looking.
- [ ] Know that `result.isError` is the place to judge whether `tools/call` succeeded.
- [ ] Know that loopback operator is a local special case and does not apply remotely.
- [ ] Know that a credential belongs to one blocklet, not a global credential.

## If it fails

| Symptom | Check first |
|---|---|
| `Connection refused` | Is `tutorial` up? Is the port still 4939? Run `arc service list` |
| 401 + `WWW-Authenticate` | You called a method that is not allowed anonymously (e.g. `afs_write`), or the credential is invalid |
| 200 but `isError: true` | Read the text: `AFS_FORBIDDEN` is path policy; "unsupported" is provider capability |
| `tools/list` is missing tools | Check what the Blocklet declared; different blocklets expose different tool lists |
| Claude/Codex is not installed | Skip step 3; curl has already verified the core |

## Further reading

- [Agent Access overview](https://www.arcblock.io/en/docs/agent-access/)
- [Understand agent access](https://www.arcblock.io/en/docs/agent-access/understand/)
- [Tools](https://www.arcblock.io/en/docs/agent-access/tools/)
- [AFS over HTTP](https://www.arcblock.io/en/docs/agent-access/afs-over-http/)
- [Discovery surfaces](https://www.arcblock.io/en/docs/agent-access/discovery-surfaces/)
- Our earlier series: [ARC: From Zero to Practice](/en/series/arc-from-zero/)

Next: tie the five labs into one acceptance pass — [Graduation checklist and cleanup](/en/blog/arcblock-hands-on-06-graduation/).
