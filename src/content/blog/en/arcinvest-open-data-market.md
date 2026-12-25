---
title: "Apps Don't Need to Own the Data: ArcInvest and the Case for an Open Data Market"
description: "ArcInvest is an AI investment workbench that makes conditions, evidence, and changing judgments traceable. An open data market would connect it to licensed data that users can choose and replace."
pubDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 14
tags: ['ArcInvest', 'ArcData Market', 'Data Market', 'AI Agent', 'ARC']
cover: '/images/covers/arcinvest-open-data-market-en.jpg'
---

> **A note on the concept**: ArcInvest and ArcData Market are working names. This article describes a product and technical direction I am exploring. It does not mean that ArcBlock or ARC already has every capability mentioned here, or that any data provider has granted permission. All prices and revenue splits are assumptions for testing, not quotes. Nothing here is legal or investment advice.

## 1. Start with evidence, not predictions

If an AI feature is only a chat box bolted onto a quote screen, it does not change how research happens. It simply lets someone narrate the old interface. I want to start somewhere more concrete: turn the research process into a chain of claims that can be questioned and revisited. Why did a stock enter a watchlist? When did a technical condition become true? Which filing supported the judgment? How and when was the data updated, and where did the original thesis stop holding?

That is the starting point for ArcInvest, an AI investment workbench. Watchlists, groups, research notes, condition filters, and a record of state changes are its basic working surface. Quotes, financial statements, filings, news, technical indicators, pre-market updates, intraday monitoring, alerts, and review should all belong to the same chain of evidence. AI is well suited to natural-language interaction, filing summaries, evidence organization, and explanation. Indicator calculations, rule checks, and triggers belong to deterministic code. Every conclusion should show its source, the time of the data, the version of the rule, and the conditions under which it would no longer be valid.

Some boundaries I am not willing to give up: a generated price is not a market quote, the product must not sell a promise of returns, and the first version will not place orders automatically. Users should be able to choose between self-hosting and a managed service, and to export their own rules and notes. Positions should be private by default. If someone stops subscribing, they should keep their own material and any data their license allows them to retain. The point of a research tool is to make judgment more accountable, not to replace it with an opaque answer.

## 2. The hard part is the data supply chain

Building this workbench quickly leads beyond the model. Where does usable data come from? Is it licensed for this particular use? Are its fields stable, its history complete, and its updates timely? How does it handle suspensions and adjusted prices, and who explains an error? Acquiring, licensing, cleaning, updating, and quality-assuring data can be far harder than building the interface on top.

The usual arrangement is for each application to buy data from a supplier and bind the provider, integration, and cost into its own product. Every new application starts the integration work again. Every change of supplier can disturb a user's rules, history, and research habits. In [From SaaS to SNaS](/en/blog/from-saas-to-snas/), I argued that software would move from platforms toward service networks; financial data makes that claim concrete. An open model changes the relationship. Application developers define their data needs, data providers supply data under clear licenses, adapter developers resolve incompatibilities, market Hubs offer discovery and subscription, and users decide which service to use, what to authorize, and when to switch.

The point is not to pull everyone into one center. **An application does not need to monopolize its data, and a market does not need to carry all data traffic.** There can be several independent Hubs. A provider can also deliver data directly to an application once the user has authorized it. A Hub handles indexing, search, compatibility filtering, subscriptions, and a route for disputes. It does not have to become a toll gate through which every byte must pass.

In this division of labor, sources supply raw data and explicit licenses. Data service nodes acquire, clean, update, and expose data, with a description of its quality. Adapter developers handle format conversion, semantic compatibility, testing, and maintenance. Applications define needs, build the product, and explain its output. Users choose, authorize, pay, revoke, and switch. Any of these roles can be replaced, provided the interface and responsibility are made clear.

## 3. Define the demand before defining a universal format

A common language is necessary for these roles to work together, but I do not believe one format can describe every kind of data well. A better structure would keep the general market layer responsible only for product descriptions, discovery, subscriptions, and authorization, while each domain maintains its own semantic rules. In finance, the first version of that domain specification could be Financial Data Protocol v1.

Two providers may both claim to offer "daily bars" while differing on market coverage, price adjustment, trading calendars, or missing values. An application should be able to publish a **capability request**, and a market should then find products that can honor those semantics. Comparing API names is not enough. A request should make the following distinctions:

| Capability (example) | What the application needs to specify |
| --- | --- |
| `market.candles` | Market, interval, price adjustment, trading calendar |
| `market.quote` / `market.intraday` | Trading session, latency, update frequency |
| `fundamentals.financials` | Reporting period, disclosure time, currency |
| `disclosure.announcements` | Original document, publication time, security identifier |
| `analytics.indicators` | Parameters, algorithm version, input sources |

These identifiers are only examples. A first version can focus on daily bars, intraday data, and filings, because those three already exercise the path from a workbench request to a provider's supply. The protocol also has to define security identifiers, time zones, price units, adjustment methods, missing values, suspensions, delistings, trading calendars, pagination, error codes, versions, and compatibility tests. These details may seem tedious, but they determine whether two systems mean the same thing when they both say "the same data."

