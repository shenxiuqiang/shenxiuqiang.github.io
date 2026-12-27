---
title: 'ArcBlock Hands-On Labs 6: Graduation Checklist and Cleanup'
description: 'Tie the first five labs into one re-runnable checklist: one command per layer, ten self-test questions, the boundary between local acceptance and deployment, and how to clean up the temporary instances.'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 7
tags: ['ARC', 'AFS', 'Blocklet', 'Tutorial']
cover: '/images/covers/arcblock-hands-on-06-graduation-en.jpg'
---

Congratulations on reaching the end. This post teaches no new concept. It does three things:

1. A **"capability → command → pass condition"** table tying the first five posts together;
2. Ten self-test questions to verify you truly understand the **principles**;
3. Where to go after local acceptance, and how to clean up the lab environment.

## One command per layer

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
cd ~/arc-hands-on
```

| Layer | Command | Pass condition |
|---|---|---|
| Instance | `arc service list` | `tutorial` and `site` show STATUS up, on ports 4939 / 4941 |
| AFS path | `arc afs ls / -i tutorial` | You see real mounts such as `/work`, `/spaces` |
| AFS capability | `arc afs read /work/.meta/.capabilities -i tutorial` | `read: true`; note `search: false` |
| AFS read/write | `arc afs read /work/hello-afs.md -i tutorial` | Reads back `# Hello AFS` (write it again if deleted) |
| Blocklet DSL | `arc dsl validate ./arcblock-tutorial-demo` | `Passed DSL validation` |
| Blocklet check | `arc blocklet check ./arcblock-tutorial-demo --profile minimal-app` | `Passed blocklet check (minimal-app)`, AUP pages 3, agents 1 |
| Blocklet inspect | `arc blocklet inspect ./arcblock-tutorial-demo` | Prints id, version, did, status |
| Web Device lint | `arc dsl lint ./arcblock-tutorial-site` | `Passed DSL lint` |
| Web Device build | `arc blocklet build ./arcblock-tutorial-site` | `Published … file(s)`; `dist/` exists |
| Identity | `arc did list -i tutorial` | A line `developer DID=… TYPE=developer` |
| Space data | `arc space list -i tutorial --scope all` | Both instance and user spaces show a root path |
| Space tree | `arc space tree arcblock-tutorial-demo -i tutorial --scope instance` | Files under `settings/settings-shell/...` |
| MCP discovery | `curl … /mcp` `tools/list` | At least 8 `afs_*` tools |
| MCP read | `tools/call` → `afs_read /work/hello-afs.md` | `content[0].text` contains `# Hello AFS`; `isError` is not true |
| Web page | Open the blocklet URL in a browser | `A tiny complete app.` plus App / Agent / Settings navigation |
| Web Device page | Open the site URL in a browser | `Hello, Web Device` |

## One-pass rerun from zero

If you want to run the entire lab again, here is the **minimal command sequence** (assuming arc is installed):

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

# 3. Web Device site (after creating the files from post 3)
arc dsl validate ./arcblock-tutorial-site
arc blocklet check ./arcblock-tutorial-site
arc blocklet build ./arcblock-tutorial-site

# 4. Run
arc service stop --instance tutorial
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 \
  --blocklet ./arcblock-tutorial-demo
arc service start --instance site --home /tmp/arc-hands-on-site-home --port 4941 \
  --blocklet ./arcblock-tutorial-site
