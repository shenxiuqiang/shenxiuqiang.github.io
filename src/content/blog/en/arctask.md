---
title: 'ArcTask: A Decentralized Local Services Network'
description: 'ArcTask is a concept for a local services network built on DID Mesh, NFT Factory, and the ABT economy: service providers run independent service nodes, users discover and book them through multiple Hubs, and AI agents match needs by location, price, reviews, and capability. This article covers market logic, product architecture, trust mechanisms, business model, and a phased roadmap.'
pubDate: '2026-12-20'
category: 'product'
series: 'open-application-network'
seriesOrder: 7
tags: ['ArcTask', 'DID Mesh', 'AI Agent', 'Local Services']
cover: '/images/covers/arctask-en.jpg'
---

A leaking pipe, an air conditioner that will not cool, help with a move, new wiring at home — local services share one thing: **the work happens in physical space, and before choosing a provider, customers find it hard to judge service quality.**

Over the past decade or so, platforms such as TaskRabbit, Thumbtack, 58.com, and Meituan Home Services have proved that this demand is real, frequent, and huge. But most existing models are built on centralized platforms: the platform gathers providers, controls traffic and ranking, and owns reviews, transactions, and customer relationships.

ArcTask starts from a different premise:

**Every service provider runs its own service node. Every developer or organization can operate its own service Hub. Users and AI agents discover, compare, and book services through open protocols.**

> This is the ArcTask product concept. This article describes the target architecture, product logic, and phased validation plan; it does not present unbuilt features as existing capabilities. Specific protocols, economic parameters, and launch scope still need validation.

![ArcTask concept illustration: local service categories, a service provider, and a mobile booking interface](/images/posts/arctask/arctask-concept.webp)

> Above: the ArcTask concept illustration, showing local service categories, service nodes, and open booking.

## ArcTask at a glance

- **Positioning**: a decentralized local services network, not a larger centralized home-services marketplace.
- **Core unit**: Service Node — the provider's own identity, service catalog, pricing, availability, booking, orders, and customer relationships.
- **Discovery layer**: Service Hub — a discovery and traffic node that aggregates services by city, category, community, or audience.
- **Participants**: consumers, service providers, service workers, Hubs, developers, and AI agents.
- **Trust mechanisms**: DID identity, verifiable credentials, service records signed by both sides, public reviews, and dispute handling.
- **Economic mechanisms**: service node registration NFTs, optional staking, promotion and order fees, and Hub revenue sharing.
- **Technology foundation**: ARC, DID Mesh, AFS Mesh, NFT Factory, ABT, and Agent Access / MCP.
- **Starting point**: one city and one service category, not a nationwide platform from day one.

## 1. Four Tests: Is ArcTask Worth Building?

Before discussing product details, we assessed the idea along four dimensions: market demand, users' incentive to migrate, the necessity of decentralization, and fit with ArcBlock technology.

| Dimension | Assessment | Rationale |
| --- | --- | --- |
| Market demand | Strong | Repairs, housekeeping, moving, renovation, locksmithing, and drain cleaning are real, recurring needs; existing platforms have already proved the market size. |
| Incentive to migrate | Present, but not automatic | Providers dislike high commissions and platform traffic rules; consumers want transparent prices, trustworthy reviews, and repeat booking. But moving away means losing existing convenience, so the new experience must earn the switch. |
| Necessity of decentralization | High | Credentials, service records, reviews, and customer relationships should belong to both service parties, yet they are usually locked inside platforms; providers cannot carry their reputation across platforms. |
| Fit with ArcBlock technology | High | DID provides identity and credentials, DID Mesh connects service nodes, ARC / Blocklet provides an independent runtime, and NFT Factory and ABT can explore participation and distribution mechanisms. |

Among these four dimensions, the emphasis should not be on decentralization itself. The key observation is that **local service providers already have teams, customers, and service capability; what they lack is a low-cost digital operating entry point.**

If a platform only provides a listing page while taking the customer relationship, review system, and pricing power, its value to providers is limited. ArcTask aims to fill exactly that gap.

## 2. What Existing Platforms Solve, and What They Leave Behind

The value of centralized platforms is obvious: they reduce search costs for consumers and bring orders to providers.

But the platform model also creates structural problems.

### For service providers

- They must follow platform traffic rules and ranking mechanisms; customer acquisition is not fully under their control.
- Commissions, promotion fees, and paid ranking erode already modest service margins.
- Customer relationships belong to the platform; providers find it hard to build a customer base that is truly their own.
- Service records and reviews are not portable; moving to another platform means starting reputation almost from scratch.

### For consumers

