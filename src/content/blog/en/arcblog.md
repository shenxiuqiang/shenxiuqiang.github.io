---
title: 'ArcBlog: Make Your Blog a Node You Own'
description: 'ArcBlog is a self-hosted, DID-native, Markdown-first publishing Blocklet on ARC. Content lives in AFS, AUP drives both the human page and the Agent surface, and content hashes, Ed25519 signatures, portable exports and CSS-only themes make “your blog” something structurally yours.'
pubDate: '2026-12-28'
category: 'product'
tags: ['ArcBlog', 'ARC', 'Blocklet', 'AFS', 'AUP', 'DID', 'Self-hosting', 'Open Source']
cover: '/images/covers/arcblog-en.jpg'
---

> This article is based on the public ArcBlog repository README, architecture notes and platform-boundary documentation. ArcBlog is currently a pre-1.0, self-hosted release candidate rather than a mature hosted SaaS. I separate what is implemented, what is a prototype, and what still needs verification.

We usually treat “my own blog” as a simple checklist: a domain, my posts, my visual style.

Then we look at the back office. The posts live in a platform database, comments and subscriptions belong to the platform, the theme uses its plugin format, an algorithm chooses what gets seen, and even an Agent that wants to read the site has to use whatever API the platform is willing to expose. You own an account — not necessarily the publishing relationship.

I once described ArcBlog as a product idea in [The ArcBlock Ecosystem](/en/blog/arcblock-ecosystem/). It now has public code, a working prototype, and a set of docs that are honest about what works and what does not. This article takes that idea and moves it closer to engineering reality.

## What it is

**ArcBlog is a blog Blocklet you can run yourself.** One ArcBlog instance is one blog on your own ARC node. The content is yours, the site readers see is yours, and the node you control handles theme installation, content operations, and public read access.

The terms that matter:

- **Markdown-first**: writing in Markdown is the primary path; posts are the site's first-class content;
- **AFS**: Agentic File System. Posts, pages, categories and node projections live in your own AFS space rather than a platform-owned site database;
- **AUP / Web Device**: AUP describes the page and its interactions declaratively. It becomes a website in the browser and can also expose a controlled Agent surface through the runtime;
- **DID-native**: DID is not a decorative login button. It is the language for authors, nodes and signing relationships. Today this includes DID identifiers, content signatures and `did:abt` key binding — not a claim that every capability already has DID login wired in;
- **Blocklet**: the composable application and instance unit of ARC.

More precisely: **ArcBlog is not just another place to write Markdown. It is a publishing path that keeps content, interface, signatures, themes and the Agent interface as close as possible to one node you control.**

It is made of two sibling repositories:

