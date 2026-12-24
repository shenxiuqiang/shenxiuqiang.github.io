---
title: 'The ArcBlock Ecosystem: From Applications to an Open Business Internet'
description: 'This is the ArcBlock application ecosystem as I am still imagining it: ArcShop, ArcTask, ArcRent, ArcPass, ArcAgent Market, ArcTrade, ArcCare, ArcLicense, and ArcWork, together with ArcStay, ArcCircle, GLOFTER, ArcBlog, and OpenAds, are all still product ideas of mine. This article explains why they might share identity, connectivity, discovery, and economic mechanisms.'
pubDate: '2026-12-20'
updatedDate: '2026-12-21'
category: 'product'
series: 'open-application-network'
seriesOrder: 2
tags: ['ArcBlock', 'Open Ecosystem', 'DID Mesh', 'AI Agent']
cover: '/images/covers/arcblock-ecosystem-en.jpg'
---

If you only look at product names, this list of ideas looks crowded: [ArcShop](/en/blog/arcshop/), [ArcTask](/en/blog/arctask/), [ArcRent](/en/blog/arcrent/), [ArcPass](/en/blog/arcpass/), [ArcAgent Market](/en/blog/arcagent-market/), [ArcTrade](/en/blog/arctrade/), [ArcCare](/en/blog/arccare/), [ArcLicense](/en/blog/arclicense/), [ArcWork](/en/blog/arcwork/), plus [ArcStay](/en/blog/openstay-digital-storefront/), [ArcCircle](/en/blog/arccircle/), [GLOFTER](/en/blog/glofter-beta-testing-guide/), ArcBlog, and OpenAds, which are also still ideas.

It is easy to ask: does this mean I am thinking about several unrelated DApps at once?

On the surface, yes. But I do not want them to become a set of disconnected products. They look like different businesses, but they can share the same structure: **suppliers own their own nodes, customers discover services through Hubs, identity and reputation and transaction relationships can travel across platforms, and AI agents can participate with authorization.**

What is worth building is not those dozen ideas themselves, but the network that connects them.

> **Important note**: Every product mentioned in this article is currently only a product idea of mine. It is still at the idea stage, has not been released, and has no final form. All descriptions of features, business models, and technical architecture are target assumptions, not existing products or settled plans.

## 1. These Ideas Are Repeating the Same Job

From ArcShop to ArcTask, from ArcRent to ArcWork, these ideas address different businesses, but if they work, they will all face the same set of questions:

- suppliers need an operating entry point of their own instead of a merchant record in a platform database;
- customers need to discover, compare, judge credibility, and complete transactions;
- Hubs need to aggregate supply, handle traffic, and provide value-added services;
- identity, credentials, reviews, and service records need to exist independently of any single platform;
- AI agents need a machine-readable way to discover and call these services.

Only the object differs: in this vision, ArcShop sells goods, ArcTask provides home services, ArcRent rents equipment, ArcPass issues event credentials, ArcTrade handles procurement, ArcCare provides care, ArcLicense licenses content, and ArcWork matches professionals.

If every application builds its own user system, node discovery, payments, reputation, and agent interfaces, the cost is enormous, and we end up with many disconnected islands.

**The value of an ecosystem is not multiple applications under one brand. It is letting them share one identity, connectivity, discovery, and economic foundation.**

## 2. A Matrix of Ideas

These directions differ in suppliers, customers, and revenue sources, but they all fit on one network map:

| Application | Core suppliers | Core customers | Main revenue or distribution mechanism |
| --- | --- | --- | --- |
| [ArcShop](/en/blog/arcshop/) | Merchants | Buyers | Transactions, service fees |
| [ArcStay](/en/blog/openstay-digital-storefront/) | Hotels and homestays | Travelers | Bookings, service fees |
| [ArcCircle](/en/blog/arccircle/) | Community operators | Members | Subscriptions, paid content |
| [ArcTask](/en/blog/arctask/) | Service providers | Residents and businesses | Orders, promotion |
| [ArcRent](/en/blog/arcrent/) | Rental businesses | Renters | Rentals, insurance and other services |
| [ArcPass](/en/blog/arcpass/) | Event organizers | Attendees | Tickets, event services |
| [ArcAgent Market](/en/blog/arcagent-market/) | Agent developers | Users and other agents | APIs, task calls |
| [ArcTrade](/en/blog/arctrade/) | Suppliers | Purchasing companies | Transactions, value-added services |
| [ArcCare](/en/blog/arccare/) | Medical institutions, care agencies, caregivers | Families and individuals | Care services, institutional service fees |
| [ArcLicense](/en/blog/arclicense/) | Creators and data holders | Companies and AI developers | Licensing, usage fees |
| [ArcWork](/en/blog/arcwork/) | Professionals | Companies and individuals | Project transactions, service fees |

Other projects, also still ideas, are envisioned as parts of this network:

- **[GLOFTER](/en/blog/glofter-beta-testing-guide/)** is envisioned as an independent studio network for photographers and can work directly with ArcRent for equipment rental, ArcLicense for image licensing, and ArcWork for photography talent matching.
- **ArcBlog** is envisioned as a content publishing node that can provide open content and knowledge entry points for projects, creators, and Hubs in the ecosystem.
- **OpenAds** is envisioned as an open advertising protocol that can provide promotion channels for application nodes and Hubs without depending on a single advertising platform.

In this vision, they are not extras outside the matrix; they are services at different layers of the same ecosystem.

## 3. What Does the Ecosystem Share?

If these applications are to live on one network, they need to share at least the following infrastructure:

| Capability | Shared infrastructure | Problem it solves |
| --- | --- | --- |
| Identity | DID, DID Document, VC | The same user, merchant, worker, or agent can use one identity across applications |
| Connectivity | DID Mesh, DID-TLS, AFS Mesh | Nodes can authenticate and connect directly without a centralized gateway |
| Resource access | AFS | Files, data, services, and capabilities have a uniform addressable access model |
| Human and agent interface | AUP, Web Device, service description conventions | The same service can offer a human interface and structured capability for agents |
| Registration and discovery | NFT Factory, Application Discovery Hub | Applications and nodes can be registered, discovered, indexed, and compared |
| Runtime | ARC, Blocklet | Independent applications can be packaged, run, deployed, and maintained |
| Economy and governance | ABT, revenue sharing, optional staking | Sustainable participation and distribution for nodes, Hubs, developers, and agents |
| Agent access | Agent Access, MCP | External agents can discover, authenticate, get authorized, and call services |

Not every application needs all of these. ArcCare does not need to put medical records on-chain, ArcTrade does not need to write every RFQ to a blockchain, and ArcPass does not have to put personal ticket information on-chain.

**What is shared is the interface for identity, connection, discovery, and trust. High-frequency business data remains managed by each node.**

This resembles the layered logic of the traditional internet: applications differ, but TCP/IP, DNS, and TLS are shared. The difference is that ArcBlock wants to make the higher layers — **identity, service discovery, authorization, resource access, and economic relationships** — open infrastructure as well.

## 4. What Does Combining Multiple Applications Add?

Individually, an application's value is "finding a service more conveniently." Only together do they produce real network effects.

### 1. Identity and reputation work across applications

Imagine a plumber who builds a real service record on ArcTask: he can take on repair consulting projects on ArcWork, sell tools on ArcShop, or serve small-business maintenance procurement on ArcTrade.

If every switch to another application means starting over with registration and reviews, the value of independent nodes shrinks dramatically. **Portable identity and reputation are among the most important reusable assets in the ecosystem.**

### 2. Services can be composed

Many real needs cannot be fulfilled by a single application.

For example, an event organizer may use ArcPass to issue and verify tickets, GLOFTER to find a photographer, ArcRent to rent camera gear, ArcTask to arrange on-site services, ArcLicense to obtain music or content licenses, ArcShop to buy supplies, and ArcWork to hire temporary staff.

If each service lives in a separate closed platform, the organizer has to register, pay, and build trust relationships over and over. The goal of an open ecosystem is to let these service nodes be composed by the same user or agent when needed.

