---
title: 'ArcBlock Hands-On Labs 3: Build Your First Page with AUP and Web Device'
description: 'Start from a basic blocklet, write a route, site config, a component, and one AUP layout, then go through dsl lint → blocklet check → build → local run to see a real Hello, Web Device page.'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 4
tags: ['ARC', 'AUP', 'Web Device', 'Tutorial']
cover: '/images/covers/arcblock-hands-on-03-aup-web-device-en.jpg'
---

You have met **Blocklet** and **AFS** in the first two posts. Now for the interface: write one component and one AUP layout, and let Web Device render your first page.

```text
AUP         → describes "what the interface is" — a declarative semantic tree (nodes, events, bindings)
Web Device  → renders a site directory + page layout into static HTML
```

## What you will learn

- What AUP and Web Device each do, and why they are not HTML/CSS;
- Which files a minimal Web Device site needs: `.route/web`, `.web/site.yaml`, one component, `pages/index/layout.aup`;
- What `arc dsl lint`, `arc dsl validate`, `arc blocklet check`, and `arc blocklet build` each prove;
- How to run the site with `arc service start --blocklet` and accept it in a browser.

## Principle: declarative UI and a static site

The official [architecture mental model](https://www.arcblock.io/en/docs/architecture/mental-model/) separates them clearly:

| Technology | Question it answers | What it is not |
|---|---|---|
| **AUP** | "How is an interactive UI tree declared?" (nodes, events, bindings, degradation) | HTML/CSS or a site content model |
| **Web Device** | "How does a site directory render into static HTML?" | An interactive AUP session or a general app runtime |

AUP is a small, complete DSL. A `page` can contain nodes such as `card`, `section`, or `web-page` — **it is UI semantics, not a browser DOM**. Web Device is the site-rendering provider: it reads the site directory, components, and AUP layout to produce static pages.

The minimal site is assembled in this order:

```text
blocklet.yaml (identity)
   + .route/web        (tells the runtime: this site's web handler is at /)
   + .web/site.yaml    (site configuration)
   + .web/components/hello/{manifest.json,render.js,style.css}  (a custom component)
   + pages/index/layout.aup  (page layout)
             ↓
   dsl lint → dsl validate → blocklet check → blocklet build → local run
```

## Do it: from an empty directory to Hello, Web Device

Run everything below from `~/arc-hands-on`. Restore the environment first:

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
cd ~/arc-hands-on
```

### 1. Create a basic blocklet

```bash
arc blocklet init ./arcblock-tutorial-site --recipe basic --name my-site
cd ./arcblock-tutorial-site
grep -E '^id:' blocklet.yaml
```

```text
Created blocklet.yaml with did: "did:blocklet:my-site"
...
id: my-site
```

> The `site:` in `.route/web` must equal the `id` you see here; **always use your own `grep` output**.

### 2. Make directories and declare the web route

```bash
mkdir -p .route .web/components/hello pages/index
```

Create `.route/web`:

```yaml
site: my-site
path: /
source: .
handler: web
```

**This step is easy to miss.** Without it, visiting the Blocklet looks for `.aup/app.aup` instead of this Web Device site.

### 3. Write site config `.web/site.yaml`

```yaml
domain: my-site.local
locale: en
render-mode: static
seo:
  og-site-name: My Site
  description: A minimal local Web Device site.
```

`domain` is only site config; it does not mean you deploy to that DNS name. This lab still visits it via `localhost`.

### 4. Write a site component `hello`

All three files are required (omit `style.css` and lint reports `missing_web_component_file`).

`.web/components/hello/manifest.json`:

```json
{
  "name": "hello",
  "description": "A minimal local component.",
  "props": {
    "title": { "type": "string" },
    "text": { "type": "string" }
  }
}
```

`.web/components/hello/render.js`:

```javascript
export function render(ctx) {
  const { props, escapeHtml } = ctx;
  return {
    html: `<main><h1>${escapeHtml(props.title || "")}</h1><p>${escapeHtml(props.text || "")}</p></main>`,
  };
}
```

`.web/components/hello/style.css`:

```css
main {
  max-width: 42rem;
  margin: 4rem auto;
  font-family: system-ui, sans-serif;
}
```

### 5. Write the home layout `pages/index/layout.aup`

```aup
page index {
  hello main title="Hello, Web Device" text="This page is rendered by a local blocklet."
}
```

`hello` is the component name from the previous step; `main` is the slot passed to the component; `title` / `text` map to the two props declared in its manifest.

### 6. Pass four gates in order

```bash
arc dsl lint .
arc dsl validate .
arc blocklet check .
arc blocklet build .
```

What I actually got on beta.91 (excerpt):

```text
Passed DSL lint
  path: /private/tmp/arcblock-tutorial-site
  files: 4

Passed DSL validation
  path: /private/tmp/arcblock-tutorial-site
  files: 4

Passed blocklet check (basic)
  dir: /private/tmp/arcblock-tutorial-site
  AUP pages: (none)
  web sections: 1
  agents: 0
  settings files: 0

Pre-rendered 0, reused 10 web pages, 5 HTML page(s) (no input changed) → .web-cache/
Published 23 file(s) → .../arcblock-tutorial-site/dist
```

What each one does:

| Command | Checks / produces |
|---|---|
| `arc dsl lint` | DSL formatting and semantics (e.g. component files present) |
| `arc dsl validate` | validity of AUP DSL artifacts |
| `arc blocklet check .` | package meets the basic profile (web sections=1) |
| `arc blocklet build .` | generates `dist/`, `.web-cache/`, etc. |

`dist/` is build output. Don't hand-edit it, and don't treat it as source.

### 7. Run it as an instance

```bash
arc service start --instance site --home /tmp/arc-hands-on-site-home --port 4941 \
  --blocklet ./arcblock-tutorial-site
```

The terminal prints the blocklet URL. **Use the printed URL as the source of truth.** In my headless Chrome test on beta.91:

- the printed `http://my-site.localhost:4941/` returned 404;
- `http://127.0.0.1:4941/sites/my-site` showed `Hello, Web Device` and `This page is rendered by a local blocklet.` directly.

To find the sites index:

```bash
arc service logs -i site | grep Sites
# Sites: my-site → http://127.0.0.1:4941/sites
```

Opening `http://127.0.0.1:4941/sites` also lists it. **If any working URL opens the page, you have passed.** If the subdomain URL works on your machine, use it. The note above is a beta.91 observation, not a sign that the site is broken.

## Self-check

- [ ] Explain the difference between AUP and Web Device in one sentence.
- [ ] Explain what breaks without `.route/web`.
- [ ] Know the three files of the `hello` component and how props flow from the layout into `render()`.
- [ ] Recite, in order: `dsl lint` → `dsl validate` → `blocklet check` → `blocklet build` → local run.
- [ ] Really saw `Hello, Web Device` in a browser.

## If it fails

| Symptom | Check first |
|---|---|
| `missing_web_component_file` | Are `manifest.json`, `render.js`, `style.css` all under `.web/components/hello/`? |
| It says there is no direct app entry | Does `.route/web` exist, and does `site` equal the `id` in `blocklet.yaml`? |
| `dsl lint` / `validate` errors | Fix the first error, then lint / validate again |
| URL 404 | Try `http://127.0.0.1:4941/sites/my-site`; or `arc service logs -i site \| grep Sites` |
| Port in use | Pick another port, or stop the instance holding it (`arc service list`) |

## Further reading

- [Build a first site](https://www.arcblock.io/en/docs/web-device/first-site/)
- [Run, check, and inspect](https://www.arcblock.io/en/docs/web-device/run-check-inspect/)
- [Get started with AUP](https://www.arcblock.io/en/docs/aup/) · [Build a first AUP app](https://www.arcblock.io/en/docs/aup/first-app/)
- [Web Device overview](https://www.arcblock.io/en/docs/web-device/)
- Our earlier series: [ARC: From Zero to Practice](/en/series/arc-from-zero/)

Next: [DID, Session, and DID Space](/en/blog/arcblock-hands-on-04-identity-spaces/).
