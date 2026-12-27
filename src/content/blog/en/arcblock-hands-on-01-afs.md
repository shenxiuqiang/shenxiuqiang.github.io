---
title: 'ArcBlock Hands-On Labs 1: Read AFS with arc afs'
description: 'From arc afs explain to reading, writing, and deleting in /work: use a few commands to see paths, mounts, providers, and capabilities — and why list, search, and query are different things.'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 2
tags: ['ARC', 'AFS', 'Tutorial']
cover: '/images/covers/arcblock-hands-on-01-afs-en.jpg'
---

The previous post started the `tutorial` instance. This one does exactly one thing: **show you the four AFS ideas — path, mount, provider, capability — with `arc afs` in your own hands.**

Remember this line from the official docs:

> Treat a path as an interface boundary, not as evidence that "all data lives in one store."

[[Official: AFS overview](https://www.arcblock.io/en/docs/afs/overview/)]

## What you will learn

- What `arc afs explain / ls / stat / read / write / search` do;
- Which part of "path → mount → provider → backend" a path belongs to;
- Where to read `capability`, and what "no search capability" looks like;
- The full write → read → stat → attempt search → delete loop on a `/work` you own.

## Principle: a path is a contract, not a folder

AFS (Agentic File System) unifies different data sources into one **path-addressed** namespace. An operation roughly flows like this:

```text
your /work/hello.md
        │
        ▼
   AFS path routing
        │ prefix match
        ▼
     mount (mount point)
        │
        ▼
    Provider  ← only executes operations it declares
        │
        ▼
     backend data (local files, DID Space, remote APIs…)
```

Three easily confused points:

| Concept | Meaning | Common mistake |
|---|---|---|
| **path** | A virtual address, e.g. `/work/hello.md` | It is not necessarily a disk path |
| **mount** | Hands a path prefix to a provider | `mount add` succeeding does not mean it is readable |
| **Provider** | The module that implements `list` / `read` / `write` / `search` | A provider need not support every operation |

AFS's **core operations** include `list`, `read`, `write`, `delete`, `stat`, `search`, `exec`, `explain`, and so on.
**A provider may implement only some of them**, so "can this path be searched" depends on its own declaration, not on guessing.

- `list`: enumerate a directory.
- `search`: provider-defined full-text search — coverage and ordering are up to the provider.
- `query`: a structured query capability on `/.actions/query`, separate and optional.

## Do it: walk from `/` to `/work`

First make sure the `tutorial` instance is still there. In a new terminal, restore the environment variable:

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
arc service list
```

If you do not see `tutorial`, start it again:

```bash
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939
```

> If you added a Blocklet to this instance after lesson 2, you can `arc service stop -i tutorial` and start it again with `--blocklet`. This lesson does not need a Blocklet.

### 1. Let AFS explain itself

```bash
arc afs explain
```

Excerpt (observed on `arc 2.0.0-beta.91`):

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

Then ask about a specific path:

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

`explain` is how you "read the contract". It changes nothing.

### 2. Look at the root namespace and stat

```bash
arc afs ls / -i tutorial
arc afs stat / -i tutorial
```

You will see the paths really mounted on your instance. On my instance (beta.91), the root included these names:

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

An excerpt of `stat /`:

```text
PATH=/
KIND=...
CHILDREN=...
ACTIONS=mount,unmount,read,list,inspect-context,write,query,aggregate,delete,batchDelete
```

**Your list and numbers will differ.** This is not a fixed demo tree — it reflects the real mounts on your machine. Before using a path, ask: which are system mounts, and which are safe for me to experiment with?

This lesson uses `/work`: a real, writable directory-shaped mount. Confirm read-only first:

```bash
arc afs ls /work -i tutorial
arc afs stat /work -i tutorial
```

### 3. Read the capability (the most important action in this lesson)

Do not guess what a provider can do. AFS puts capability declarations under `.meta/.capabilities`:

```bash
arc afs read /work/.meta/.capabilities -i tutorial | head -60
```

Excerpt (abridged):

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

Notice `search: false`. **That tells us: `/work` will most likely find nothing when searched.**
(Not every provider supports full-text search; coverage is defined by the provider itself.)

### 4. Write → read → stat → search → delete

Write a file inside `/work` (the mount I confirmed was writable):

```bash
arc afs write /work/hello-afs.md \
  --content $'# Hello AFS\n\nFirst file from the tutorial.' \
  -i tutorial
```

```text
OK /work/hello-afs.md
```

Read it back:

```bash
arc afs read /work/hello-afs.md -i tutorial
```

```text
# Hello AFS

First file from the tutorial.
```

Look at its metadata (the size is 42 bytes):

```bash
arc afs stat /work/hello-afs.md -i tutorial
```

```text
PATH=/work/hello-afs.md
KIND=fs:file
SIZE=42
MODIFIED=...
```

Now confirm the `search: false` we just read:

```bash
arc afs search /work Hello -i tutorial
```

What I actually got:

```text
No results found
```

This is not "the file does not exist"; this provider simply does not declare `search`. **Reading capabilities is more reliable than guessing what a command does.**

Finally clean up (after confirming you are deleting the file you just wrote):

```bash
arc afs delete /work/hello-afs.md -i tutorial --yes
```

```text
OK /work/hello-afs.md
```

If you want to keep this file for lesson 5's MCP experiment, **do not delete it yet**; lesson 5 will read it again through MCP.

## Self-check

- [ ] Without looking it up, explain "path → mount → provider → backend".
- [ ] Explain why `arc afs search /work Hello` returns nothing (hint: it is not because the file is missing).
- [ ] Explain the difference between `list`, `search`, and `query`.
- [ ] Know why you should not `write` / `delete` / `exec` on an unknown path.
- [ ] Use `arc afs stat` to confirm that a write actually took effect.

## If it fails

| Symptom | Check first |
|---|---|
| `No data found for path: /work` | Are you on the `tutorial` instance? Did you forget `-i tutorial`? |
| `Path not found: ...` | Does `arc afs ls / -i tutorial` contain that path? Do not guess paths |
| command not found / instance gone after a new terminal | Re-`export ARC_INSTANCES_DIR=...`, then `arc service list` |
| `arc afs search` returns nothing | Read `<path>/.meta/.capabilities` and check whether `search` is `true` |
| `EADDRINUSE` | Port 4939 is taken: pick another (or `--port 0`), and use it consistently |
| `arc afs write` seems to do nothing | Check `stat` / `read`; not every path is writable for your identity |

For the complete manual:

```bash
arc afs --help
arc skill show afs
```

## Further reading

- [AFS overview](https://www.arcblock.io/en/docs/afs/overview/)
- [Get started with AFS](https://www.arcblock.io/en/docs/afs/getting-started/)
- [Inspect a local AFS surface](https://www.arcblock.io/en/docs/afs/local-inspection/)
- [Core contract](https://www.arcblock.io/en/docs/afs/core-contract/)
- [Search and query](https://www.arcblock.io/en/docs/afs/search-and-query/)
- Our earlier series: [ARC: From Zero to Practice](/en/series/arc-from-zero/)

Next: turn scattered files into an application — [Create, validate, and run your first Blocklet](/en/blog/arcblock-hands-on-02-blocklet/).
