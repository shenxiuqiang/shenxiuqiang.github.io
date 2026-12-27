---
title: 'ArcBlock Hands-On Labs 2: Create, Validate, and Run Your First Blocklet'
description: 'Scaffold a Blocklet from the minimal-app recipe, walk through dsl validate → blocklet check → local run, and tell package from instance, dev from run, build from deployment.'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 3
tags: ['ARC', 'Blocklet', 'AUP', 'Tutorial']
cover: '/images/covers/arcblock-hands-on-02-blocklet-en.jpg'
---

Post 1 was about resources; this one is about **applications**.

With four commands you will go from an empty directory to a Blocklet **you can open locally**:

```bash
arc blocklet create ./arcblock-tutorial-demo --recipe minimal-app --name arcblock-tutorial-demo
arc dsl validate ./arcblock-tutorial-demo
arc blocklet check ./arcblock-tutorial-demo --profile minimal-app
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 --blocklet ./arcblock-tutorial-demo
```

## What you will learn

- **A Blocklet is ARC's application packaging and runtime unit**: the package is the artifact, the instance is the running state;
- What `dsl validate` and `blocklet check` each prove after scaffolding from a recipe;
- Why `arc blocklet dev` is **not** a local server;
- How `arc service start --blocklet` attaches your Blocklet to the instance and lets you accept it in a browser.

## Principle: package and instance are not the same thing

Keeping these two words apart is the key to everything in ARC:

| Term | What it refers to | Where it lives |
|---|---|---|
| **Blocklet package** | The source and manifest you write: `blocklet.yaml`, pages, AUP, components, agents… | A directory |
| **instance** | The concrete state of a package after it is run/deployed | ARC runtime / DID Space |

`blocklet.yaml` is a package's identity card:

```yaml
specVersion: 2
id: arcblock-tutorial-demo
name: arcblock-tutorial-demo
did: did:blocklet:arcblock-tutorial-demo
version: 0.1.0
```

The local development loop recommended by the docs:

```text
create → dsl validate → blocklet check → blocklet run / service start --blocklet → accept in a browser
                                             (build → publish is a separate path afterwards)
```

Four easily confused commands:

| Command | What it actually does |
|---|---|
| `arc blocklet dev <dir>` | **Only scans conventions** and reports; starts no HTTP |
| `arc blocklet build <dir>` | Writes output into `dist/`; opens no browser |
| `arc blocklet run <dir>` | Starts/reuses the daemon and serves this Blocklet |
| `arc service start --flag` | Uses a named instance to host it (persistent; handy for this lab) |

## Do it: from a recipe to an application you can open