```

Then the two curl calls from post 5: `tools/list` and `afs_read`.

## Ten self-test questions

If you can answer 8 or more in your own words, you have a portable mental model:

1. What is the relationship between ARC, AFS, and Blocklets? What does each own?
2. How does an AFS path route to a provider? Where does `mount` come in?
3. What is the difference between `list`, `search`, and `query`? Why is `search: false` not "the file is missing"?
4. What are a Blocklet **package** and an **instance**?
5. What do `arc dsl validate` and `arc blocklet check` each check?
6. Why is `arc blocklet dev` not a local HTTP server? What does `arc blocklet build` do?
7. What is the difference between AUP and Web Device? What happens without `.route/web`?
8. What are DID, DID Space, and Data Space? Why does a DID in a path not mean permission?
9. Why does the CLI not see `/user`, `/tmp`, or `/space`? Under what conditions do those views appear?
10. Who decides each of the four gates? Why might an owner credential still fail to write?

## After local acceptance: where to go next

### Build output and the publishing boundary

`arc blocklet build ./arcblock-tutorial-site` already put build output in `dist/`.
**Local acceptance does not mean it has been published.** The official docs separate publishing paths clearly:

| Path | When it is needed | Status |
|---|---|---|
| `arc blocklet run` / `arc service start --blocklet` | Everyday local acceptance | The verified starting point |
| `arc deploy <path> --publish` | Local DID Space publish | Needs a snapshot secret (e.g. `AFS_DID_SPACE_SNAPSHOT_SECRET`) |
| `arc deploy <path> --server <url>` | Remote DID Space publish | Marked experimental / unverified in the official docs |
| `arc blocklet deploy <dir> --project <name>` | Cloudflare Pages | Platform path; needs your own CF credentials |

Remember the official warning: **deployment cannot replace running locally.** Before actually publishing, read [Publish and deploy](https://www.arcblock.io/en/docs/blocklets/publish-deploy/) and verify each item in your own environment. Do not call "it runs locally" "it is deployed".

### Official starting points for going deeper

| To learn next | Start here |
|---|---|
| AFS contract and providers | [AFS core contract](https://www.arcblock.io/en/docs/afs/core-contract/) · [Author a provider](https://www.arcblock.io/en/docs/afs/author-a-provider/) |
| AUP DSL, events, bindings | [AUP concepts](https://www.arcblock.io/en/docs/aup/concepts/) · [DSL language reference](https://www.arcblock.io/en/docs/aup/dsl-language-reference/) |
| Web Device content objects and sites | [Content objects](https://www.arcblock.io/en/docs/web-device/content-and-objects/) · [Site configuration](https://www.arcblock.io/en/docs/web-device/site-configuration/) |
| Identity and data spaces | [Caller context](https://www.arcblock.io/en/docs/identity-data-spaces/caller-context/) · [Session data](https://www.arcblock.io/en/docs/identity-data-spaces/session-data/) |
| Agent Access authorization and device flow | [Authorize a client](https://www.arcblock.io/en/docs/agent-access/authorize-a-client/) · [Device grant](https://www.arcblock.io/en/docs/agent-access/device-grant/) |
| Official CLI reference | [ARC CLI](https://www.arcblock.io/en/docs/arc-cli/) · `arc <cmd> --help` |
| Deeper articles | Our [ARC: From Zero to Practice](/en/series/arc-from-zero/) series, starting with the [ARC technology overview](/en/blog/arc-tech-overview/) |

### A worthwhile extra exercise

Replace the content of `/work/hello-afs.md` with three lines of your own, then:

1. Confirm it with `arc afs read …`;
2. Read it again through MCP with the `tools/call` from post 5;
3. Change the copy in `arcblock-tutorial-demo`'s `.aup/app.aup` to a sentence of your own, run `dsl validate` again, restart the instance, and refresh the page.

After those three actions you have completed the full loop "write → observe from two angles → edit → revalidate → rerun". That is more useful than reading ten conceptual articles.

## Clean up the lab environment

When you are done, remove this series' temporary instances and directories.

First confirm the names you are about to delete are **this series'** ones, not your everyday instances:

```bash
arc service list
```

Then:

```bash
arc service stop --instance tutorial
arc service stop --instance site

arc service delete --instance tutorial --yes
arc service delete --instance site --yes
```

`arc service delete` removes an instance's **record and data** (the data lives in `/tmp/arc-hands-on-home` or `/tmp/arc-hands-on-site-home`).
`--yes` skips the confirmation prompt; you can also run `arc service delete --instance tutorial --dry-run` first to see what it would remove.

Finally clean up files:

```bash
rm -rf ~/arc-hands-on /tmp/arc-hands-on-instances
```

> Confirm these are the temporary paths you created before deleting. If you created a DID Space elsewhere in post 4, do not remove it by mistake.
> `ARC_INSTANCES_DIR` is only a temporary registry for this shell; it disappears when the terminal exits.

## You made it

From installing `arc` to letting an agent read your file over MCP, you have walked through all five ARC layers by hand:

```text
arc CLI → ARC instance → AFS path / provider
                      → Blocklet (package / instance)
                      → AUP / Web Device
                      → DID / DID Space
                      → Agent Access / MCP
```

Next time you read the official docs, you will not be memorizing nouns — you will be looking for **where the contract for this layer lives**. That is the end of this hands-on introduction, and the start of your own deeper research.