One distinction deserves particular care: when a trade occurred, when information was disclosed, and when a system obtained it are three different times. A backtest that includes information nobody could have known at the time may produce an impressive curve that is only an artifact of look-ahead bias. Even with the times aligned, costs, slippage, and out-of-sample validation are still needed before a rule can be judged useful.

## 4. Sell licensed data products, not API keys

I prefer to treat the unit of supply as a **Data Product**. It might contain raw data, processed data, a computation service, a knowledge graph, or a real-time feed. Whatever its form, a user is not merely buying a string called an API key. A product should say what it offers, under which terms, who is accountable, and how far the rights extend.

Adapter developers can independently maintain field mappings, quality checks, and computational services. They do important work in this market, but the work does not change one fact: **processing data does not automatically grant the right to redistribute the original data.** Cleaning, aggregating, or calculating an indicator does not create a freely resellable asset. License conditions have to travel with the product.

A listing should explain endpoints, authorization methods, historical coverage, update frequency, quotas, permitted uses, quality measures, refunds, and service terms. The public directory should never store a user's keys. The path from workbench to data would look roughly like this:

1. The workbench starts and identifies which data capabilities are already connected and which are missing.
2. The user searches one or more Hubs for compatible products and compares price, coverage, latency, licensing, and quality.
3. The user buys a subscription and explicitly authorizes an application to use named data capabilities.
4. The application receives a short-lived, least-privilege credential and connects directly to the provider to pull data or receive a feed.
5. The user can inspect usage, expiry, renewal, revocation, and switching. Before a switch, the new provider's field semantics and historical values have to be checked against the old one.

There are three commercial paths: the provider sells directly, the user brings an API key, or a reseller operates with permission. I would validate the first two before the third because the lines of responsibility are easier to see. Even in those two cases, one must check whether an application calling a provider on a user's behalf is permitted by the provider's terms. Credentials belong in secure storage. They do not belong in a public directory or on a chain.

## 5. Licensing, quality, and the regulatory boundary come first

The part of a data market that is easiest to underestimate is not the API work. It is **rights and responsibility**. A dataset that can be fetched through an API is not necessarily licensed for a commercial product. A personal membership is not a resale license. Personal and commercial use, real-time and delayed data, display and redistribution, caching and historical storage, derived indicators, and processing by AI may all be separate rights. Leaving those distinctions until after launch turns them into a product's largest liability.

Quality is more than an endpoint returning HTTP 200. A data product should expose its source, proof of licensing, coverage, missing-data rate, latency, availability, revision history, and a route for complaints. A hash on a chain can show that a record has not changed since it was written. It cannot establish that the original data is true, and it does not replace a license or responsible data governance. Financial data adds its own edge cases: interruptions, differences in price adjustment across providers, suspended securities, trading calendars, and the accidental mixing of intraday and closing values. A product needs versions, timestamps, and an explicit status for those conditions.

Regulation also has to be understood before growth, not after it. In mainland China, charging users for a service that recommends specific securities or the timing of a purchase or sale may require a securities investment advisory qualification. Calling the service a "data subscription" or attaching a disclaimer does not automatically change what the service does. Before launch, a qualified lawyer should review its actual functions, default rules, marketing, and pricing. Where appropriate, the work may need to be done with a licensed institution under a lawful arrangement. A tool-only route also requires review; not saying "buy" does not by itself establish an exemption.

I lean toward keeping the data market and advisory business separate, but **separation is not a way to avoid regulation through corporate structure**. Payment processing, privacy, and cross-border requirements need to be checked as well. The principle is straightforward: establish what may be done, who may do it, and in what capacity before arguing about interface design or scale.

## 6. Where decentralization actually fits

It is tempting to begin an open data market with NFTs, tokens, and on-chain settlement. I think those are questions for later. The first version should draw on ARC's identity, connectivity, and authorization building blocks where they genuinely help, but their current interfaces have to be tested. ARC is not a ready-made universal market.

DID and DID Mesh could provide node identity, resolution, and connection. Resolving a DID you already know, however, is not the same as discovering a product among many unknown nodes. Directories, indexes, and search still need to be built. AFS and AUP are candidates for evaluating data-access and authorization flows. MCP could expose authorized service capabilities to agents. A product directory or Hub would handle registration, indexing, search, compatibility matching, and subscription state. NFTs or ABTs could be optional mechanisms for registration, rights records, payment, or incentives; they should not be a condition for connecting.

For that reason, the first version does not need a DAO, NFTs, or on-chain settlement. Data products can choose to register publicly. Several Hubs can index those public records and compete on search and service. A private node need not publish its catalog or stake anything. What actually has to be implemented is the registry's lifecycle: registration status, revocation, an online check, subscription authorization, and indexing. A stake does not by itself prove that a node is online, that its data is good, or that its business is lawful. Market data and private positions should not all go onto a chain either.

