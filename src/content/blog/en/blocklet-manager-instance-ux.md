---
title: 'From “Open Instance” to Instance Management: A Blocklet Manager UX Proposal'
description: 'One button currently means three different things: open the app, manage the instance, and enter the ARC console. Starting from a real DIDMail Server setup, this article reviews Blocklet Manager’s entry-point model and proposes an instance detail page with a surface chooser.'
pubDate: '2026-12-05'
category: 'insight'
tags: ['ARC', 'Blocklet', 'DX', 'Product Design']
cover: '/images/covers/blocklet-manager-instance-ux-en.jpg'
---

> In one sentence: “Open Instance” currently mixes “open the app”, “manage the instance”, and “enter the platform console” into a single button. Split it into an instance detail page plus a surface chooser.

On ARC `2.0.0-beta.91`, I was running a Blocklet with its own `publicOrigin`: DIDMail Server. It made a previously subtle problem very concrete: **what should Blocklet Manager’s “Open Instance” actually open?**

Clicking “Open Instance →” on the instance card opens:

```text
http://didmail-server.localhost:52110/
```

That is the Blocklet root on the instance port. But the application’s real business entry is on a different origin:

```text
http://didmail-server.localhost:8788/
```

And ARC’s instance/platform admin is yet another path:

```text
http://didmail-server.localhost:52110/.well-known/service/admin/home
```

One button, three destinations. A user who wants to manage the instance lands in the business UI; a user who wants the business UI may land on the control port; and a user looking for the ARC admin has to assemble the path by hand.

![The didmail-server instance card in Blocklet Manager](/images/posts/blocklet-manager-instance-ux/manager.webp)

This is not a request for Blocklet Manager to take over application business logic. It is a request to separate “instance management” from “application entry points.” Below are the defects I see and some suggestions.

## Problems in the current experience

### 1. “Open Instance” is ambiguous

It opens the application root URL, not an instance management page. For an application with multiple surfaces, the root may be only a public landing page, or even a preview address on the control port. It is neither the business admin nor ARC’s instance console.

### 2. The entry is derived from the instance port, ignoring `publicOrigin`

The Blocklet URL currently appears to be `<site domain>:<instance port>/`. When an application configures a different public origin, a reverse proxy, or multiple domains, the button opens the preview address; on the control port, the application’s own `/api/*` may also return 404.

DIDMail is a typical example: the business API is on `8788`, while the ARC control port is `52110`. This is not a misconfiguration; the two planes are different by design.

### 3. There is no surface concept

The public application, admin UI, API/MCP, and ARC console are not distinguished, and there is no metadata for authentication, health, or role. The Manager knows an “instance port,” but not which semantic entry points the application exposes.

### 4. The launch URL is not configurable

`blocklet.yaml`’s `sites` mainly describes domains and `bindings` (URL → page/AFS), and the current `arc service` has no `--url` flag. There is no per-instance override. When `publicOrigin` differs from the instance port, users have to work around it.

### 5. Instance management capabilities are scattered

Lifecycle, configuration, logs, metrics, backups, and audit lack a unified instance detail page. High-risk operations lack impact explanations, expected downtime, and audit context. Users cannot answer “is this instance healthy, who changed it, and what should I do next?” in one place.

### 6. Port/config drift is invisible

If an instance restarts with `--port 0`, its port changes, while the Blocklet’s private configuration may still point at the old port; external entry points break. The instance page should detect and surface this kind of drift instead of waiting for a 503/404.

## A suggested information architecture

```text
Instances (list)
└── Instance detail (the unified management page; default target when clicking an instance)
    └── Surfaces (application / admin / API / ARC console)
```

- Clicking an instance name or card goes to the **instance overview**, not the application root.
- “Open” becomes a **surface chooser**: App / Admin / ARC console / API / Docs. Each entry shows its URL, authentication mode, and health, with copy and QR actions.
- The instance page is the console; the application and admin are leaves.

A concrete interaction could be:

```text
[Manage instance]  [Open app ▾]
                     ├─ App
                     ├─ Admin
                     ├─ ARC console
                     └─ API / Docs
```

The primary button goes to the management page; the `Open` dropdown goes to a specific surface. The user does not have to guess.

