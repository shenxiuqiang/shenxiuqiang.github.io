---
title: 'Open Application Network: Making Applications Discoverable, Connected, and Composable'
description: 'App stores help users find apps, but they centralize discovery and traffic in the platform. Open Application Network uses DID, NFT Factory, AUP, AFS, and MCP to make applications independently operated nodes that multiple Hubs can discover and that users and AI agents can compose. This article explains what it is, how it works, and why it is a new layer of app distribution for the AI era.'
pubDate: '2026-12-20'
category: 'product'
series: 'open-application-network'
seriesOrder: 1
tags: ['Open Application Network', 'App Discovery', 'DID Mesh', 'AI Agent']
cover: '/images/covers/open-application-network-en.jpg'
---

Today, an application is discovered mainly through app stores or platform traffic.

App stores help users find applications, marketplaces help users find merchants, and social media helps users find creators. These systems solved the problem of "where is the supply?" and established recommendation, payment, and trust mechanisms. But they share a structural fact: **whoever owns the store owns the power of discovery.**

If AI is lowering the cost of producing software, there will be more applications in the future, not fewer. What becomes scarce may not be the ability to build an application, but:

- How can an independent application be discovered?
- How can we confirm that the service it offers is real and trustworthy?
- How can an application be aggregated by multiple entry points instead of being locked into one platform?
- How can AI agents understand and call capabilities across applications?
- How can multiple applications be composed around a single user goal?

**Open Application Network** is an attempt to answer these questions.

It is not an application, not a new app store, and not a chain. It is an open layer for application registration, discovery, and connection: **one Hub can discover multiple applications; one application can have multiple independent nodes; no application has to be controlled by a single Hub.**

> **Note**: Open Application Network is a directional network concept; its protocol mix, registration, and discovery mechanisms are still being explored. This article discusses the target model and the questions that need validation, not a standard that is already running.

## 1. The App Store Model and Its Limits

The value of app stores should not be underestimated. They solved some of the hardest problems of the early mobile internet: distribution, payments, security review, and user discovery. For developers, they are an effective channel; for users, they lower the cost of finding and installing applications.

But as the way applications are produced changes, the limits of this model surface:

- **Discovery power is highly concentrated**: which applications users see and where they rank are usually determined by store recommendation and commercial rules.
- **Identity is tied to the store account**: an application's operator, history, and user relationships often remain with the platform.
- **Data and customer relationships are hard to move**: even if the application itself moves, users, orders, and reviews often stay behind.
- **Agents struggle to work across stores**: an agent can call APIs opened by one platform but cannot naturally discover an unknown service in another store.
- **Composition across applications is expensive**: each platform has its own identity, payments, and interfaces, so cross-app tasks require repeated integration.

This does not mean app stores will disappear. It means they are one way to organize app distribution. In an era where AI can generate applications quickly and different parties can operate them independently, another, more open layer is needed for discovery, connection, and composition.

## 2. What Is the Open Application Network?

A simple structure explains it:

> **Independent Application Nodes ← Factories → Multiple Application Discovery Hubs → Users & AI Agents**

There are four roles in the network:

| Role | Responsibility | Example |
| --- | --- | --- |
| Application Node | Runs an application independently with its own DID, data, business logic, and customer relationships | A merchant's ArcShop node, a photographer's GLOFTER Studio, a provider's ArcTask node |
| Factory | Defines application types, node templates, registration rules, and versions; issues node participation credentials | ArcShop Factory can register multiple independent shop nodes |
| Application Discovery Hub | Aggregates nodes and provides service indexing, search, comparison, recommendation, and traffic distribution | A general commerce Hub, an AI service Hub, a local city Hub, a photography Hub |
| User & AI Agent | Queries, compares, verifies, connects to, and calls services | A resident, a company, a shopping or procurement agent |

The key distinction is **Factory vs. Node**: the Factory defines "what this class of application looks like and how it is registered," while the Node is the instance actually operated by a specific merchant or organization. One Factory can serve many nodes; each node keeps its own identity and data.

Equally important is **Hub vs. Application**: a Hub is not the owner of the application; it is the discovery layer. An application can be listed in several Hubs, and Hubs can compete for their own users and rules. Being listed by a Hub must not deprive an application of its identity, customers, or transaction entry point.

## 3. What Protocols Are Needed?

Open Application Network does not appear out of thin air. It needs a set of shared protocols so nodes can be understood, connected, and called:

| Problem | Mechanism | Role |
| --- | --- | --- |
| Who is this node? | DID, DID Document | Provide a stable identity and service endpoints so an application can change addresses while keeping its identity |
| What does this application offer? | AUP, service description conventions | Describe services, interfaces, data, and interactions structurally so different devices and agents can understand them |
| Where are the service resources? | AFS | Access files, data, services, and executable capabilities through uniform paths |
| How do nodes connect securely? | DID Mesh, DID-TLS, AFS Mesh | Mutual authentication and connection without public CAs or public IPs |
| How is it registered and discovered? | NFT Factory, Application Discovery Hub | Record node participation and support cross-directory indexing and discovery |
| How is capability exposed to AI agents? | MCP, Agent Access | Let agents discover, authenticate, get authorized, and call services |
| Where does the application run? | ARC, Blocklet | Provide a runtime and deployment environment for independent applications |
| How do participants earn returns? | ABT, service fees, revenue sharing, optional staking | Coordinate economics for nodes, Hubs, and developers |

These mechanisms can be used separately or together. DID handles identity, AUP handles semantic entry, AFS handles resources, DID Mesh handles connectivity, NFT Factory handles registration and participation, and MCP handles agent calls.

**They are not the same protocol; they are layered components.** Only when combined can an application be used by both humans and agents.

## 4. From Node Registration to Agent Calls: The Full Path

Take ArcShop as an example. How does an independent shop node enter the Open Application Network?

1. **Create a node**: a merchant deploys its shop node using ArcShop Factory, generates a node DID, and registers.
2. **Publish a service description**: the node describes its catalog, prices, inventory, ordering capability, and MCP endpoints through a DID Document, AUP, or another standard.
3. **Hub discovers the node**: a commerce Hub or AI Hub discovers the node through a registry, directory, or authorized channel and indexes it.
4. **User or agent queries**: a user searches for "a particular camera," or an agent asks for "merchants that fit my budget and after-sales requirements."
5. **Return candidates**: the Hub returns multiple nodes with identity, price, reviews, inventory, and service information.
6. **Verify and connect**: the user or agent resolves the node DID, verifies credentials, and connects through DID-TLS.
7. **Call and transact**: the user buys from the node, or an agent calls the ordering interface within authorized limits.
8. **Reviews and reputation accumulate**: transaction records and reviews are linked to the node identity and can travel across Hubs.

A technical distinction is essential:

- **Identity Resolution**: knowing who a DID is;
- **Service Discovery**: knowing what services that DID offers;
- **Network Discovery**: knowing which related nodes exist in the network.

DID Documents can describe the first two, but discovering unknown nodes among many still requires registries, indexes, directories, search, and recommendation. **A Hub is the vehicle for network discovery.** If there is a DID but no discovery mechanism, an agent still does not know which DID to resolve.

## 5. Why Multiple Hubs?

Open Application Network does not intend to create one official Hub.

Different Hubs can serve different markets:

- **Commerce Hubs**: aggregate shops, hotels, service providers, and rental nodes.
- **AI Hubs**: provide machine-readable entry points to applications and services for agents.
- **Regional Hubs**: aggregate local nodes in a city.
- **Vertical Hubs**: aggregate photography, education, healthcare, renovation, and other specialized services.

Hubs can compete on:

- who discovers faster;
- who offers better comparison and recommendation;
- who builds more reliable certification and after-sales;
- who brings more effective transactions to nodes.

But a Hub need not control the node. Nodes can appear in multiple Hubs, and users can choose the Hub they trust. This creates a different structure from "one platform owns all merchants": **the discovery layer can compete while the supply layer stays independent.**

Network effects emerge when there are more applications, Hubs, and users: more applications make Hubs more useful; more Hubs make it easier for applications to get traffic; more nodes give agents more services to call.

## 6. Why Does This Matter Especially for AI Agents?

Traditional app stores are designed for human browsing and clicking. AI agents need services that are machine-readable, verifiable, and callable.

To complete a task such as "help me arrange an event," an agent needs to:

- find potentially relevant applications and service nodes;
- understand what each service offers, its price, and its constraints;
- compare multiple nodes and verify identity and qualifications;
- call booking, ordering, or payment interfaces within authorized limits;
- combine results from different applications.

If every application sits behind its own entry point, agents depend on manual integration. Open Application Network offers a path:

**Hubs continuously discover and index; DID resolves identity; AUP and MCP describe and expose capabilities; DID Mesh establishes secure connections; nodes retain their business data and customer relationships.**

This is consistent with our earlier discussion of the [Agent-Native Internet](/en/blog/agent-native-internet/): the point of Agent-Native is not adding a chat box to an app, but letting services be discovered and called independently of their interface. Open Application Network is the concrete form of this trend at the "application discovery and distribution" layer.

