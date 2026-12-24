---
title: 'From Poster Wall to Field Manual: A Redesign Proposal for the ArcBlock Docs Homepage'
description: 'ArcBlock’s docs homepage already has the right words. The problem is structural: nine poster-like cards sit at the same level, descriptions get cut off, and a new developer cannot see where to start. This is an AI-assisted UX diagnosis and a clickable redesign concept: search and navigation first, get running before reading, let the brand geometry explain the system, and replace covers with an index.'
pubDate: '2026-12-22'
category: 'insight'
tags: ['ArcBlock', 'Documentation', 'UX', 'Design', 'AI']
cover: '/images/covers/arcblock-docs-homepage-redesign-en.jpg'
---

> Note: This article examines the ArcBlock documentation homepage as it stood on December 22, 2026 ([arcblock.io/en/docs](https://www.arcblock.io/en/docs/)). I am not an ArcBlock employee; this is independent feedback. The redesign shown here is a clickable concept prototype, not an official plan.

The ArcBlock docs homepage already has a good line: **“Build with understanding.”** Its Chinese version puts a sharper point on it — 从理解，到动手。 From understanding, to getting your hands dirty.

That sentence captures what developer documentation is supposed to do: help someone understand first, then help them act. But when I asked an AI to run a UX diagnosis on the homepage, its first conclusion was not “the colors are wrong.” It was:

> The problem is not “dark mode” or “cards.” It is that the homepage puts the cover display before navigation and getting started.

That judgment convinced me. It describes a problem no reskin will fix, because the real issue is **how the information is organized**.

My short version: keep the copy; keep the visual direction. Change the order. Show search and navigation first, then the system map, then a Quickstart, and only then the document index. Right now the nine documents have been turned into nine poster-like covers. The homepage finishes the “display” job and never gets to the “navigation” job.

The diagnosis and concept were produced with AI assistance; I checked facts, made the calls, and edited. You will find a clickable prototype at the end of the article. Open it, try it, and push back.

## 1. The Problem Is Not the Dark Mode or the Cards

Here is the live homepage when this was written:

![The ArcBlock documentation homepage on December 22, 2026. Nine near-poster-ratio cards fill most of the space after the hero.](/images/posts/arcblock-docs-homepage-redesign/before-desktop-en.webp)

The page is not ugly. It has a coherent palette, restrained geometric decoration, a clear primary button, and a good headline. The problem shows up when you scroll: **after looking at this screen, I still do not know which thing to click next.**

More specifically, there are six problems:

1. **The cover comes before the information.** Nine near-poster-ratio cards are laid out 5 + 4 in two rows. There is a lot of empty space in the middle; the title sits in the upper-left corner and the geometry sits along the bottom. Your eye is caught by the mountain shape, the diagonals, and the color blocks first. A user has to “read” a cover before they can read a document.
2. **There is no task hierarchy.** AFS, Agent Access, ARC CLI, ARC Architecture, AUP, Blocklets, Web Device, Media Assets, and Identity and Data Spaces all sit at the same level under “Current documentation.” There is no Start here, no grouping, no next step. A newcomer cannot tell which one to read first. Someone looking for a reference has to scan all nine covers. **“Current documentation” is a container label, not navigation.**
3. **The decoration carries no meaning.** Why does AFS get diagonal lines while ARC CLI gets a triangle? There is no stable rule. Under the Agent Access description there is also a lone “BOOK” label (in Chinese, a single character 书), which looks like a layout overflow or an unstyled piece of metadata.
4. **Descriptions are cut off, so you cannot compare.** The summaries for Agent Access, ARC Architecture, Blocklets, and Identity and Data Spaces end in ellipses. You cannot see the difference without opening each document. The page hands the “should I click this?” decision back to the user.
5. **Search has been reduced to an icon.** The top-right corner has four equally weighted circular icons: language, theme, search, account. The most frequent action on a docs site has the same visual weight as switching themes, and there is no hint for `⌘K` / `Ctrl K`.
6. **Mobile simply narrows the desktop.** On a phone the cards remain two columns, the covers take up a lot of vertical space, titles wrap, and descriptions are truncated. The screen is smaller, but the order of information has not been reconsidered.

On mobile it looks like this:

![The mobile ArcBlock documentation homepage on December 22, 2026. Nine cards remain in two columns, and the covers dominate the screen.](/images/posts/arcblock-docs-homepage-redesign/before-mobile-en.webp)

All six problems share one root cause: **the homepage answers “what docs do we have?” before “what are you trying to do?”** It is a book that spreads all of its covers out in front of the table of contents. The first action is browse, not start.

If you only patched it — shorter cards, a different typeface, brighter gradients — it would go from a heavy poster wall to a prettier poster wall. What has to change is the way the information is organized.

## 2. Four Design Decisions

### 1. Put search and navigation first

Make search a **visible field** in the top bar, not just a magnifier icon. Support `⌘K` / `Ctrl K`. The search overlay lists a document’s title, group, and one-line description, and lets you move with the arrow keys, open with Enter, and close with Esc. On desktop, add a persistent left-hand directory with a clear current-page state. On mobile, collapse it into a drawer — but do not sacrifice the search entry point.

For a docs site with nine documents — and eventually ninety — search is the shortest path. “Scan the cards first” should not be a necessary step for finding a page.

![The concept’s search overlay: typing filters documents, and results include a group and a description.](/images/posts/arcblock-docs-homepage-redesign/search.webp)

### 2. Get running before reading

Right after the hero comes a Quickstart: **create → validate → run locally**. The terminal does not contain placeholder commands; it uses the real chain published in the Blocklets docs:

```bash
arc blocklet create ./my-app --recipe minimal-app --name my-app
arc dsl validate ./my-app
arc blocklet check ./my-app --profile minimal-app
arc service start --blocklet ./my-app --port 4939
# open http://my-app.localhost:4939/
```

The concept’s terminal shows three lines for visual breathing room; the official docs also include `arc blocklet check`, so treat the docs as the canonical sequence. The point is not the commands themselves but the order: you do not have to assemble a whole environment before seeing a result. Get something running first, then understand the system. The docs also state that this local path does not need a remote server. For someone opening ARC for the first time, “local-first” is a very persuasive first promise.

### 3. Make the brand geometry do work

This redesign does not remove ArcBlock’s triangular visual language. It turns that language from decoration into a **readable system map**:

- **04 / Surfaces**: AUP · Web Device · Agent
- **03 / Build**: Blocklet (Package + Instance)
- **02 / Store & Trust**: AFS + Identity
- **01 / Run**: ARC Runtime

Read from the bottom up: run, store and trust, build, surfaces. Teal is reserved for the Blocklet layer — the one layer this documentation most needs a user to remember — and the annotations on the right map to real architectural objects. The decoration is no longer there to “make the card feel premium.” It explains something.

### 4. Replace the poster wall with an index

Collect the nine documents into three groups — Build, Understand, and Reference — and give each entry just four things: **a number, a title, a one-line summary, and an arrow.** No covers, no decoration, no ellipses. Users can compare one row at a time instead of paying attention to every cover first.

| Group | Documents |
| --- | --- |
| Build | Blocklets, Web Device, Agent Access |
| Understand | ARC Architecture, AFS, AUP |
| Reference | ARC CLI, Identity and Data Spaces, Media Assets |

This is not the only possible taxonomy; it is the cut this concept chose: first make something, then understand how the system works, then look up tools and references.

## 3. Putting It Together

The redesigned desktop first screen looks like this:

![The concept’s desktop first screen: sidebar directory, headline with system map, and Quickstart above the fold.](/images/posts/arcblock-docs-homepage-redesign/after-fold.webp)

The page order is now: **headline → system map → get it running → find the next document by group.** It keeps the existing line, “Build with understanding,” and makes the page’s reading order say the same thing.

Scroll down and you reach the document index that should have been visible from the start:

![The full desktop concept: Quickstart and the three-column document index.](/images/posts/arcblock-docs-homepage-redesign/after-desktop.webp)

Typography now has a clear division of labor: serif for display, sans-serif for interface and body, mono for commands, version numbers, numbers, and annotations. In color, warm paper is the background and teal is reserved for what matters. **Hierarchy comes from contrast of role, not from very light gray text.** A dark theme is included, but it is another rendering of the same hierarchy, not the point of the redesign ([see the dark theme](/images/posts/arcblock-docs-homepage-redesign/dark.webp)).

Mobile does not crush three columns into two. It rebuilds the order: the system map becomes four horizontal layer bars, the Quickstart becomes horizontal steps, and the index becomes a single column — same reading order as desktop. The first screen needs one primary button and one text link.

![The mobile concept: system map, Quickstart, and document index laid out in a single column.](/images/posts/arcblock-docs-homepage-redesign/after-mobile.webp)

## 4. How to Ship It: Change the Information Model First

If I were setting priorities, I would go in this order. Each step has a larger blast radius than the one before it:

1. **Change the information model first.** Add three fields to every document: `group`, `order`, and `summary`. Even if the homepage visuals do not change yet, “Current documentation” immediately gains groups and one-line explanations.
2. **Then change the homepage component.** Delete the cover-card component and replace it with index rows. Keep the existing routes and document links; this is the lowest-risk migration.
3. **Connect search.** Reuse the current search index and put the `⌘K` overlay in the global top bar. Do not limit it to the documentation landing page.
4. **Finally migrate the second-level page template.** Bring the new tokens, left-hand directory, and top navigation to normal document pages. Preserve code blocks, tables, and callouts.
5. **Accept with metrics.** Can a first-time visitor find a “start” entry on the first screen? How many clicks from the landing page to `arc blocklet create`? Search open rate and zero-result rate? Is mobile horizontal overflow zero? Do automated AA contrast checks pass?

If you can only do one thing, do step 1: **give the nine documents `group`, `order`, and `summary`.** Without touching the visuals, “Current documentation” changes from “here is a pile of documents” to “here is where to start.” It is the smallest and most reversible step.

## 5. What Was Validated — and What Was Not

The prototype is a static HTML/CSS/JS page. It includes a search overlay (click, `⌘K` / `Ctrl K`, live filtering, arrow-key selection, Enter to open, Esc to close), a light/dark toggle that remembers the choice, a mobile menu, and responsive layouts. In Chromium I checked widths of 1440 / 1024 / 768 / 390 / 360 with no horizontal overflow, and ran axe across seven states — light desktop, dark desktop, search overlay, 768 tablet, 390 phone, mobile menu, and mobile search — with no WCAG A/AA violations reported.

But that is validation of a **static prototype**. Production still requires wiring up the real document source and routing, and doing a content and visual QA pass over every second-level page. The analysis can go stale too: the official page can change after this was written.

The concept itself also has rough edges. The sidebar’s group names do not fully match the index’s group names, for example, and the sidebar does not list Media Assets at all. These are exactly the details to converge once a real information architecture is involved. I am leaving them visible rather than pretending this is ready to ship.

That points to a second lesson: **AI is very good at producing many comparable options quickly, but it cannot decide which one is right for a product team.** Having this design be a discussable starting point matters more than having it look finished.

The clickable prototype is here:

**Try the interactive prototype:** [open the redesign concept →](https://shenxiuqiang.github.io/prototype/arcblock-docs-redesign/)

[View the design board (four decisions on one page)](/images/posts/arcblock-docs-homepage-redesign/design-board.webp)

## Final Thoughts

ArcBlock is building a new computing paradigm that takes real effort to understand: ARC, Blocklet, AFS, AUP, Agent Access. For documentation of a new idea, the first screen carries a high explanatory burden. The developer docs homepage is part of the product. It is often the first sample a developer uses to judge whether the platform is easy to get started with.

“Build with understanding” is the right promise. This redesign proposal only asks the page’s order to say the same thing: **let people find it, then let them understand it, then let them start from the first command.**

If you are on the ArcBlock team, or working on documentation for a similar product, I would welcome corrections — and you are welcome to take the prototype into the discussion.