- Search results and recommendations can be shaped by commercial factors; prices and quality are not always transparent.
- The review system is controlled by the platform, making it hard to tell which reviews come from real transactions.
- The same provider may look different across platforms, making comparison and repeat booking harder.

### For platforms themselves

A platform must answer both "who will provide the service" and "how is trust established." In the end, it often relies on heavy operations such as vetting, insurance, customer service, and claims, turning trust into a platform brand. That raises operating costs and concentrates the market's trust in a few platforms.

Research by OCC Strategy on the home and personal services market also observed that **repetitive, standardized services are more likely to form sustainable transactions, while trust and platform monetization remain the main challenges.**

ArcTask's view is that the root problem is not simply that platforms are greedy. It is that **identity, reputation, services, and transaction relationships are not organized in a way that providers can carry with them.**

## 3. The ArcTask Product Structure: Service Node + Hub

ArcTask does not aim to build another mega-platform that owns all providers, orders, and reviews. It aims to build a network of independent service nodes and multiple Hubs.

### 3.1 Service Node: the provider's own operating node

Every repair company, housekeeping company, independent tradesperson, or studio can deploy its own Service Node. It is not a simple profile page but an independent service operating unit, including:

- **Merchant and node identity**: merchant DID, runtime node DID, service worker DIDs, and the authorization relationships among them.
- **Service catalog**: services, prices, service areas, available times, service process, and warranty terms.
- **Booking and orders**: customers can book and order directly from the service node rather than only through a platform.
- **Customer relationships**: providers can keep their own customers, repeat-booking history, and service history.
- **Customer service**: support, after-sales, refunds, and complaint records.
- **Reputation and credentials**: business license, industry qualifications, insurance, training records, historical service records, and customer reviews.
- **Agent interfaces**: standardized interfaces to describe services, check availability, quote prices, and accept bookings.

Providers can be listed in multiple Hubs at the same time, and can also keep their own website, community channels, and offline customer channels.

### 3.2 Service Hub: discovery, aggregation, and traffic distribution

A Hub is an open local service discovery node. Any organization can operate one, for example:

- a general home-services Hub for a city or district;
- a vertical Hub for appliance repair, housekeeping, renovation, or moving;
- a local services Hub run by a community, property manager, or business park;
- a certified Hub operated by an insurer, renovation company, or local media outlet.

A Hub's core capabilities include:

- **Service discovery**: find service nodes through DID Documents and standardized service descriptions;
- **Aggregation and search**: filter by service type, distance, price, availability, rating, and qualifications;
- **Comparison and recommendation**: help users compare prices, service scope, and fulfillment capability;
- **Traffic distribution**: bring new customers to providers and charge according to transaction or service agreements;
- **Value-added services**: certification, insurance, after-sales, marketing, review management, and so on.

**A Hub is not the owner of the providers. It is an organizer of the service network, a discovery layer, and a traffic service provider.** The same provider can be listed in several Hubs; users can choose the Hub they trust.

### 3.3 Users and AI agents: two entry points

Users can browse Hubs, compare providers, and book directly. They can also express their needs to an AI agent and let the agent handle discovery, filtering, and preparation for booking.

As a result, providers no longer serve only "people who opened a particular app." They can also serve "agents acting on a request."

## 4. A Complete Home-Service Flow

Consider a concrete scenario: a customer's kitchen pipe is leaking. They want a nearby tradesperson to come tomorrow morning for under 300 yuan.

1. **Express the need**: the user tells a Hub or agent the problem, location, time, budget, and constraints, such as "tomorrow morning, invoice available, and a repair warranty."
2. **Discover candidates**: the Hub filters local service nodes by location, category, and availability; an agent can also query multiple Hubs at once.
3. **Verify identity and qualifications**: resolve each candidate node's DID, read its public service description and verifiable credentials, and check its business license, insurance, repair qualifications, training records, and service history.
4. **Establish a secure connection**: the parties connect through DID-TLS; the service node can expose pricing, availability, and booking interfaces as needed.
5. **Get a quote and available times**: the service node returns a clear scope, arrival time, price, possible extra charges, and warranty terms.
6. **Book and authorize**: the user confirms and creates a booking. If an agent acts on the user's behalf, it must stay within authorized limits, such as a maximum amount, time window, and transaction confirmation method.
7. **Payment and fulfillment**: depending on the scenario, the parties may use prepayment, a deposit, payment on completion, or escrow settlement; arrival time, service details, and completion status are recorded.
8. **Mutual confirmation**: after service completion, the user and provider confirm the service record, with photos, signatures, receipts, and warranty documents where needed.
9. **Reviews and reputation updates**: reviews are tied to service records and become portable reputation history, not property of one platform.
10. **Dispute handling**: if quality or charges are disputed, the case follows pre-agreed rules into complaints, third-party verification, insurance, or arbitration.