## Manifest and runtime: make surfaces first-class

Add surface declarations to the Blocklet (illustrative):

```yaml
surfaces:
  - id: app
    role: public
    path: /
  - id: admin
    role: admin
    path: /admin
    auth: arc-session
  - id: api
    role: api
    path: /api
```

- The manifest declares **path / role / auth**; the instance configuration resolves the **actual origin / port**.
- ARC owns the `console` surface; the Blocklet owns `app`, `admin`, `api`, and so on.
- Allow instance-level overrides for the `app`/`admin` origins, solving the mismatch between `publicOrigin` and the instance port.
- If no surface is declared, fall back to the root URL and label it “unclassified entry.” Do not assume it is the admin page.

Then the Manager does not need to guess, and the root path is not treated as the management entry.

## What a complete instance management page should contain

If I were designing a unified instance page, it would include the following. I group by priority rather than building everything at once.

### P0: without these, it is not a management page

- **Identity and status**: ID, DID, package/version, purpose, role, port, uptime, health.
- **Surfaces**: public app, admin, ARC console, API/MCP, docs; each can be copied, opened, and marked “requires login.”
- **Lifecycle**: start / stop / restart, with impact and expected downtime before execution.
- **Configuration view**: port, `publicOrigin`, `arcOrigin`, environment variables; secrets show only set/unset, never their values.
- **Logs**: live tail, level/time filters, redacted download.
- **Access**: owner/admin, instance DID, API keys, session revocation.
- **Audit**: who did what, when, and with what result; tamper-evident.
- **Upgrade/rollback and backup/restore**: current/available versions, preflight checks, rollback entry, last backup time.

### P1: make the page useful

- **Metrics and alerts**: protocol ingress, AFS, chain, membership service, certificates, disk; surface anomalies as “Attention.”
- **Configuration history and diff**, with “restart required” and rollback.
- **Per-surface custom launch URLs**, solving cases like DIDMail where the public origin differs from the instance port.
- **Maintenance mode / drain**: stop accepting new requests, keep reads, show a maintenance page.
- **Scheduled jobs**: last/next run, failure retry, pause, run now.
- **Network**: DID neighborhood, peers, aliases, TLS, IP allowlist.
- **Diagnostics bundle and RBAC**: one-click redacted support bundle; owner/admin/operator/viewer role matrix.

### P2: platform-level

- **Multi-instance overview**: version drift, capacity, alerts, bulk actions, comparison.
- **Canary upgrades and automatic rollback**: per-instance rollout with automatic rollback on failure.
- **Policy templates, change approval, capacity/cost trends**.
- **CLI/API parity**: `arc instance open <id> --surface app|admin|console`, `arc instance surfaces`, `arc instance logs`, all with `--json`.

## A concrete example: DIDMail Server

For DIDMail Server, the three entries are:

| Surface | URL |
| --- | --- |
| App | `http://didmail-server.localhost:8788/` |
| Admin | `http://didmail-server.localhost:8788/zh/admin/` |
| ARC console | `http://didmail-server.localhost:52110/.well-known/service/admin/home?locale=zh` |

Today’s “Open Instance” only covers the root address on the instance port. With a surface chooser on the instance page, these three entries would be obvious, and the business admin would no longer be confused with ARC platform management.

On the DIDMail side, I built a transitional page: a read-only **ARC instance** page in the business admin. It shows the business entry, instance identity, and protocol status, and offers two explicit buttons: open the business admin, open the ARC console. It does not offer start/stop or port changes; those remain in the ARC console.

![The read-only ARC instance page in DIDMail admin](/images/posts/blocklet-manager-instance-ux/instance-page-en.webp)

This page is not meant to replace Blocklet Manager. It demonstrates that **an application can expose its surfaces, and the Manager only needs to present them.**

## Closing

The suggestion can be summarized in one sentence:

> **The instance list finds an instance, the instance detail page manages it, and surfaces use it. Do not mix all three in one button.**

This is not a bug report; it is a product design proposal. The value of a Blocklet is that one package can have multiple surfaces. If the Manager still treats an instance as “one URL,” users will not see that capability.

If you have run into a similar situation—especially when `publicOrigin` differs from the instance port, or when an application has both a public face and an admin face—I would like to hear about it.