| Repository | Responsibility |
| --- | --- |
| [ArcBlog](https://github.com/arcblog/ArcBlog) | The blog and its built-in `network/` service: site, console, AFS data, content lifecycle, signing, theme install/activation, plus theme market and content discovery |
| [ArcBlog-theme](https://github.com/arcblog/ArcBlog-theme) | The theme kit: the `arcblog.theme.v1` contract, validation, deterministic packaging and reference themes |

The repositories are developed as siblings; the former standalone `ArcBlogHub` now lives at `ArcBlog/network/`. The architecture diagram and trust boundaries are in the organization's [ARCHITECTURE.md](https://github.com/arcblog/.github/blob/main/ARCHITECTURE.md).

## What it can do

### Write and publish: content has a lifecycle

ArcBlog supports draft, published, archived and soft-deleted states. Beyond posts, it manages pages, categories, tags, homepage hero records and media records, and produces public outputs such as RSS.

Content is not buried in some opaque database table: in the instance you see AFS paths and records. `posts/` holds published posts only; `drafts/` holds drafts and archived material. Private paths such as `page-drafts/`, `config/` and `media/` are declared separately from public ones in `blocklet.yaml`.

One thing worth saying early: the console can write drafts and edit content, but the publishing path with a **real author signature** goes through an operator CLI. That is the current platform boundary and architectural choice, not a promise that clicking a button in the browser automatically proves authorship. ArcBlog chooses to state that plainly.

### A reader surface without a platform account

Published content has stable URLs and can be read anonymously. Categories, tags and RSS come from the same content. A reader's own reading list lives in the **caller's `/user` DID Space projection**, not in a shared site-wide user table.

The point is not that accounts do not exist. The point is a more restrained account relationship: reading does not require handing over an account to a platform first, and the node has little incentive to turn readers into its own data asset.

### Content integrity: hashes, signatures and a portable export

Every post has a `contentHash`: SHA-256 over its normalized title, body, summary, category and tags. It tells you whether the bytes changed — not whether the content is true, correct or original.

An optional Ed25519 signature covers the slug, contentHash, authorDid and version. If the signer claims a `did:abt` identity, the public key must derive that same `did:abt` address. `arcblog-verify` checks it independently, and a public bundle can be checked offline:

```bash
node scripts/arcblog-export.mjs export --out arcblog-public.export.json
node scripts/arcblog-export.mjs verify --file arcblog-public.export.json
```

`arcblog.portable-export.v1` packages public posts, pages, categories, public node projections and the publicly active theme pointer with a SHA-256 manifest. It deliberately excludes drafts, config, agent grants, media indexes and all key material.

It is not magic trustlessness: the bundled public keys are TOFU, and a hash proves neither truth, availability nor copyright. The export is not an encrypted backup, ArcSpace, or an on-chain attestation.

### A public surface for agents

ArcBlog is not only a page for humans. The repository declares a read-only `arcblog-agent`: its AFS tools cover only the public `posts/`, `categories/` and `node/` prefixes, with `read/list/stat`, a depth limit and a token budget. It has no write, delete or exec capability.

The runtime also provides `/p/llms.txt` and an MCP surface. Write tools are closed by default and need an explicit, expiring grant; high-risk operations such as `agent.admin` always stay closed. An Agent can discover other nodes through a chain-registry projection and then read their public content at the address the node itself advertises.

In short: **one public content surface for people and Agents. But the Agent does not need your admin token, and certainly not a shell on your host.**

### Themes: a separate presentation layer, not arbitrary scripts

ArcBlog-theme generates and validates theme packages: `theme.json` declares the version, author, compatibility range and `capabilities: ["css"]`. A package may contain only the manifest, design tokens, CSS and a static preview. Builds are deterministic: the same source produces the same archive bytes and SHA-256.

Themes are installed into an admin-only AFS theme store. Only an explicit activation writes the guest-readable `theme-state/current.json`; switching and rollback are separate operations. The Network service built into ArcBlog can create and sign an install intent; the ArcBlog CLI verifies it and supports pinning the key id with `--market-key`.

“CSS-only” is not “entirely harmless”: CSS can still change layout and visuals. That is why an admin installs and reviews a theme, and why an install intent is neither payment nor a licence. But a theme cannot use its appearance as permission to run arbitrary JavaScript or rewrite your posts.

### Built-in Network: content discovery and a theme market in the node

On 2026-12-28, the former standalone ArcBlogHub moved into ArcBlog's `network/` directory. It is no longer a separate repository or separate service product: every ArcBlog checkout now carries it, and you can start its local HTTP service when you need it.

```bash
npm run network          # http://127.0.0.1:4310
```

Network reads other nodes' public posts over guest AFS RPC and shows only the title, summary, source and outbound link — not a full copy. It also provides the theme catalogue, static previews, upload validation, Ed25519-signed install intents, and a default-off single-merchant TBA invoice flow. Its source and package state defaults to `~/.arcblog/network`, outside AFS, Git and the blocklet build output. It reads the theme contract from the sibling `ArcBlog-theme` checkout.

It remains an optional local process, not an AUP top-menu page. The previous-stage proposal — public per-node curation, a public Network menu, a Node NFT reference gate and a Theme NFT listing gate — is not implemented yet. What you can use here is the former ArcBlogHub's completed functionality. The API and limits are in [`network/README.md`](https://github.com/arcblog/ArcBlog/blob/main/network/README.md).

### Node discovery: a staking list, not a platform backend

A node can also stake its studio NFT to a common factory address. Query staking records for that address and you get a node registry; a node's public endpoint information is recorded in its public projection and NFT data.

This is not algorithmic recommendation, and it does not guarantee that a node is honest or its content is good. It is a verifiable layer for “who is running a node.” What is worth reading today is left to readers and their own Agents — no central owner holds the only front page.

## What makes it different

|  | A conventional hosted blog | ArcBlog |
| --- | --- | --- |
| Unit | An account on a platform | An ARC Blocklet instance you deploy |
| Content | Records in a platform database | AFS records in your own node, with an explicit export |
| Pages | Platform templates and plugins | AUP / Web Device; the same declarative surface also backs the Agent tool surface |
| Trust | Mostly platform promises and moderation | Recomputed contentHash, verifiable signatures, `did:abt` key binding and documented boundaries |
| Discovery | A platform directory, ranking and recommendation | An optional on-chain staking registry; aggregation belongs to each reader's own Agent |
| Themes | Usually executable plugins | CSS-only packages, deterministic digests, signed install intents, explicit activation and rollback |
| Readers | Accounts, subscriptions and profiles owned by a platform | Public content reads anonymously; private bookmarks live in the reader's own DID Space |

The difference from a SaaS blog is not whether it has an editor. It is **who holds the roots of execution, data and trust**. ArcBlog is not trying to beat WordPress or Ghost on feature count on day one; it makes a different trade-off.

## Strengths and costs

Five strengths explain the project:

1. **Ownership is structural.** Content lives in AFS, the instance is yours, and leaving is supported by a verifiable export — not just a “download posts” button.
2. **People and Agents share one source of truth.** AUP pages, the public read surface and the MCP/Agent tools are not three manually maintained copies of content.
3. **Verification is bounded.** If the content, signature, version or `did:abt` key pairing changes, the verifier can tell. It does not pretend to judge whether the writing is good.
4. **A small dependency surface.** The AUP application itself has no runtime dependencies; the theme kit is separate; content discovery and the theme market are the built-in `network/` service, started when needed.
5. **The boundaries can be written down.** The docs name platform prohibitions, fallbacks, unverified probes and known defects — not just the happy path.

The costs are just as real:

- you need the ARC runtime and a local instance; this is not signing up for an account;
- it remains a pre-1.0 release candidate; it cannot promise to be as stable as a mature hosted CMS;
- the signed publishing path and chain-based node lifecycle need a CLI or wallet;
- DID Connect login, independent VC licences, on-chain content anchoring, Passkey/HSM workflows and similar capabilities are not verified product features yet;
- the Network TBA invoice flow is a default-off prototype; theme NFTs, revenue splits, “buy an NFT to list”, a public Network menu and per-node curation are **not implemented**;
- anonymous public reads and guest AFS permissions are declarations ArcBlog makes on the current ARC platform. They are not automatically true because a project says “decentralized.”

## Who it is for — and how to begin

ArcBlog is for people who want their blog to be software they actually run: independent writers, hands-on developers, people studying ARC / AFS / AUP / DID, Agent builders and theme designers.

If you want zero-operations hosting, a mature plugin ecosystem or an enterprise editorial workflow, it is not that product today. It is a publishing Blocklet with a clear direction, now open to public scrutiny.

The first steps are two clones and starting the optional Network:

```bash
mkdir arcblog-workspace && cd arcblog-workspace
git clone https://github.com/arcblog/ArcBlog.git
git clone https://github.com/arcblog/ArcBlog-theme.git
cd ArcBlog && npm install && npm run network
```

The README, [ArcBlog getting started](https://github.com/arcblog/ArcBlog/blob/main/docs/00-getting-started.md) and [architecture and boundaries](https://github.com/arcblog/.github/blob/main/ARCHITECTURE.md) explain the next steps, tests and platform prerequisites. ArcBlog is Apache-2.0; the theme kit and the migrated Network subtree are MIT. The constraints are in the repositories; verify them and tell us what we missed.

**A blog as a node you own** is not a slogan. It means we can answer where the content lives, where the page comes from, who signed what, what an Agent can see, and what comes with you when you leave — using paths and records you can actually inspect.
