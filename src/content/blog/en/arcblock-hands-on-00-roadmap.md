---
title: 'ArcBlock Hands-On Labs 0: Learning Map and Setup'
description: 'Learn ARC by doing: install arc, start an isolated instance, then work through six labs on AFS, Blocklets, AUP / Web Device, identity, and Agent Access. This post gives you the roadmap, a mental model, and your first verifiable command.'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 1
tags: ['ARC', 'AFS', 'Blocklet', 'Tutorial']
cover: '/images/covers/arcblock-hands-on-00-roadmap-en.jpg'
---

The ArcBlock Hands-On Labs series is not another glossary. It is a path you can **actually run**.

We use one disposable local instance from start to finish: install `arc`, start it, inspect AFS, create a Blocklet, build an AUP / Web Device page, look at DID Spaces, and finally let an external AI agent read your data over MCP.

By the end, you should be able to answer three questions on your own:

- What do AFS, Blocklets, AUP, and Web Device each do, and where are their boundaries?
- What is the full command sequence from creating a Blocklet to running it locally?
- How does an agent access resources in an ARC application through MCP?

## The learning path

| Post | What you will build | Key commands | Time |
|---|---|---|---|
| **0** This post | Install `arc` and start the `tutorial` instance | `arc --version`, `arc service start` | 15 min |
| **[1. Read AFS with arc afs](/en/blog/arcblock-hands-on-01-afs/)** | Inspect paths, read capabilities, write a file in `/work` | `arc afs ls / stat / read / write / search` | 25 min |
| **[2. Create and run your first Blocklet](/en/blog/arcblock-hands-on-02-blocklet/)** | Run an app from the `minimal-app` recipe | `arc blocklet create / check / inspect`, `arc dsl validate` | 30 min |
| **[3. Build a page with AUP and Web Device](/en/blog/arcblock-hands-on-03-aup-web-device/)** | Turn an empty directory into a static site that says "Hello, Web Device" | `arc dsl lint`, `arc blocklet build` | 40 min |
| **[4. DID, Session, and DID Space](/en/blog/arcblock-hands-on-04-identity-spaces/)** | See developer DIDs, instance / user spaces, and session views | `arc did list`, `arc space list / tree / path` | 20 min |
| **[5. Connect an agent with MCP](/en/blog/arcblock-hands-on-05-agent-access/)** | Call `tools/list` with curl and let an agent read your file | `POST /mcp`, `tools/call` | 25 min |
| **[6. Graduation checklist and cleanup](/en/blog/arcblock-hands-on-06-graduation/)** | Re-run every check in one pass and know where to go next | `arc blocklet build`, `arc service delete` | 15 min |

The whole series takes about **2–3 hours**; typing through the commands alone should take under an hour.

## A mental map first