Over time, [ArcCommons](/en/blog/arccommons/), [ArcWork](/en/blog/arcwork/), [ArcSplit](/en/blog/arcsplit/), and [ArcDAO](/en/blog/arcdao/) could contribute on different layers: maintaining specifications and SDKs, organizing adapter work, distributing revenue under contracts, and governing shared protocols. An open-source license alone does not create an obligation to share revenue. The useful meaning of decentralization here is not "put everything on a chain." It is that identities can be recognized, rights can be checked, services can be replaced, and independent operators can still run their own businesses.

## 7. Price software, data, and computation separately

ArcInvest and ArcData Market would not depend on a single source of revenue. Potential sources include application subscriptions, lawfully operated data products, market service fees, adapters and computation, hosting, enterprise deployment, and agent calls. Each should correspond to a specific service. The basic rule is to **price software, data, and computation separately**, and never let a user mistake a subscription for a guarantee of investment returns.

Every price below is an assumption for testing. An open-source, self-hosted option could be free. A basic data subscription might be priced at CNY 29–59 per month, and an advanced research plan at CNY 99–199. An enterprise node would be quoted separately. If 100 people each pay CNY 99 a month, that is CNY 9,900 in monthly revenue, not profit; at 1,000 people it is CNY 99,000. If a data product costs CNY 100 a month, has 1,000 subscriptions, and the market retains a 10% service fee, transaction value is CNY 100,000 and market service revenue is CNY 10,000. Data licensing, model usage, servers, payment fees, support, taxes, and compliance costs still have to come out before anything is left.

When a provider sells directly, the market can charge an agreed service fee. When a user brings a key, the market can charge for hosting and computation. Resale and revenue sharing only make sense once permission exists and the contract says how proceeds are divided. Sequence matters: obtain real quotes for data licenses, estimate the cost of serving one user, and only then set a plan. Setting a price before discovering that it cannot cover the cost is an easy trap for this kind of product.

## 8. The MVP: prove substitutability before scale

The architecture should serve that test, not start with a large decentralization blueprint. A first version can use Next.js, React, TypeScript, and Node.js. A single-node deployment can use SQLite; a multi-user hosted service can evaluate PostgreSQL when needed. Start with a modular monolith. A background worker can handle scheduled updates, retries, idempotency, and logs. Split services when responsibility and load actually justify it. AI must only reach data the user is authorized to use, and its output should carry citations and uncertainty.

I would implement the project in this order:

1. Extract the real data interfaces, types, timestamps, and error rules from the investment workbench. Connect two lawfully available data sources and prove that the same workbench can replace one with the other.
2. Publish an adapter SDK, capability declarations, tests, and a local template so others can integrate and verify a source on their own.
3. Build a minimal market: provider registration, a product directory, compatibility filtering, subscriptions, authorization, and revocation.
4. Complete the loop inside the workbench: discovery, connection, updates, alerts, and switching. Test willingness to pay and real cost at the same time.
5. Only then open independent Hubs, third-party nodes, cross-application authorization, agent calls, and compliant settlement.

Data licensing and the boundaries of the financial service belong in step one, not in a later clean-up. The metrics to watch include successful connections, cost of switching, data latency and missing values, cost per user, retention, and subscription conversion. In the end, I would judge the idea by two concrete tests: **can one data product be reused lawfully by several independent applications, and can one application switch between suppliers whose semantics are compatible and whose licenses permit the use?** A directory without real integrations is only a catalog. If switching does not work, the user is still locked into one supply relationship, however many logos the catalog displays.

## 9. What it could become, and what is still unresolved

The same market layer could serve other domains. [ArcShop](/en/blog/arcshop/) could connect product and logistics data; [ArcStay](/en/blog/openstay-digital-storefront/) could connect geographic and travel data. Where [ArcCare](/en/blog/arccare/) involves medical or other sensitive information, privacy and licensing need a separate design; such data should not be assumed to belong in a public marketplace. The general layer can be reused, but each field must establish its own semantics, quality standards, and liability boundaries. Finance is a useful first domain because data is dense, licensing is complicated, and timeliness matters. It puts the market under real pressure.

Many questions remain open. Which market should come first, and how should the work be structured with licensed partners? Who are the initial data sources, and what do their commercial licenses cost? Which protocol and providers should ship first? How should credentials and authorization work? What settlement and dispute mechanisms are needed? Who chooses the open-source license, governs the shared layer, and funds its maintenance? None of these can be waved away with the sentence "decentralization will solve it."

What I want to test is more modest. Can an investment workbench state its data needs clearly and keep the evidence behind a judgment? Can a data product serve several applications without being captured by one platform? Can a user change providers without rebuilding their research process? Decentralization becomes meaningful only when those specific substitutions actually happen.

Further reading: [ArcInvest: A Traceable AI Investment Research Workbench](/en/blog/arcinvest/) covers the product design of the workbench, while [ArcData Market: An Open Data Market That Does Not Own the Data](/en/blog/arcdata-market/) covers the market layer, its licensing boundaries, and its implementation path.
