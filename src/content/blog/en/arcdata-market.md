---
title: 'ArcData Market: An Open Data Market That Does Not Own the Data'
description: 'ArcData Market is a concept for an open data services market: applications declare the capabilities they need, lawful providers offer bounded Data Products, adapters resolve compatibility, multiple Hubs handle discovery, and users authorize apps to connect directly to providers. It is not an API-key marketplace.'
pubDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 16
tags: ['ArcData Market', 'Data Market', 'Data Product', 'AI Agent', 'ARC']
cover: '/images/covers/arcdata-market-en.jpg'
---

> **A note on the concept**: ArcData Market is a working name and remains at the product-concept stage. This article describes a target product and architecture. It does not mean that ARC already has every capability mentioned here, or that any data provider has granted permission. The identifiers, coverage, capabilities, and prices below are examples, not real quotations. Licensing, securities investment advice, and payment arrangements are not legal or investment advice either.

An application that wants to work with data often has to buy, clean, update, and maintain its own interfaces, then spread that cost across subscriptions. Each new source adds another license and another integration. Each change of supplier can force a rewrite of field mappings and business logic.

If that work can be distributed across independent operators, applications can return their attention to their own products, and users may gain a real right to choose their providers. That is why I believe **ArcData Market may have more long-term ecosystem value than a single investment application**. Its first step, however, is not a larger data storefront. It has to be pulled into existence by a real application's real needs. ArcInvest is its first customer.