These few sentences come from the official [architecture mental model](https://www.arcblock.io/en/docs/architecture/mental-model/). Everything else follows from them:

| Term | The question it answers | Do not mistake it for |
|---|---|---|
| **ARC** | The runtime: mounts providers, runs Blocklets, exposes the CLI and service endpoints | The same thing as AFS |
| **AFS** | "Where is the resource, and which operations does its provider support?" | A disk directory or one database |
| **Blocklet** | "How is an app packaged and run as an instance?" | Just a website |
| **AUP** | "How is an interactive UI described as a declarative semantic tree?" | HTML / CSS or a site content model |
| **Web Device** | "How does a site directory render to static HTML?" | An interactive AUP session |
| **DID / DID Space** | "Who is calling, and which data view may this caller see?" | A DID in a path means authorization |
| **Agent Access** | "How does an external agent discover, connect, authenticate, and call?" | Another kind of UI |

If you remember just one thread:

```text
arc CLI  →  ARC instance  →  AFS path  →  mount  →  Provider  →  real data
                                ↑
                       Blocklet / AUP / Web Device / DID Space
                                ↑
                     external agent connects over MCP
```

For the formal overview, read the official [ARC Architecture](https://www.arcblock.io/en/docs/architecture/) or our earlier [ARC technology overview](/en/blog/arc-tech-overview/).

## Prerequisites

You need:

- a macOS or Linux terminal (Intel / Arm both work);
- `curl`;
- a directory you can write to.

You do **not** need Node.js, an account, a wallet, a DID, a cloud server, or a payment. Everything here runs locally.

### 1. Create a working directory and isolate instance records

```bash
mkdir -p ~/arc-hands-on
cd ~/arc-hands-on
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
```

`ARC_INSTANCES_DIR` keeps this series' instance registry in a temporary directory, so it **will not touch your existing `default` instance**.
It only applies to the current terminal window; run `export` again after opening a new one.

### 2. Install arc and check the version

```bash
curl -fsSL https://arc.arcblock.io/install.sh | bash
arc --version
```

What I saw on 2026-12-27:

```text
2.0.0-beta.91 (28a257dc) 2026-12-03
```

The short commit in parentheses is what really identifies a build. Commands and flags can change between builds — if something does not match, trust your own `arc --help`, exactly as the official docs advise.

If you get `command not found`, open a new terminal; the installer updates your shell profile.

### 3. Look at the command surface

```bash
arc --help
```

The top-level groups used in this series:

| Command | What it manages |
|---|---|
| `arc service` | Start and stop local ARC instances (we use `tutorial` and `site`) |
| `arc afs` | `ls`, `read`, `write`, `stat`, `search`, `explain` … on AFS paths |
| `arc blocklet` | Blocklet create / check / build / run / inspect |
| `arc dsl` | Validate, lint, format AUP DSL |
| `arc did` | Identity |
| `arc space` | Local DID Space data |
| `arc mcp` | Bridge a stdio MCP client to the local daemon |

Do not miss the built-in booklets:

```bash
arc skill list
arc skill show afs    # or mcp / blocklet / daemon
```

### 4. Start an isolated instance

```bash
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939
```

The output includes fields like these (this is real output; use your own port if you changed it):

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

Now add `-i tutorial` to commands that act on it:

```bash
arc afs ls / -i tutorial | head
arc afs stat / -i tutorial
```

You will see paths such as `/work`, `/spaces`, `/web` — **your output may have more or fewer**. That is the real set of providers mounted on your machine, not a fixed demo tree.

> If port 4939 is taken, pick another (or omit `--port` and let the kernel assign one). Use the same port for all following commands.
> Besides `tutorial`, the series also uses a `site` instance in lesson 3.

### 5. The other command you will use: list instances

```bash
arc service list
```

It shows each instance's name, ID, port, and status. `arc service logs -i tutorial | tail` shows recent logs.

## How to read each post

Each post follows the same shape:

1. **What you will learn** — the goals;
2. **The principle** — 3–5 minutes to build the right mental model;
3. **Do it** — ordered steps, copy-paste commands, and **the output I actually saw**;
4. **Self-check** — questions or acceptance commands so you do not "think it worked";
5. **If it fails** — common errors and next steps;
6. **Further reading** — official doc links.

Tick the self-check before moving to the next post.

## Versions and boundaries

- Tested on macOS, `arc 2.0.0-beta.91 (28a257dc) 2026-12-03`, 2026-12-27.
- The official docs snapshot (2026-12-26) mostly uses examples based on `2.0.0-beta.28` / `2.0.0-beta.48`. The concepts and main path are stable, but **output, ports, URLs, and a few flags** may have drifted.
- This series only does **local read-only inspection plus writes inside your own `/work`**. No remote deployment, on-chain transactions, or changes to someone else's environment.

## Next

Start with post 1 and let `arc afs explain` introduce you to ARC's path world:

→ [Read AFS with arc afs](/en/blog/arcblock-hands-on-01-afs/)