## 7. Openness and Trust Are Not in Conflict

An open network invites a misunderstanding: as long as anyone can register and anyone can become a Hub, the network will automatically improve.

Reality is different. Openness brings more supply, but also spam registrations, fake nodes, review manipulation, ranking manipulation, phishing services, low-quality Hubs, and disorderly competition.

So Open Application Network needs more than "openness":

- **Identity and registration rules**: node registration requires a DID, a Factory, and verifiable operator information;
- **Quality and reputation mechanisms**: real transactions, two-sided reviews, verifiable credentials, dispute records;
- **Hub transparency**: paid promotion must be labeled, and ranking rules must be explainable;
- **Review and revocation**: violating nodes can be revoked and credentials invalidated;
- **Governance**: who decides protocol upgrades, registration rules, dispute handling, and public-good funding?

It must be emphasized: **being listed in a Hub is not an endorsement.** Users and agents should still verify identity, check credentials, review history, and decide according to their own trust policies.

This is not about adding a new centralized approver to the open network. It is about making trust verifiable, comparable, and accountable.

## 8. How to Start?

We should not try to build a "global open application network" on day one. A more realistic starting point:

### Phase 1: One category, two Hubs

Choose a category with existing real transactions, such as local services or commerce; get a group of nodes to complete DID registration and service descriptions; build two differently positioned Hubs, and validate whether a node can be discovered by multiple Hubs and bring transactions.

### Phase 2: Cross-category discovery

Let the same identity, node registration, and discovery mechanisms serve several application types, and test whether users and agents can search and compare across categories.

### Phase 3: Open Factories and third-party Hubs

Let external developers create their own application factories, nodes, and Hubs, and connect to the public discovery layer.

### Phase 4: An agent-native application network

Let an agent start from a Hub, cross multiple nodes, and complete search, verification, authorization, and calls to form true cross-application tasks.

What proves the network works is not the number of registered nodes, but: **How many nodes keep operating? How many transactions are discovered through Hubs? Are nodes willing to stay? Can agents find and call services without manual pre-integration?**

## 9. Questions Still to Answer

Open Application Network is still a set of propositions that need ongoing validation. At least these questions have no ready answers:

- **How do Hubs make money?** Promotion, transaction revenue sharing, membership, certification, data services, or something else? Is the charging transparent?
- **Who maintains registration and indexing?** What information belongs in the on-chain registry, and how do search indexes update?
- **Can reviews travel across Hubs?** How is the same reputation interpreted and trusted by different Hubs?
- **When a node migrates, how are users and history preserved?** DID preserves identity, but do reviews, orders, and authorization relationships need new mechanisms?
- **How do we avoid new centralized Hubs?** If traffic concentrates in a few Hubs, is openness only a formality?
- **Do users need to understand all this?** No. Users should only feel that trusted services are easier to find, not be asked to learn DID, NFTs, and MCP.

These questions themselves are the core research agenda of Open Application Network.

## Conclusion: Make Applications Nodes in a Network

Over the past decade, competition in the mobile internet has been about "who owns the entry point." App stores are entry points, super apps are entry points, and platform recommendations are entry points.

If AI makes applications easier to build, the next bottleneck will not be "can we build an application" but "can it be found, verified, connected, and composed?"

The vision of Open Application Network is to make applications no longer isolated storefronts but nodes in a network:

- each with its own DID;
- each with its own data and customers;
- discoverable by multiple Hubs;
- usable by users and agents;
- composable with other applications around the same goal.

This requires more than a registry. It requires shared protocols, discovery mechanisms, trust rules, and governance structures.

**Applications are entry points, the network is the connection, and openness is the method.**

---

This series also includes: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [ArcTask: A Decentralized Local Services Network](/en/blog/arctask/), [ArcRent: A Decentralized Rental Network](/en/blog/arcrent/), [ArcPass: A Decentralized Ticketing and Events Network](/en/blog/arcpass/), [ArcAgent Market: A Marketplace for AI Agent Services](/en/blog/arcagent-market/), [ArcTrade: A Decentralized Procurement and Supply Chain Network for SMEs](/en/blog/arctrade/), [ArcCare: A Decentralized Health and Home Care Network](/en/blog/arccare/), [ArcLicense: A Network for Licensing Digital Content and AI Data](/en/blog/arclicense/), and [ArcWork: A Decentralized Network for Freelancers and Professionals](/en/blog/arcwork/).