I describe the overall system and why finance comes first in [Apps Don't Need to Own the Data](/en/blog/arcinvest-open-data-market/); the workbench itself is covered in [ArcInvest](/en/blog/arcinvest/). This article is about the market alone: who composes it, what it sells, how a connection works, and what would count as success.

## 1. A Real Application First, Then a Market

Trying to build a generic data market first usually leads to a catalog full of nodes and no useful data. Demand has not been stated clearly enough, so providers do not know what to deliver and applications do not know what should replace their current source.

I would therefore set the order this way: **ArcInvest proves one real loop first; extract its data interfaces from real code and real screens; then let the protocol, adapters, and market face real transactions.** An investment application is the first scenario, not the boundary of the market. Once the mechanism is proven, other applications can connect.

This is also why a data market should not be owned by one application. ArcInvest can keep its own workbench and customer relationships, while data interfaces, the product directory, authorization, and subscriptions should remain an independent layer. Otherwise “open” merely replaces supplier lock-in with application lock-in.

## 2. Five Independent Layers, Not One Central Platform

| Layer | Responsibility | Who can operate it |
| --- | --- | --- |
| Data source | Raw market data, financial statements, filings, news, and so on | Rights holders and licensed providers |
| Data adaptation | Format conversion, cleaning, calculation, interfaces | Third-party developers or providers |
| Data market | Product directory, description, pricing, discovery, and subscription | Multiple independent Hubs |
| Application | Research, analysis, monitoring, and business workflows | Application developers |
| User | Choice, authorization, payment, and migration | The user decides |

The five layers can operate independently. Application developers do not need to own all the data, and data providers do not need to build a complete investment application. Third-party developers can contribute at the adaptation layer: normalized price adjustment, cleaned financial statements, turning filings into structured events, indicator calculation, quality checks. Every reusable piece of that work can become a service of its own.

The market handles discovery, product description, subscription, and authorization. It does not have to carry all the data. After a user subscribes, an application can connect directly to a provider's node. A Hub may facilitate a purchase, but it is not the only entrance. **Data does not have to pass through the market for the market to work as a connection layer rather than a toll gate.**

## 3. App-Defined Capabilities Before a Universal Protocol

I would start by extracting a **Financial Data Protocol** from the real needs of an investment workbench. A first version can cover only daily bars, intraday data, and filings, but it has to describe them precisely.

| Capability | Content | Properties that must be specified |
| --- | --- | --- |
| `market.quote` | Latest quote | Exchange, delay, timestamp |
| `market.candles` | Daily and minute bars | Interval, price adjustment, trading calendar |
| `market.intraday` | Intraday data | Update frequency, real-time or delayed |
| `fundamentals.financials` | Financial statements | Reporting period, disclosure time, currency |
| `disclosure.announcements` | Listed-company filings | Original document, publication time, security code |
| `news.events` | News and events | Source, time, related instruments |
| `analytics.indicators` | Technical indicators | Parameters, algorithm version, input source |

These identifiers are only a draft protocol. An application should publish a **capability request**, not the name of an API. For example:

```json
{
  "app": "ArcInvest",
  "protocol": "financial-data/v1",
  "required": [
    {
      "capability": "market.candles",
      "markets": ["CN-A"],
      "intervals": ["1d"],
      "adjustment": ["forward"]
    }
  ],
  "optional": [
    {
      "capability": "market.intraday",
      "markets": ["CN-A"]
    },
    {
      "capability": "disclosure.announcements"
    }
  ]
}
```

When the user opens the application, it can identify which capabilities are already connected and which are missing, then show compatible data products. The market matches capabilities and meanings, not merely interfaces that can return some JSON.

Three times need particular care: when a trade occurred, when information was disclosed, and when a system obtained it. Without that distinction, historical validation can use information that was not public at the time. A backtest also has to avoid look-ahead leakage and account for costs, slippage, and out-of-sample behavior. A protocol cannot prove that a strategy makes money.

The general market layer handles product descriptions, discovery, subscriptions, and authorization. Finance, lodging, health care, and other fields maintain their own data semantics, privacy, and licensing rules instead of sharing one universal format. ArcData can provide the mechanism across fields; it cannot define their professional meaning for them.

## 4. A Data Product Is a Bounded Set of Rights

A data market should not become a simple API-key exchange. The unit of supply should be a **Data Product** that describes the data, purpose, update method, quality, responsibility, and rights together.

A data product can take several forms:

- **Raw data:** market data, financial statements, filings, industry classifications.
- **Processed data:** normalized adjustment, cleaned financial indicators, event classification.
- **Calculation services:** indicator computation, historical statistics, data-quality checks.
- **Knowledge data:** corporate relationship graphs, supply-chain material, public-policy material.
- **Real-time services:** subscription feeds, event notifications, scheduled updates.

Processed data and calculation services are especially suited to independent developers, but the rule must be stated again: **processing or converting data does not automatically grant the right to use or redistribute the original data commercially.** Cleaning, aggregating, or calculating an indicator does not create a freely resellable asset.

A data service node might describe a product in its directory like this:

```json
{
  "name": "A-share historical prices",
  "providerDid": "did:example:provider",
  "protocol": "financial-data/v1",
  "capabilities": ["market.candles"],
  "markets": ["CN-A"],
  "intervals": ["1d", "1w"],
  "adjustment": ["forward", "backward"],
  "subscription": { "period": "month", "price": 49, "currency": "CNY" }
}
```

This is still a draft protocol and the price is an example. A real product would also describe endpoints, authorization, coverage, update frequency, historical length, quotas, permitted uses, service quality, revision history, and refund terms. An example product card might say “A-shares, daily bars, forward and backward adjusted, updated after the close of each trading day, ten years of history, CNY 49 a month.” Every one of those values is illustrative; actual terms come from the provider's contract.

## 5. Buying Data Should Feel Like Installing an Extension, Not Reading API Docs

The desired experience is closer to a browser-extension marketplace or a cloud marketplace. A user should not have to study API documentation first. From inside the workbench they should see something like:

- A-share historical prices: connected, daily/adjusted, authorized.
- Intraday prices: used for intraday condition monitoring, not connected.
- Listed-company filings: used for AI summaries and event alerts, not connected.

Only then should they see a comparison and authorization screen:

1. Start the investment workbench. The application detects missing data capabilities.
2. The user chooses providers from one or more Hubs and compares coverage, price, delay, license limits, and service quality.
3. The user buys a subscription and authorizes the application to access named capabilities for a stated purpose.
4. The application receives a restricted credential and begins pulling data or receiving event notifications.
5. The user can renew, revoke authorization, or switch provider; the application notices the state change and adjusts its connection.

When switching providers, if the new service implements the same capabilities and semantics, the application's interface layer does not have to be rewritten. Price adjustment, market times, and field definitions still require a compatibility check. **A matching API name does not prove matching data.**

There are three supply and authorization models:

| Model | Authorization relationship | Market revenue |
| --- | --- | --- |
| Direct sale by provider | User subscribes to a provider entitled to sell | Agreed transaction service fee |
| User-supplied API key | User already has a provider account | Adaptation, hosting, or computation fee |
| Authorized resale | Platform or node has redistribution rights | Subscription revenue shared with the provider |

I think the second model is best for early validation. If the user already has a data account, it has the lowest start-up cost and does not require a resale relationship first. But the provider's terms still have to allow a third-party application to call on the user's behalf. Technical feasibility does not create permission.

These models also apply to a self-deployed workbench. The user can buy software and run it on their own device, while the market provides data-product discovery, subscription, and authorization. The market should not require the workbench to contact one software vendor's license server before it can start. Self-deployment reduces the platform's opportunity to touch a user's positions and research records, but it does not solve piracy: an installer can be copied, and a license check can be bypassed. What the market can control is data authorization and service access, not whether the software is locked shut.

Even with a license and access credentials, paid data may still be forwarded in violation of terms. Supplier licenses, short-lived credentials, quotas, and anomaly monitoring can lower the risk. They are not perfect anti-piracy, and copying an installer must not be treated as obtaining ongoing data or a supplier's license.

## 6. The Real Hard Boundaries: Licensing, Quality, and Finance

### 1. Licensing Must Be Checked Item by Item

In market data especially, at least these distinctions matter: personal versus commercial use; real-time versus delayed data; API calls versus display to third parties; caching, historical storage, and redistribution; raw versus derived data; and use by a human versus processing by an AI model.

A user who buys an API membership does not thereby gain the right to resell the data to other users. The market should require providers to declare a verifiable license scope and, where necessary, restrict a product to user-supplied credentials. **A data-interface subscription is not a resale license.**

### 2. Quality Is More Than an Uptime Number

Every data point should be traceable to its source, time, version, and quality status. A market can expose update delay and historical coverage; missing-data, anomaly, and availability rates; source and license proof; how adjustments, suspensions, and delistings are handled; and version, revision, and complaint records.

A chain can record a registration, license, or digest, but a chain record cannot prove that the underlying data is true. Putting all market data, positions, and private research on-chain is both unnecessary and undesirable. The market sells a checkable product description and ongoing service, not “trust this node.”

### 3. A Data Market Cannot Be a Firewall Around Advisory Regulation

A data market and investment advice are different business layers, but splitting fees or companies cannot be used to avoid regulation. For users in mainland China, if an application actually provides recommendations about specific securities or the timing of trades, it may still require a securities investment advisory qualification. Before launch, a qualified lawyer should review the data license, financial-business boundary, and payment arrangements. This is not only the data market's problem. It applies to every application that uses the data.

## 7. ARC Can Provide Candidate Infrastructure, Not a Finished Market

DID, DID Mesh, AFS, AUP, MCP, and related components can be candidate mechanisms, but they should not be equated with a complete data market:

| Mechanism | Candidate use |
| --- | --- |
| DID | Identify applications, users, data providers, and service nodes |
| DID Mesh | Support node connection and identity resolution |
| Data-product directory | Discover services by capability, market, and price |
| Authorization | Control which applications can access which data |
| AFS / AUP | Assess whether they fit data access and authorization flows |
| MCP | Expose invokeable data capabilities to AI agents |
| NFT / on-chain credential | Optional proof of subscription rights, registration, or settlement |
| ABT | Optional payment, service registration, or ecosystem incentive mechanism |

One distinction is especially important: **DID Mesh solves connection and identity; it does not automatically provide a global data directory.** Product registration, indexing, subscription state, revocation, health checks, and dispute handling all need separate design.

A data market should also allow multiple Hubs. Service nodes own a DID and can voluntarily register data products in a public directory. Different Hubs can index the same public records and compete on search, ratings, classification, and recommendations. Users can connect directly to a data node or buy through a Hub.

A private data node need not register publicly or stake an NFT. If NFT registration or ABT staking is introduced later, it could serve as a participation requirement or anti-spam mechanism for the public market, not as a prerequisite for every connection. **A stake does not prove data quality or a valid license.**

Over time, [ArcCommons](/en/blog/arccommons/) could maintain open data specifications, SDKs, and an adapter directory; [ArcWork](/en/blog/arcwork/) could manage specification work, data adaptation, and maintenance; [ArcSplit](/en/blog/arcsplit/) could distribute revenue under agreements among data services and adapters; and [ArcDAO](/en/blog/arcdao/) could govern shared protocols, version changes, and disputes. ArcData Market handles discovery, subscription, and authorization, while ArcInvest and other applications consume data and deliver business value. The first version does not need DAOs, NFTs, or on-chain revenue sharing. Get interfaces, subscriptions, and authorization working first.

## 8. Business Model: Transaction Value Is Not Market Revenue

An open market has more potential revenue sources than software licensing, but every source should correspond to a specific service:

| Revenue source | Who pays | Value provided |
| --- | --- | --- |
| Self-operated data subscriptions | Users | Lawfully licensed data products |
| Market transaction service fee | Data providers or buyers | Discovery, subscription, and transaction service |
| Adaptation fee | Users or providers | Common interfaces and data conversion |
| Hosting and computation | Users, developers | Scheduled jobs, indicator calculation, AI processing |
| Enterprise node services | Enterprise customers | Private deployment, operations, service guarantees |

Supporting all three access models matters. A direct provider sale can carry an agreed transaction fee. A user-supplied key can carry an adaptation, hosting, or computation fee. Resale and sharing with a provider only make sense once permission exists and the contract specifies the split.

This table covers only the data market's revenue. Revenue from workbench software such as ArcInvest belongs to the application and should not be mixed into the market's subscription revenue.

Assume, purely for illustration, that a data product costs CNY 100 a month and has 1,000 active subscriptions. Monthly transaction value is CNY 100,000. If the market collects an agreed 10% service fee, market revenue is CNY 10,000 and the rest goes to the provider under contract. Transaction value is not the market's operating revenue; the service fee still has to cover operations, payment, and support costs.

The market does not need to produce all the data itself. More third-party products give applications more choices; more applications give data providers more reason to join. That is a network effect, but it does not happen automatically. It has to be built through real products and real transactions.

## 9. MVP: Five Steps to One Working Loop

1. **Extract the data interfaces from the current investment workbench.** Separate market data, filings, and indicator calculation from the interface and AI analysis. Define TypeScript types, a standard API, timestamps, and error rules. Connect two lawfully available data sources and test whether a switch really works.
2. **Publish the data-adapter SDK.** Provide templates, capability declarations, test cases, quality checks, and local tools so third parties can develop and deploy adapter nodes independently.
3. **Build a minimal market.** Implement provider registration, a product directory, compatibility filters, subscription status, authorization, and revocation. One Hub can operate at first while the directory protocol is open.
4. **Validate payment inside the application.** Complete discovery, selection, connection, updating, and provider switching inside ArcInvest. Test whether users will pay for data and ongoing service.
5. **Open the network later.** Support independent Hubs, third-party data nodes, cross-application authorization, agent calls, and settlement or contribution distribution that complies with licenses.

The technology can start with Next.js, TypeScript, Node.js, and SQLite. Build a protocol package, adapter SDK, data gateway, market directory, and one reference application before attempting a large distributed platform.

The test is not the number of registered nodes. It is whether **one data product can be reused lawfully by several independent applications, and one application can switch to a provider whose semantics are compatible and whose license is valid without rewriting its interface layer.** Compatibility still has to be established through tests and real data.

## 10. Expansion Order: The Mechanism Is Reusable, Not the Meaning

Investment applications are only the first scenario. Later, [ArcStay](/en/blog/openstay-digital-storefront/) could subscribe to geographic and travel data, [ArcShop](/en/blog/arcshop/) to product catalogs and logistics data, and [ArcCare](/en/blog/arccare/) to institutional and professional-qualification information under strict authorization. AI agents could call authorized data services for particular tasks.

But data semantics, privacy rules, and licensing differ greatly across fields. The general layer handles discovery, product description, authorization, subscription, and settlement mechanisms. Finance, lodging, health care, and other domains maintain their own data specifications. Medical and health information in particular needs caution; the existence of a “data space” does not make it suitable for a public marketplace.

## 11. Risks, Boundaries, and Open Questions

- **The cold start.** Without data products, applications have nothing to choose from. Without real applications, providers have no reason to invest. Start with one application, one field, and a few critical capabilities rather than every data category.
- **The licensing chain.** Data may pass through several hands, and a provider may not hold redistribution rights. Expose the license scope, remove noncompliant products, and define dispute and accountability mechanisms.
- **Quality and semantic inconsistency.** Delay, missing data, adjustment differences, and revisions can make interfaces that look compatible produce different results. Quality checks, compatibility tests, and revision records belong in the product.
- **Credentials and privacy.** Restricted credentials, least privilege, and secure storage need actual implementations. A public directory must not expose user keys, positions, subscription relationships, or research content.
- **Software piracy and data forwarding.** Self-deployment reduces the platform's access to user data; it does not eliminate piracy. An installer can be copied, a license check can be bypassed, and paid data can still be forwarded. Licenses, credentials, quotas, and anomaly monitoring can reduce the risk; they cannot promise perfect protection.
- **A new Hub monopoly.** If one Hub controls discovery and trust, an open market recentralizes. Multiple Hubs, public interfaces, and portable subscriptions are necessary checks.
- **Settlement, governance, and funding.** Refunds, data errors, cross-node disputes, the open-source license, governance, and maintenance funding remain unanswered. A blockchain or token is not an automatic solution.
- **Open business choices.** The target market and structure for working with licensed institutions, the first data sources and real licensing quotes, the first protocol and provider mix, the credential model, and the market's service fee all require validation in a real project.

## Conclusion: Let the Market Connect Data, Not Possess It

What ArcData Market wants to test is not whether a larger data storefront can be built. It is whether a different supply relationship can work. An application need not buy an entire data supply chain. A provider need not give up its product and customer relationships. A user can choose and switch services when the license is clear and the semantics are compatible.

If that works, a data market stops being a toll gate and becomes infrastructure shared by applications, Hubs, and agents. **ArcData Market — A market for data, not a monopoly over it.**
