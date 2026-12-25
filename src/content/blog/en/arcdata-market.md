---
title: 'ArcData Market: An Open Data Market That Does Not Own the Data'
description: 'ArcData Market is a concept for an open data market where applications declare capability requests, licensed providers offer bounded Data Products, and multiple Hubs match them. Users authorize apps to connect directly to providers.'
pubDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 16
tags: ['ArcData Market', 'Data Market', 'Data Product', 'AI Agent', 'ARC']
cover: '/images/covers/arcdata-market-en.jpg'
---

> **A note on the concept**: ArcData Market is a working name and remains at the product-concept stage. This article describes a target product and architecture. It does not mean that ARC already has every capability mentioned here, or that any data provider has granted permission. The identifiers, capabilities, and prices below are examples, not real quotations. Licensing, securities investment advice, and payment arrangements are not legal or investment advice either.

A data market is easy to turn into an API catalog: list suppliers, endpoints, and prices, then leave developers to decide whether they can use the data. But a catalog answers only where a call can be made. It does not answer the harder questions. What may this data be used for? Do two fields mean the same thing? Who is accountable for quality? What happens when a license expires? If the provider changes, does the application have to be rewritten?

In [Apps Don't Need to Own the Data](/en/blog/arcinvest-open-data-market/), I explained why an AI investment workbench and a data market have to be designed together. This article looks at the market itself. It is not another centralized data storefront. It is market infrastructure for connecting demand, supply, licensing, and discovery.

## 1. Why Not Build Another Endpoint Marketplace?

For an investment application, acquiring, licensing, cleaning, updating, and quality-assuring data can cost more effort than the model. In the usual model, each application buys data and binds the provider, endpoints, and cost into its own product. Every new application repeats the integration. Every change of provider can disturb field mappings, historical definitions, and research rules.

The open model separates those concerns. Application developers state what data they need. Data providers offer products within their licensed scope. Adapter developers handle compatibility and testing. Market Hubs provide discovery and subscription. Users choose and authorize. The important thing is not simply having more data. It is that **supply can be described, a request can be matched, authorization can be managed, and a service can be replaced**.

ArcData Market therefore has a specific role: it is first a layer of **market infrastructure** through which a Data Product can be discovered, compared, subscribed to, authorized, and revoked. The data itself can stay on a provider's node, or the provider can deliver it directly to an application after authorization. A Hub does not have to become a toll gate through which every byte passes, and the market does not need to pull every transaction into its own database.

## 2. Six Roles in the Market

ArcData Market does not squeeze every participant into one platform. Each role carries a distinct responsibility and can operate independently:

| Role | Responsibility | What it should not do |
| --- | --- | --- |
| Data source | Provide raw data and clear permission | License rights it does not hold |
| Data service node | Acquire, clean, update, expose an interface, and describe quality | Use "processing" to bypass the original license |
| Adapter developer | Format conversion, semantic compatibility, testing, maintenance | Treat an adapted result as ownership of the data |
| Market Hub | Catalog, indexing, compatibility filtering, subscription, dispute entry | Hold the data hostage or grant a license on a provider's behalf |
| Application developer | Define needs, build the product, explain results | Publish user keys in a public directory |
| User | Choose products, authorize applications, pay, revoke, and switch | Be locked into automatic renewal or a service they cannot leave |

Roles can overlap. A provider may run a Hub; an application may publish its own data product. But the responsibility attached to each role has to be explicit. A Hub in particular may charge for discovery and matching, yet indexing a product does not give it the right to distribute the data.

## 3. A Domain Protocol Comes Before a Usable Market

Requests and supply need a common language, but I do not believe one format can describe every kind of data well. A better division is this: **the general market layer manages product descriptions, discovery, subscription, and authorization; each domain maintains its own semantics.** In finance, a first version could be called Financial Data Protocol v1.

An application publishes a capability request, not the name of an API. It might ask for "mainland China A-share daily bars, forward-adjusted, with a specified trading calendar," or for "original filings and their publication times." A market should match providers that can honor those meanings, not every endpoint that says it offers "K-line data."

| Capability (example) | Semantics that must be specified |
| --- | --- |
| `market.candles` | Market, interval, price adjustment, trading calendar |
| `market.quote` / `market.intraday` | Trading session, latency, update frequency |
| `fundamentals.financials` | Reporting period, disclosure time, currency |
| `disclosure.announcements` | Original document, publication time, security identifier |
| `news.events` | Source, time, related instruments |
| `analytics.indicators` | Parameters, algorithm version, input source |

This table is an example, not the whole protocol. A first version could prioritize daily bars, intraday data, and filings, but even those three require definitions for security identifiers, time zones, price units, adjustment, missing values, suspensions, delistings, trading calendars, pagination, error codes, versions, and compatibility tests. The details look small. They decide whether two systems mean the same thing when both say "the same data."

Financial data also calls for three separate times: when a trade occurred, when information was disclosed, and when a system obtained it. A backtest that uses information not public at the time can be distorted by look-ahead bias. Even with the times aligned, costs, slippage, and out-of-sample validation matter. A beautiful curve is not proof that a strategy works.

## 4. A Data Product Puts Licensing and Quality Into the Product

The unit sold in ArcData Market is a **Data Product**, not a bare API key. A data product can be raw data, processed data, a computation service, a knowledge graph, or a real-time feed. Whatever its form, it has to state both its rights boundaries and its responsibility.

For example, the public description of a "mainland China A-share historical prices" product might look like this. Its capabilities, market, and price are all examples, not an existing quotation:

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

A real listing would also need endpoints, authorization methods, historical coverage, update frequency, quotas, permitted uses, quality measures, refunds, and service terms. The public directory does not store user credentials, and price and capability are not the only information about a product. A user should be buying a defined set of rights, not an endpoint address with a "try it after you pay" sign.

Adapter developers can independently supply field mappings, quality checks, and computational services. Their work makes the market more useful, but **processing data does not automatically grant the right to redistribute the original.** Cleaning, aggregating, or calculating an indicator does not create a freely resellable new asset. License conditions have to travel with the product.

## 5. How One Subscription and Connection Works

Suppose [ArcInvest](/en/blog/arcinvest/) starts for the first time and finds that daily bars, intraday data, and filings for mainland China A-shares are not yet connected. The path might look like this:

1. The workbench turns its real requirements into a capability request that names the missing semantics and optional conditions.
2. The user searches one or more Hubs for compatible products and compares price, coverage, latency, licensing, quality, and service terms.
3. The user subscribes to a data product and explicitly authorizes ArcInvest to use named capabilities, for a stated purpose, until a stated time.
4. The application receives a short-lived, least-privilege credential and connects to the provider's node to pull data or receive a feed. Where the license and terms allow, data can travel directly from provider to application without passing through a Hub.
5. The user can inspect usage, expiry, renewal, revocation, and switching. Before a switch, the product checks the new provider's field semantics and historical values, then lets the existing rules continue to run.

There are three commercial paths: the provider sells directly, the user brings an API key, or a reseller operates with permission. The first two are better early tests because responsibility is easier to see. Even then, one has to check whether an application calling a provider for a user is allowed by the provider's terms. Credentials belong in secure storage. They do not belong in a public directory or on a chain.

The three paths also have different economics. When a provider sells directly, the market can charge a service fee under an agreement. When the user brings a key, the market can charge for hosting, adaptation, and computation. Resale and revenue sharing only make sense once permission exists and the contract specifies the split. The market cannot treat "resale by default" as a system assumption.

## 6. Licensing, Quality, and Regulation Are Hard Boundaries

The part of a data market that is easiest to underestimate is not the API work. It is rights and responsibility. Data reachable through an API is not necessarily licensed for a commercial product. A personal membership is not a resale license. At least the following need explicit answers: personal or commercial use; real-time or delayed data; display or redistribution; caching or long-term storage; derived indicators; and whether processing by AI is allowed. Miss one condition and a product can turn into risk after launch.

Quality is more than an endpoint returning HTTP 200. A product page should show provenance, proof of licensing, coverage, missing-data rate, latency, availability, revision history, and a complaint route. A hash on a chain can show that a record has not changed since it was written. It cannot establish that the original data is true, and it is no substitute for a license or data governance. Financial data adds specific edge cases: interruptions, different adjustment methods across providers, suspensions, trading calendars, and the mixing of intraday and closing values. A responsible product exposes versions, timestamps, and an abnormal status.

Regulation has to be understood before growth, not after it. In mainland China, charging users for a service that recommends specific securities or the timing of a purchase or sale may require a securities investment advisory qualification. Calling the service a "data subscription" or adding a disclaimer at the end does not automatically change its nature. A qualified lawyer should review the actual functions, default rules, marketing, and pricing before launch. Where needed, the work should be done with a licensed institution under a lawful arrangement. A tool-only route also needs review; naming it one thing or adding a disclaimer does not establish an exemption.

A data market and an advisory business can operate on separate layers, but **separation is not a way to evade regulation through corporate structure**. Payment settlement, privacy, and cross-border requirements also have to be checked. A market cannot become a channel for packaging unlicensed data as products, and "callable" must not be treated as "usable for anything."

## 7. What ARC Can Do, and What It Cannot

An open data market easily begins with NFTs, tokens, and on-chain settlement. I would answer those questions later. The first version is better spent testing the parts of ARC that concern identity, connection, and authorization, and their current interfaces have to be checked. Capabilities that do not yet exist cannot be treated as a foundation.

DID and DID Mesh can serve node identity, resolution, and connection. Resolution of a DID you already know, however, is not the same as discovering a product among many unknown nodes. Directories, indexes, and search still have to be built. AFS and AUP could be evaluated for data access and authorization flows. MCP could expose authorized service capabilities to agents. The product directory and Hubs handle registration, indexing, search, compatibility matching, and subscription state. NFTs or ABTs could be optional tools for registration, rights records, payment, or incentives, but they are not a prerequisite for connecting.

The first version therefore does not need a DAO, NFTs, or on-chain settlement. Data products can choose to register publicly; multiple Hubs can index those public records and compete on search and service. A private node need not publish its catalog or stake anything. What does need to be implemented is a complete lifecycle: registration status, revocation, an online check, subscription authorization, and indexing. **A stake does not prove that a node is online, that its data is good, or that it is lawful.** Market data and private positions should not all be put on a chain.

Over the longer run, [ArcCommons](/en/blog/arccommons/), [ArcWork](/en/blog/arcwork/), [ArcSplit](/en/blog/arcsplit/), and [ArcDAO](/en/blog/arcdao/) could contribute on different layers: maintaining specifications and SDKs, organizing adapter work, distributing revenue under contracts, and governing shared protocols. An open-source license alone does not create an obligation to share revenue. What is needed here is not "put everything on a chain." It is identity that can be recognized, rights that can be checked, and services that can be replaced, while independent operators keep room to run their own businesses.

## 8. Where Revenue Comes From, and How to Price It

ArcData Market can earn revenue from market service fees, lawfully operated data products, adaptation and computation, hosting, enterprise deployment, and agent calls. Each service needs its own price. **Software, data, and computation should not blur into one opaque subscription.**

Suppose a data product costs CNY 100 a month, has 1,000 subscriptions, and the market charges a 10% service fee. Transaction value is CNY 100,000, and market service revenue is CNY 10,000. That is service revenue, not profit. Data licensing, model usage, servers, payment fees, support, taxes, and compliance costs still come out. The calculation is an assumption to illustrate the structure, not a market forecast.

Direct sale by a provider, a user-supplied key, and resale with permission imply different fees and sharing arrangements. The order should be: obtain a real licensing quote, estimate the cost of serving one user, and then set the market fee, plan, and revenue split. Setting a price before discovering that it does not cover cost is an easy mistake in this kind of product. For an early market, I would rather prove the value of access and switching before arguing about fees at scale.

## 9. Start With One Dataset, Two Providers, and One Switch

ArcData Market does not need to begin as a global data exchange. A testable path looks like this.

### Phase 1: Demand, Protocol, and Two Lawful Sources

Extract the real data interfaces, types, timestamps, and error rules from [ArcInvest](/en/blog/arcinvest/) and turn them into a capability request. Connect two lawfully available providers with similar semantics and test whether the same workbench can switch between them. Licensing and the boundaries of the financial service have to be clarified first.

### Phase 2: Adapter SDK and a Minimal Market

Publish an adapter SDK, capability declarations, compatibility tests, and a local template. Implement provider registration, a product directory, compatibility filtering, subscription, authorization, and revocation. The goal is not a large catalog. It is to make one Data Product describable and correctly connectable.

### Phase 3: Multiple Hubs and the Full Loop

Complete the loop inside the workbench: discovery, subscription, authorization, connection, updates, alerts, and switching. Let multiple Hubs index public products so users can compare price, coverage, licensing, and quality. On a switch, verify historical data and field semantics so rules do not fail silently.

### Phase 4: Cross-Application Access, Agents, and Compliant Settlement

Open independent Hubs, third-party nodes, cross-application authorization, and agent calls. Design settlement and disputes only after legal and payment-compliance review. Agents may use data and services only with the user's authorization, and their output needs citations and uncertainty.

Metrics include successful connections, switching cost, data latency and missing values, cost per user, subscription conversion, and retention. The final success criteria are concrete: **one data product can be reused lawfully by several independent applications, and one application can switch between providers whose semantics are compatible and whose licenses permit the use.** A rich catalog without real connections, or a single provider with no replacement path, has not yet produced an open market.

## 10. The Expansion Path: Not Every Dataset Belongs in a Public Market

The same market layer could serve other domains. [ArcShop](/en/blog/arcshop/) could connect product and logistics data; [ArcStay](/en/blog/openstay-digital-storefront/) could connect geographic and travel data. Where [ArcCare](/en/blog/arccare/) involves medical or other sensitive information, privacy and licensing need a separate design. Such data should not be assumed to belong in a public marketplace. The general market layer can be reused, but each field must establish its own semantics, quality standards, and liability boundaries.

Finance is a useful first proving ground because data is dense, licensing is complicated, timeliness matters, and errors are expensive. It forces the market to answer the hardest questions: what makes two fields semantically compatible, what makes a license sufficient, and what makes a switch trustworthy.

## 11. Risks and Unresolved Questions

- **The cold start.** With too few providers, applications do not come; with no real demand, providers do not invest. An MVP should begin with a concrete application and concrete capabilities, not with a race to cover every category.
- **Unclear licenses and provenance.** Data may pass through several hands, and a provider may not hold redistribution rights. The market has to expose the licensing chain and scope, and remove and hold accountable products that violate them.
- **Quality and consistency.** Outages, delays, adjustment differences, and changed definitions can make interoperability look real when it is only surface-level. Quality measures and historical consistency tests must be part of the product.
- **Credentials and privacy.** Short-lived credentials, least privilege, and secure storage have to be implemented. A public directory must not expose user keys, positions, or subscription relationships.
- **A Hub becoming the new gatekeeper.** If only one Hub controls discovery and trust, an open market can recentralize. Multiple Hubs, public interfaces, and portable subscriptions are necessary checks.
- **Settlement and disputes.** Who issues a refund, who handles a data error, and how a dispute crosses Hubs all need real contracts and tested procedures. A blockchain is not an automatic answer.
- **Questions still open.** The target market and structure for working with licensed institutions, the first data sources and commercial licensing quotes, the first protocol and provider mix, the credential and authorization model, market settlement and dispute resolution, and the open-source license, governance, and maintenance funding all need further work.

## Conclusion: Let the Market Connect Data, Not Possess It

What ArcData Market wants to test is not whether a larger data marketplace can be built. It is whether a different supply relationship can work. An application need not buy an entire data supply chain. A provider need not give up its product or customer relationship. A user can choose and switch services when the license is clear and the semantics are compatible.

If that works, a data market stops being a toll gate and becomes infrastructure that applications, Hubs, and agents can all use. **ArcData Market — A market for data, not a monopoly over it.**