The most important change in this flow is not where the page lives. It is that **providers and customers establish a direct relationship, while the Hub handles discovery and distribution instead of being the only owner of that relationship.**

## 5. Where Does Trust Come From? A DID Is Not Trust Itself

The easiest misunderstanding about decentralized networks is that **having a DID means being trustworthy.**

In fact, a DID proves only who controls an identity, not that a provider is reliable. Real trust must be layered:

- **Identity**: the provider, service worker, and node each have DIDs, with authorization relationships among them;
- **Qualifications**: verifiable credentials issued by trusted issuers for business licenses, industry permits, insurance, training, and background checks;
- **History**: past service records, fulfillment results, customer reviews, and dispute outcomes;
- **Protection**: warranty, compensation, insurance, and dispute mechanisms;
- **Constraints**: admission rules, spot checks, penalties, and revocation at the Hub or network level.

One design principle matters: **reviews and service records should be tied to real transactions and confirmed by both parties.** That way, a provider's reputation can travel across Hubs instead of restarting on every platform.

At the same time, a DID is not authorization, and it does not mean a service is online. Knowing someone's DID does not automatically grant access to prices, availability, customer data, or payment capability. Private information such as addresses, phone numbers, and appointment times should follow minimal disclosure and be shared only as needed after a booking is confirmed.

Trust is not purely a technical problem either. **Without real credential issuers, dispute mechanisms, and clear legal responsibility, "verifiable trust" degrades into a slogan.**

## 6. AI Agents: The Next Entry Point for Local Services

This is one of the most promising directions for ArcTask.

Today, users usually open an app, type a keyword, scroll through listings, read reviews, and compare prices themselves. In the future, users can tell their agent:

> "My kitchen pipe is leaking. Tomorrow morning would work, budget under 300 yuan. Find a tradesperson within 5 km with a repair warranty and a recent rating above 4.8."

An agent can:

- understand the problem, location, time, and budget;
- discover candidate providers across multiple Hubs and service nodes;
- retrieve prices, availability, qualifications, and service history;
- compare offers from different providers;
- ask providers further questions about scope and extra charges;
- create a booking under the user's authorization;
- pay through a supported method;
- track service status and after-sales.

For this to happen, service nodes need to provide **agent-ready service descriptions**: standardized service catalogs, pricing, availability, booking interfaces, order status, and cancellation rules; and expose capabilities to agents through MCP or similar interfaces where needed.

The boundary must be clear: an agent must not gain unlimited booking, payment, or refund authority just because it can call an interface. Users must be able to set authorization scope, spending limits, and confirmation points; high-risk actions still require human confirmation.

## 7. Business Model: NFTs, Staking, and Transparent Revenue Sharing

ArcTask aims to build a sustainable service economy, not a market held up by subsidies. Possible revenue and distribution mechanisms include:

- **Service revenue**: providers earn money by delivering services and set their own prices and policies.
- **Hub revenue**: promotion, advertising, order referral commissions, membership, certification, insurance, and other value-added services.
- **Node registration**: a service node can register a participation credential through NFT Factory, recording node identity, ownership, and participation status so multiple Hubs can recognize it.
- **Optional staking**: providers may voluntarily stake assets as a commitment to quality and fulfillment; violations or fraud are penalized or used for compensation under public rules.
- **Fee sharing**: order service fees, Hub promotion fees, and infrastructure fees are distributed among participants under public, transparent rules.

Two points must be emphasized.

First, **an NFT is not a get-rich-quick instrument.** The purpose of a service node NFT is participation and identity recording. Whether it is transferable and how it links to reputation needs careful design to avoid becoming a speculative asset.

Second, **staking and token economics must serve real transactions.** If users come not because they need a service but because they hope to profit from a token, the network has no foundation. In the early stages, ArcTask can even skip complex token mechanics and validate demand using public fee and settlement rules.

What ArcTask must prove is whether lower commissions, better service relationships, and portable reputation can produce real transaction growth — not whether a token price can rise.

## 8. Why ArcBlock? Mapping the Technology

ArcTask does not need to build identity, connectivity, and economic infrastructure from scratch. It can use ArcBlock's existing technology stack layer by layer:

| Product need | Technology |
| --- | --- |
| Identities for providers, workers, users, and nodes | DID |
| Verifiable credentials for qualifications, insurance, training, and service records | VC (verifiable credentials) and issuance mechanisms |
| Mutual authenticated connections between service nodes | DID-TLS / DID Mesh |
| Service discovery, search, comparison, and traffic distribution | DID Document + Service Hub |
| Remote resource and service access | AFS Mesh |
| Running and deploying independent service nodes | ARC / Blocklet |
| Node participation credentials | NFT Factory |
| Network incentives and settlement exploration | ABT |
| AI agent interaction with service nodes | Agent Access / MCP |
| Verifiable transaction and fulfillment records | On-chain records, signatures, and credentials |

One distinction matters: **DID Mesh solves connection, authentication, and authorization for known DIDs; it is not a network-wide semantic search engine.** For a user to "find an air-conditioning repairer in Beijing," a Hub, directory, index, reviews, and recommendation mechanisms are still needed. ArcTask's Hub fills that "findable" layer.

Also, not all data needs to go on-chain. Orders, chat records, street addresses, and other high-frequency or private data should stay on service nodes or local environments. On-chain records are better suited to the necessary identity, authorization, credential status, settlement, and dispute proofs.

## 9. Start With One City and One Category

ArcTask should not begin as a local services platform covering the entire country. An open network does not solve the cold-start problem by itself; demand and trust must be built through local density.

Four phases of validation are suggested.

### Phase 1: Single-city, single-category MVP

Choose a trust-sensitive, relatively standardized category with repeat potential, such as air-conditioner cleaning and repair, housekeeping, or drain cleaning; start with a group of vetted providers in one city.

The MVP includes service nodes, DID identity, service catalog, pricing and availability, booking, mutual confirmation, and basic reviews.

The questions for this phase: Are providers willing to put real services on a node? Are users willing to book through a new entry point? Are both sides willing to leave verifiable records after service completion?

### Phase 2: Multiple Hubs and trust mechanisms

Introduce a second Hub, such as a community Hub or a category Hub, and add credentials, insurance, warranties, and dispute handling. Test whether a provider discovered through multiple Hubs gets incremental orders.

### Phase 3: Open network and protocols

Open Hub, service catalog, booking, and review interfaces to third-party developers, so different teams can build their own Hubs, provider tools, and certification services.

### Phase 4: AI Agent Commerce

Let agents discover and compare across multiple Hubs and service nodes, and book within authorized limits. Test whether agents can become a new traffic entry point for services.

Each phase should be measured with clear metrics: first response time, booking conversion, completion rate, repeat rate, dispute rate, provider retention, and real transaction volume. **If these metrics do not hold, decentralization itself is not a reason to keep investing.**

## 10. Risks and Boundaries That Must Be Faced

ArcTask has a large vision and equally clear execution challenges.

- **Cold start**: no providers means no users, and no users means no providers. Early on, the network needs curated supply, certification and protection, and perhaps an operator-run first Hub.
- **Fake credentials and fake orders**: DIDs and signatures do not guarantee service quality. Trusted issuers, spot checks, dispute mechanisms, and anti-Sybil design are needed.
- **Bypassing the Hub**: once providers and users connect, they may transact outside the Hub. Hubs must keep offering value — insurance, warranty, tools, support, and traffic — rather than charging a one-time referral fee.
- **Disputes and liability**: quality, property damage, and personal safety require clear rules, insurance, and legal responsibility. Decentralization does not mean immunity.
- **Compliance**: different regions have different requirements for housekeeping, repairs, moving, payments, consumer protection, and data privacy; token and staking mechanisms especially need legal review.
- **Agent authorization**: agent booking, payment, and refunds must have limits, scope, and confirmation. Interface access is not unlimited authority.
- **Governance**: who decides protocol upgrades, reputation rules, dispute resolution, and fee distribution? This needs a transparent governance structure; "the code is written" does not settle it automatically.

## Conclusion: Return Service Relationships to Two Verifiable Parties

What ArcTask wants to test is not whether decentralization can replace every platform, but a more specific question:

**If providers own their service nodes, users can discover and book across multiple Hubs, service records and reviews are portable, and AI agents can participate within authorized limits, can local services form a more transparent, fairer, and more sustainable network?**

It should not require users to understand DID, NFTs, or blockchains. For users, the experience should be simple: find a reliable person, see a clear price, book easily, and know who is responsible when something goes wrong.

For providers, the experience should be: own your customers and reputation, avoid being locked into a single platform, and keep more of the value you create.

**Your Services. Your Data. Your Control.**

If this direction works, the next innovation in local services may not be smarter traffic distribution. It may be returning the service relationship to two verifiable parties and making an open network trustworthy infrastructure.
