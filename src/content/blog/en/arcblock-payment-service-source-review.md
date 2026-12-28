---
title: 'Inside @arcblock/payment-service: how far has ARC 2’s payment core got?'
description: 'A source-level review of @arcblock/payment-service 1.29.15 from its npm artifact: is it ARC 2’s new payment component, and what is still missing?'
pubDate: '2026-12-28'
category: 'engineering'
tags: ['ARC', 'PaymentKit', 'Blocklet', 'Payments', 'Source Reading']
cover: '/images/covers/arcblock-payment-service-source-review-en.jpg'
---

> **Update 2026-12-28:** ArcBlogHub has been merged into ArcBlog's built-in `network/` subsystem and is no longer a separate repository. This article keeps the pre-migration source analysis and the conclusion as it stood then.


> This article analyzes only the npm artifact for `@arcblock/payment-service@1.29.15` and ARC `2.0.0-beta.104` on my machine. It is not an official document, and no real payment was run. Facts, inferences, and unverified items are separated below.

In an earlier round of research, I had put `@blocklet/payment-js` forward as a possible payment route for a theme marketplace. When I checked the documentation again, I found that the PaymentKit SDK documents are now marked `legacy` and depend on the old Blocklet Server component model.

That raised a question: does ArcBlock have a newer payment package built for ARC 2?

There is indeed a package on npm with a newer-looking scope:

[`@arcblock/payment-service@1.29.15`](https://www.npmjs.com/package/@arcblock/payment-service/v/1.29.15).

It has no README and no standalone documentation. I downloaded the tarball and took it apart through its type declarations, module boundaries in the bundle, dependencies, and runtime exports.

## The conclusion first

**It really is a new interface direction aimed at ARC hosts, but it cannot yet be called a verified, usable ARC 2 production payment path.**

There are three reasons:

1. It is not a simple payment-button SDK. It packages a whole PaymentKit core into an embeddable factory, with slots for DB, locks, tenancy, identity, secrets, queues, and cron. It also adds an ARC/Node DID Connect runtime.
2. Its own type comments describe it as **Phase 7 (W2-0)**. The implementation is still re-exported from `blocklets/core/api/src`; Phases 8–12 have yet to move the remaining pieces behind the package boundary.
3. Most importantly, **the installed ARC `2.0.0-beta.104` has not enabled embedded payment**. `/.well-known/payment` returned HTTP 501 in my check, and `arc --help` has no payment command.

Put more precisely: **the new direction exists, but the switch is still off.**

## An official package without a README

The npm metadata says the package was created on 2026-06-11 and 1.29.15 was published on 2026-07-03. After unpacking, the numbers are easy to see:

| Item | Value |
|---|---:|
| Unpacked size | about 21 MB |
| Files | 611 |
| `dist/index.js` | about 2.9 MB |
| Embedded source-module boundaries | 314 |
| Dependencies | 44 |

The package has no README, no `repository` field, no LICENSE file, and no source map. Its tarball SHA-256 is:

```text
60db3a4408c9922fb30abd2a8b3b6db14c6e0bf8b9a14d95e114ab9a7f142e15
```

This is not a product package with a full set of usage docs, more like a release that has just been extracted from an internal monorepo boundary. I installed a temporary copy; an ESM `import()` worked and `getPaymentCoreSqlMigrations()` returned nine SQL migrations. That was all: I did not initialize a database or start the complete service.

## It is not a small payment helper

The type comments say the module is deliberately side-effect-free at import time: it defines types and a factory, and loads Hono, Sequelize, queues, cron and the rest only when the factory is called.

Still, counting module boundaries in the bundle shows a large system:

- 42 `/api/*` resource-route mount groups;
- 14 `/connect/*` handler modules covering collect, pay, setup, subscribe, recharge, delegation, overdraft protection, and more;
- 16 background queues;
- 9 SQL migrations that create 45 tables in their static SQL;
- 38 tenant tables carrying `instance_did`.

The resource surface includes products, prices, pricing tables, Checkout Sessions, Payment Intents, Payment Links, subscriptions, invoices, refunds, coupons, promotion codes, credit grants, meters, usage records, entitlements, payouts, and Stripe / App Store / Google Play integrations.

In other words, this is not a library for “adding a payment button to a theme marketplace.” It is a whole payment platform. For a marketplace selling a handful of themes, both its capabilities and its operational surface are much larger than the need.

## What the host has to provide

The main entry point is:

```ts
createEmbeddedPaymentService(slots)
```

The slots look roughly like this:

```ts
{
  config: Record<string, any>;
  db: { sequelize: any };
  tenancy?: { mode: 'single'; instanceDid: string }
         | { mode: 'multi'; listInstanceDids?: ... };
  identity?: IdentityDriver;
  secrets?: SecretsDriver;
  locks?: LocksDriver;
  queue?: QueueHostHooks;
  cron?: CronDriver;
  didConnectRuntime?: any;
  storage?: any;
  staticHandler?: (app) => void;
  logger?: ...;
}
```

Several constraints come directly from the source:

- `config` and `db.sequelize` are required;
- single-tenant mode needs an `instanceDid` (or `BLOCKLET_APP_PID`);
- multi-tenant mode requires `identity` and `secrets`;
- a conflict between `tenancy.mode` and `config.PAYMENT_TENANT_MODE` throws immediately;
- `config` is only typed as `Record<string, any>`. It actually reads many `PAYMENT_*`, `BLOCKLET_*`, `STRIPE_*` style settings and has no public value-level schema.

The object you get back provides:

- `handler`: the full Hono app;
- `http.fetch(request, { basePath })`: the Web Fetch host entry;
- `http.resourceRoutes`: only the resource-route subset, without `/connect/*`;
- `rpc.entitlements.check` and `rpc.meterEvents.report`;
- `lifecycle.start()` / `stop()`;
- `bootstrapTenant()` and `provisionTenant()`.

`http.fetch` strips a prefix such as `/.well-known/payment` according to `basePath` and preserves the raw body with `arrayBuffer()`. This is not a small detail: Stripe webhook signature verification must use the raw body; reserializing JSON would invalidate the signature.

## Starting is not an empty action

`createEmbeddedPaymentService()` itself only builds the object: it does not open a port or start timers. But `lifecycle.start()` will:

- start 16 queues;
- initialize cron, event broadcast, and resource/user handlers;
- call `bootstrapTenant()` automatically in single-tenant mode; multi-tenant mode needs the host to enumerate tenants.

`bootstrapTenant()` is more than creating indexes. It syncs currency logos, creates overdraft-protection prices, schedules exchange-rate health checks, tries to register webhooks in production, and calls `ensureStakedForGas()`. The last step can trigger an on-chain staking operation. Errors are caught, but this is still not a side-effect-free initialization.

`provisionTenant()` seeds ABT mainnet and TBA beta payment methods when no ArcBlock payment method exists. The factory does not run SQL migrations automatically, so a real host has to make the order explicit: migrate, then provision, then start.

The source also uses module-level globals: config, Sequelize, drivers, the AsyncLocalStorage context, and `servicesStarted` are shared. The visible design is **one payment core per process**. Multiple tenants are separated by `tenancy`, not by multiple differently configured factories in the same process.

## ARC adaptation exists, but it is transitional

The package contains parts explicitly aimed at ARC:

- `createNodeDidConnectRuntime()` builds on `@arcblock/did-connect-js` and creates a signing wallet dynamically from the tenant identity;
- `createEmbeddedIdentityServices()` gives the host a business wallet and directory;
- the factory slots include `identity`, `secrets`, and `tenancy`, instead of requiring the service to live inside a Blocklet environment.

That is evidence of a new generation: it is not the old `@blocklet/payment-js` client under a new name.

But it still carries obvious traces of the old environment:

- among its 44 dependencies, 7 are `@blocklet/*` / `@abtnode/*` and 4 are `@arcblock/*`;
- default authentication, CSRF, logging, and event bus paths still call `@blocklet/sdk`;
- `isProduction()` looks at `BLOCKLET_MODE`, not `NODE_ENV`;
- the default secret driver uses the old SDK. The type comments explicitly say a non-Blocklet ARC host must inject an AUTH_SERVICE-backed DID Connect runtime, or it fails on a missing `BLOCKLET_APP_SK`.

It looks more like “an old core reshaped so it can sit inside ARC” than a finished new building.

## One trust boundary you have to understand

The request headers made me look most closely at `x-user-*`.

`authenticate()` reads `x-user-did`, `x-user-role`, `x-user-provider` and similar headers to construct the current user. `contextMiddleware()` also reads `x-user-did` first and uses it as `requestedBy`.

That means: **if you mount this Hono app on the public internet and let browsers set `x-user-role: owner` themselves, you have handed identity issuance to the client.**

The package provides `injectCaller(headers, caller)` as a boundary. It deletes all `x-user-*` headers first, then writes them back from the caller already verified by the host; DIDs get a `did:abt:` prefix, and `x-user-fullname` is URI-encoded.

My minimal smoke test confirmed it: fake `x-user-role: owner` and `x-user-did: evil` headers were removed and rebuilt from an injected `admin` caller. That is the right design, but **only if the host actually calls it before `http.fetch`.**

Other security details belong on an integration checklist too:

- Stripe webhooks are verified with `stripe.webhooks.constructEvent(raw, signature, secret)` on the raw body;
- there are switches such as `PAYMENT_DISABLE_CSRF=true`, development fake auth, and skips for App Store / Google Pub/Sub signature verification; production should verify all are off;
- the source default for `PAYMENT_LIVEMODE` is **true**. To test, set it to false explicitly instead of assuming dev mode;
- default secrets and some session verification still come from the old `@blocklet/sdk`. For a pure ARC identity model, you must wire in ARC `CallerInfo` / DID Connect sessions and inject the supporting drivers.

## Does a one-time purchase become a theme license?

This matters most to ArcBlogHub.

The source has `entitlements`, `entitlement_grants`, and `entitlement_products` tables, plus `rpc.entitlements.check({ customerDid, featureKey })`. In `checkEntitlement`, it first looks for a subscription covering the product, then for a `CreditGrant` whose `metadata.product_id` matches, and returns `active`, channel, expiry, and `source`.

Conceptually, that could be the hook for “which theme did this user buy”: map a theme version to a product, then query entitlement.

But the source does not directly show that one Checkout completion creates the right theme license. What grant a one-time purchase creates, whether it expires, and whether a refund revokes it all need end-to-end verification after the service is enabled. **Just because the tables exist does not mean a theme license is ready.**

## Back to ARC: can it be used right now?

The installed version here is `arc 2.0.0-beta.104 (02dc3c46)`:

- `arc --help` has no payment command;
- the runtime contains `PAYMENT_ENABLED2 = false`;
- requesting `http://arcblog.localhost:4939/.well-known/payment` returned:

```json
{
  "ok": false,
  "error": "payment is not enabled on this server",
  "code": "AFS_UNSUPPORTED",
  "reason": "payment-not-enabled"
}
```

So, as of 2026-12-28, **ARC’s own embedded payment has not been switched on**. `@arcblock/payment-service` is a payment core that ARC may be able to host later; it is not yet a service you install and then start taking money with.

One more reminder: the old `@blocklet/payment-js` documentation is still `legacy` and relies on the `@blocklet/sdk/lib/component` component-call model. Do not mix the two routes, and do not treat the old SDK’s Checkout design as the new package’s API contract.

## My assessment

`@arcblock/payment-service` is worth tracking. At least it shows that ArcBlock is decoupling a payment core from its host for ARC, and ARC-facing identity runtimes and embedding sockets have appeared.

But for a project that wants a trustworthy boundary, it still lacks:

- official enablement and usage documentation;
- an accessible source repository and license;
- a minimal working ARC-host example;
- end-to-end proof of purchase → entitlement → theme license;
- cleanup of the old SDK dependencies, environment variables, and static UI bootstrap.

So ArcBlogHub’s plan keeps payments **BLOCKED**: v0.4 does free themes, review, DID, and the theme contract first. Once ARC actually enables embedded payment, that is when the minimal G0 verification starts.

**The new direction has appeared. It is not yet a new promise.**