### 3. Hubs can aggregate across categories

A platform that aggregates only hotels or only photographers has limited value. A Hub for a particular region may need hotels, dining, events, photography, equipment rental, and local services at the same time.

A Hub does not need to own these applications; it only needs to discover and compare them. That makes "one Hub, many applications" possible, and "one application, many Hubs" a rational choice.

### 4. Agents can plan across applications

A user tells an agent: "I'm holding a small product launch in Sanya next month. Please arrange the venue, photographer, equipment, materials, and attendee registration."

No single application can answer that. The agent needs to discover services across ArcStay, GLOFTER, ArcRent, ArcShop, ArcPass, ArcTask, and other nodes, compare terms, confirm availability, obtain authorization, and complete transactions.

**Agents are the amplifier of the ecosystem: the more applications there are and the more standardized their service descriptions, the more complex the tasks agents can complete.**

## 5. From a Product Matrix to an Open Application Network

Having multiple applications does not by itself create an ecosystem.

A real ecosystem must answer "who discovers whom": How do users find services across applications? How does an agent discover a service node it has never seen? How do third-party Hubs join? How does a new application get seen?

That is exactly the problem **Open Application Network** solves: **one Hub can discover multiple applications; one application can have multiple independent nodes; the power of discovery is not monopolized by a single platform.**

In this network:

- **Application Node**: an application instance operated independently by a merchant, institution, or creator;
- **Factory**: an "application factory" that defines application types, node templates, and registration rules;
- **Application Discovery Hub**: the discovery layer that aggregates nodes and provides search, comparison, recommendation, and traffic distribution;
- **Shared protocols**: DID, AUP, AFS, NFT Factory, MCP, and others, allowing different nodes and Hubs to understand one another.

What ArcBlock wants to build is not "another app store," but an open application network where different applications, Hubs, and agents can discover and connect with one another.

This direction is explored in another article: [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).

## 6. Economics: Reward Participation Without Turning the Ecosystem Into a Speculation Market

An open business ecosystem must answer: who pays, who benefits, and how does it last?

At the technical level, NFT Factory and ABT are components that could be used to explore the ecosystem economy. They can support:

- registration and participation credentials for application nodes;
- public identity, version, and ownership records for nodes and applications;
- optional staking and quality commitments;
- service fees, promotion fees, order commissions, and Hub revenue sharing;
- incentives for developers, nodes, Hubs, and agents;
- cross-application fee sharing and settlement.

But one principle must hold: **economic mechanisms serve real transactions; they do not replace them.**

If people come to ArcTask because a pipe repair, housekeeping job, or equipment rental actually happens, not because a token might rise; if companies use ArcTrade because they truly find better suppliers, not because they can stake a token, then the ecosystem has long-term value.

The economic model should therefore avoid three traps:

1. **Treating NFTs as fundraising tools** rather than participation and identity credentials;
2. **Using token subsidies to hide weak demand** rather than validating real markets;
3. **Treating "no platform commission" as the answer** while ignoring the real costs of service, trust, support, and infrastructure.

Open does not mean free, and it certainly does not mean there is no business model. Reasonable service fees, subscriptions, certification, insurance, and value-added services are also the foundation of a sustainable ecosystem.

## 7. Governance: Shared Protocols Need Shared Rules

When multiple applications share identity and discovery, someone must answer:

- How are service description specifications created and upgraded?
- What are the rules for registering, reviewing, and revoking applications and nodes?
- Who resolves reviews, disputes, and reputation?
- Is a Hub's traffic distribution transparent?
- How are privacy and compliance responsibilities divided among applications?
- Who decides economic parameters and protocol upgrades?

These are governance questions, not just technical ones. An open ecosystem cannot rely only on "the code is written"; it also needs public rules, transparent processes, dispute resolution, and an accountable organizational structure.

ArcBlock can be the early builder and maintainer of this infrastructure, but over time standards, registration rules, and governance must open up to ecosystem participants. **Applications can compete, but infrastructure must not become a new single point of control.**