### 0. Back to the working directory and environment

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
cd ~/arc-hands-on
arc service list
```

Make sure `tutorial` is still here. If not, start it as in post 0 first.

### 1. Read the recipe before running it

```bash
arc blocklet recipe list
arc blocklet recipe explain minimal-app
```

`minimal-app` means "a tiny complete app with one web page, one AUP app, one agent, and generated settings". Its capabilities are:

```text
web, aup, agent, settings
```

It generates **18 files**. Knowing what a recipe will give you before scaffolding beats accepting it blindly.

### 2. Create the package

```bash
arc blocklet create ./arcblock-tutorial-demo --recipe minimal-app --name arcblock-tutorial-demo
```

Actual output:

```text
Created minimal app blocklet "arcblock-tutorial-demo" with 18 file(s).
Next: arc dsl validate /private/tmp/arcblock-tutorial-demo
```

(That last line is the **absolute path at creation time**; yours will differ. All commands below use relative paths from `~/arc-hands-on`.)

Take a look at what you got:

```bash
find arcblock-tutorial-demo -type f | sort
```

```text
arcblock-tutorial-demo/blocklet.yaml
arcblock-tutorial-demo/package.json
arcblock-tutorial-demo/.aup/app.aup
arcblock-tutorial-demo/pages/index/layout.aup
arcblock-tutorial-demo/.web/components/app-hero/manifest.json
arcblock-tutorial-demo/.web/components/app-hero/render.js
arcblock-tutorial-demo/.web/components/app-hero/style.css
arcblock-tutorial-demo/agents/app-agent/agent.dsl
arcblock-tutorial-demo/agents/app-agent/system.md
arcblock-tutorial-demo/seed/settings/settings-shell/app/settings.aup
...
```

Read the source files, don't edit generated JSON:

| File | Role |
|---|---|
| `blocklet.yaml` | package id / name / DID / version |
| `.aup/app.aup` | AUP app DSL source (Home, Agent, Settings pages) |
| `pages/index/layout.aup` | the web home page layout DSL source |
| `.web/components/app-hero/*` | web component source |
| `agents/app-agent/agent.dsl` | one AI agent declaration |
| `seed/settings/.../settings.aup` | settings page source |

### 3. Validate first, then run

```bash
arc dsl validate ./arcblock-tutorial-demo
```

```text
Passed DSL validation
  path: /private/tmp/arcblock-tutorial-demo
  files: 16
```

```bash
arc blocklet check ./arcblock-tutorial-demo --profile minimal-app
```

```text
Passed blocklet check (minimal-app)
  dir: /private/tmp/arcblock-tutorial-demo
  AUP pages: agent, home, settings
  web sections: 1
  agents: 1
  settings files: 5
```

`dsl validate` checks **DSL syntax/semantics**; `blocklet check` checks whether the package meets the **recipe/profile capability contract**. Pass both, then take a quick look with inspect:

```bash
arc blocklet inspect ./arcblock-tutorial-demo
```

```text
Blocklet: arcblock-tutorial-demo (arcblock-tutorial-demo)
  path:    /private/tmp/arcblock-tutorial-demo
  version: 0.1.0
  did:     did:blocklet:arcblock-tutorial-demo
  status:  unpublished (run `arc blocklet build`)
```

> `status: unpublished` is normal: you have only made a local package, not built or published it.
> If you forget `--profile minimal-app`, the default profile is `basic`, and the check fails (e.g. no web section).

### 4. Run it on the same tutorial instance

The `tutorial` from post 1 has no Blocklet. Stop it, then start again with `--blocklet`:

```bash
arc service stop --instance tutorial
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 --blocklet ./arcblock-tutorial-demo
```

The terminal prints something like:

```text
AFS Service started
  ...
  Blocklet: arcblock-tutorial-demo
    http://arcblock-tutorial-demo.localhost:4939/
    http://localhost:4939/?blocklet=arcblock-tutorial-demo    (Safari / universal)
  Instance: tutorial
  ...
  Sources:  /.../arcblock-tutorial-demo
```

Open one of the printed URLs (the subdomain form, or the `?blocklet=` "universal" form). You should see the title `arcblock-tutorial-demo`, navigation `App` / `Agent` / `Settings`, and the text `A tiny complete app.`

> I verified both URLs in headless Chrome on beta.91: both load the AUP content. `curl` only gets a JS shell, so **do not judge failure by whether the static HTML contains that sentence**.
> If the subdomain does not resolve, use `http://localhost:4939/?blocklet=arcblock-tutorial-demo`.

### 5. Read the Blocklet source

Open `.aup/app.aup`; the first lines are the home page and navigation:

```aup
app "arcblock-tutorial-demo" {
  default home

  shell {
    header {
      brand "arcblock-tutorial-demo" -> href "/"
      action "App" -> page home
      action "Agent" -> page agent
      action "Settings" -> page settings
    }
  }

  page home "Home" {
    card "A tiny complete app." {
      text "This blocklet has one web page, this AUP app, one agent, and one generated settings shell."
      ...
    }
  }
}
```

`pages/index/layout.aup` decides the home layout of the web site:

```aup
page index {
  web-page page {
    section hero slot=hero component=app-hero
  }
}
```

Both AUP files describe two faces of the same Blocklet: **it can be an interactive AUP app, and it can also have a web home page**. Post 3 isolates Web Device to look at that side.

### 6. (Optional) Change one string and verify

Change `A tiny complete app.` in `.aup/app.aup` to a sentence of your own, then:

```bash
arc dsl validate ./arcblock-tutorial-demo
arc service stop --instance tutorial
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 --blocklet ./arcblock-tutorial-demo
```

Refresh the browser and your sentence appears. **I changed the `.aup` copy to Chinese and confirmed: restarting the instance is required before a refresh picks up the change.** Do not skip this after editing AUP.

## Self-check

- [ ] Explain Blocklet package vs instance in one sentence.
- [ ] Say what `dsl validate` and `blocklet check` each check.
- [ ] Explain why `arc blocklet dev` cannot be used as a local server.
- [ ] Without looking, complete create → validate → check → start → browser acceptance.
- [ ] Change an AUP sentence, validate again, restart the instance, and see it in the page.

## If it fails

| Symptom | Check first |
|---|---|
| `arc blocklet check` fails on profile | Did you forget `--profile minimal-app` (default is `basic`)? |
| Browser shows 404 / something else | Use the printed URL and port 4939 for `tutorial`; also try the `?blocklet=` form |
| Port in use | Pick another port, or stop the instance holding it (`arc service list`) |
| AUP edit not visible after refresh | Run `dsl validate` again, `arc service stop`, and restart the instance |
| Want the manifest or file list | `arc blocklet inspect <dir>`, or `arc blocklet inspect --help` |

## Further reading

- [Blocklets: Get started](https://www.arcblock.io/en/docs/blocklets/getting-started/)
- [Create and run locally](https://www.arcblock.io/en/docs/blocklets/create-run-locally/)
- [Check, build, and inspect](https://www.arcblock.io/en/docs/blocklets/check-build-inspect/)
- [Package and instance](https://www.arcblock.io/en/docs/blocklets/package-and-instance/)
- [Publish and deploy](https://www.arcblock.io/en/docs/blocklets/publish-deploy/) (read the boundary; remote deployment is not required here)
- Our earlier series: [ARC: From Zero to Practice](/en/series/arc-from-zero/)

Next: [Build your first page with AUP and Web Device](/en/blog/arcblock-hands-on-03-aup-web-device/).