This aligns with our argument in [Code Is No Longer the Moat — Ecosystems Are](/en/blog/code-is-not-the-moat/): as the cost of producing software falls, what becomes scarce is ecosystem collaboration and governance, not code.

## 8. Validate Three Directions First, Not All Ideas at Once

The most common mistake an ecosystem can make is to publish a grand product list, spread resources thin, and make each product shallow.

Priorities are therefore necessary.

Not every one of these ideas should be pursued immediately. If I can only choose a few directions to validate first, I would focus on these three:

1. **ArcTask**: use real local service demand to validate independent service nodes, Hub traffic, and order revenue sharing;
2. **ArcPass**: use NFT tickets to validate credentials, transfer rules, and the relationship between organizers and users;
3. **ArcAgent Market**: looking ahead, validate whether agent-to-agent service discovery and transactions are viable.

Other directions — ArcRent, ArcTrade, ArcCare, ArcLicense, ArcWork — are also still ideas and can be tested on a small scale later, but they should not all receive equal resources from day one.

This choice does not deny their value. It acknowledges that **an ecosystem first needs a few genuinely working scenarios before network effects can emerge.**

## 9. Stages of Ecosystem Building

### Stage 1: Extract shared capabilities from real products

First make one or two applications work through real transactions, and use that process to develop reusable capabilities for DID, node registration, Hub discovery, service description, reviews, and settlement. Do not design a huge, generic platform upfront.

### Stage 2: Connect applications

The same user can participate in multiple applications with one DID; the same supplier can be discovered through multiple Hubs; the same reputation can be reused in multiple contexts.

### Stage 3: Open nodes and Hubs

Allow third parties to build their own application nodes, Hubs, and services. Through Factories and open protocols, new applications can join without rebuilding all the infrastructure.

### Stage 4: An agent-native open business network

When service descriptions, calling interfaces, authorization, and payment rules are standardized enough, AI agents can plan, discover, compare, and compose services across applications, creating true Agent-Native Commerce.

## 10. Traps to Avoid

- **Turning an ecosystem into a product list**: the number of applications is not ecosystem value; connections and usage are.
- **Building separate identity and wallet systems for each application**: users will not register a dozen times.
- **Letting Hubs become new centralized platforms**: if a Hub controls identity, data, and customer relationships, it is just an old platform with a new name.
- **Over-financialization**: NFTs and tokens cannot replace demand, service quality, and trust.
- **Forcing users to understand blockchain**: users want problems solved; DID, NFTs, and ABT should stay behind the experience.
- **Unrestrained expansion**: if not even one application genuinely works, more applications will not create network effects.

## Conclusion: Applications Are Entry Points; the Ecosystem Is the Long-Term Asset

ArcBlock's opportunity is not another super app. It is infrastructure for how independent applications are discovered, connected, coordinated, and transacted with.

- Applications are entry points;
- Nodes are supply;
- Hubs are the discovery layer;
- DID and DID Mesh are identity and connectivity;
- NFT Factory is open participation;
- ABT is the economic layer;
- AI agents are new users and new collaborators.

If these ideas can share one identity, reputation, discovery, and distribution system, ArcBlock will be more than a DApp development framework. It can become **infrastructure for an open business internet**.

That echoes the simpler conclusion:

**Code is no longer the moat; ecosystems are.**

---

Related articles: [ArcShop](/en/blog/arcshop/), [ArcTask](/en/blog/arctask/), [ArcRent](/en/blog/arcrent/), [ArcPass](/en/blog/arcpass/), [ArcAgent Market](/en/blog/arcagent-market/), [ArcTrade](/en/blog/arctrade/), [ArcCare](/en/blog/arccare/), [ArcLicense](/en/blog/arclicense/), [ArcWork](/en/blog/arcwork/), [ArcStay (OpenStay)](/en/blog/openstay-digital-storefront/), [ArcCircle](/en/blog/arccircle/), [GLOFTER](/en/blog/glofter-beta-testing-guide/), and [Open Application Network](/en/blog/open-application-network/).
