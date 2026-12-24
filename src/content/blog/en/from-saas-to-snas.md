---
title: 'From SaaS to SNaS: When Software Becomes a Service Network'
description: 'AI is making it cheaper to build SaaS. When building is no longer scarce, why should users choose yours? Drawing on a ChatGPT conversation, this article lays out a framework: which SaaS categories are worth decentralizing, six domains to redesign, a three-layer structure, priorities, and business models — and a larger shift from SaaS to SNaS (Software Network as a Service).'
pubDate: '2026-12-24'
tags: ['SaaS', 'SNaS', 'Decentralization', 'AI Agent', 'ArcBlock']
cover: '/images/covers/from-saas-to-snas-en.jpg'
---

> Note: This article is adapted from a conversation I had with ChatGPT. It is an essay about product direction, not an official ArcBlock roadmap; the Arc applications mentioned here are still concepts, not shipped features.

If anyone can build a SaaS product quickly with AI, why would users choose yours?

In the past, a SaaS company's moat was concrete: a complete feature set, reliable data storage, an established user entry point, and a development team that took years to assemble. AI is thinning those barriers. Code is cheaper, features can be copied quickly, and independent developers and small teams can now ship what used to require a full team.

That does not mean SaaS disappears. Software will still be used. The question becomes:

**When building software is no longer scarce, where does a SaaS product's irreplaceability come from?**

This article explores one possible answer: not just a better software platform, but a service network made of many independently operated businesses. I call this direction **SNaS (Software Network as a Service)**.

## 1. From SaaS to SNaS

The typical structure of SaaS is "user → platform → merchant": the platform owns the software, the data, and the user entry point, and charges merchants subscriptions, commissions, or advertising.

A decentralized application can offer another structure: "user ↔ open network ↔ independent operator."

- Each operator runs an independently operated service node.
- Other operators can run compatible nodes.
- Users can discover, use, and migrate across nodes.
- Different nodes coordinate through open protocols.
- A DAO maintains shared components, protocols, governance, and revenue distribution.
- AI agents can discover services and call them directly.

That is SNaS: software is no longer a service provided by one platform, but a service network made of many independent operators.

It points in the same direction as the "node–Hub–agent" model in my essay [Open Application Network](/en/blog/open-application-network/). The difference is that this article starts from the business model of SaaS: the customers of a traditional SaaS product are merchants, organizations, or creators. After decentralization, they are still independent customers, but the whole network can share traffic, transactions, and collaboration opportunities.

## 2. Which SaaS Categories Are Worth Decentralizing?

Not every SaaS product needs to be decentralized. One can use five criteria:

| Criterion | What it looks like when decentralization fits |
| --- | --- |
| Many operators | The industry already has many independent service providers |
| Data autonomy | Merchants, organizations, or creators want to own their customers and business data |
| Network collaboration | Multiple providers need to refer, trade with, or share resources with each other |
| Trust requirements | Identity, credentials, reviews, and transaction records need verification |
| Open discovery | Users want to find services across platforms, not be confined to one |

Personal bookkeeping tools, single-user note apps, or an ERP inside one company may be technically decentrallizable, but they may not gain much. Their value comes from helping one person or one organization manage internal work, not from connecting many independent operators.

The real potential lies in industries that a centralized platform already aggregates many operators, customers, and transactions around. Decentralization is not "putting the current software on a blockchain." It is redesigning how services are organized, discovered, and trusted.

## 3. Six Domains Worth Redesigning

### 1. Business operations and transactions: the clearest priority

These SaaS products already have many independent operators, and their business models are the easiest to understand.

- **[ArcShop](/en/blog/arcshop/)**: Each merchant owns its own shop node, catalog, customer relationships, and order data. Hubs aggregate products; agents search across shops, compare prices, and place orders. This category corresponds to e-commerce and storefront SaaS such as Shopify and WooCommerce.
- **[ArcStay](/en/blog/openstay-digital-storefront/) (OpenStay)**: Hotels, B&Bs, and other accommodation operators independently manage listings, prices, inventory, and orders, publishing availability to multiple booking Hubs through open protocols. This corresponds to hotel PMS, property management, and OTA distribution.
- **[ArcRent](/en/blog/arcrent/)**: Rental operators own their equipment, quotes, deposits, and order nodes; users and agents search across shops, book, and verify credentials.
- **[ArcPass](/en/blog/arcpass/)**: Event organizers issue digital tickets, manage audiences, and verify admission and benefits themselves; multiple Hubs aggregate events.
- **[ArcTask](/en/blog/arctask/)**: Repair workers, photographers, coaches, and consultants publish their services and schedules, and users book across providers.

They share one pattern: the customer of the SaaS product is the operator, and the end user is that operator's customer. After decentralization, every operator remains an independent customer, while the network as a whole can share traffic and transactions.

### 2. Content creation and digital assets

For creators, the biggest problem is usually not a lack of tools. It is that audiences, work, and income are controlled by the platform. This category includes:

- **ArcBlog**: independent content nodes, subscriptions, and paid reading, corresponding to WordPress, Ghost, and other blogging and CMS products;
- **[GLOFTER](/en/blog/glofter-beta-testing-guide/)**: independent photographer studios, portfolios, and bookings, corresponding to SmugMug, Pixieset, and similar services;
- **[ArcCircle](/en/blog/arccircle/)**: independent communities, memberships, and cross-community discovery, corresponding to Circle and Mighty Networks;
- **OpenAds**: multiple independent ad sources and display nodes connected together, corresponding to ad managers such as Google Ad Manager;
- **[ArcLicense](/en/blog/arclicense/)**: licensing scope, usage records, and revenue rules made verifiable, corresponding to digital rights and licensing SaaS.

I am especially optimistic about photography, creators, and communities. These are not merely publishing tools: they involve copyright, customer relationships, membership revenue, and long-term reputation. Decentralization lets those relationships stop depending entirely on a single content platform.

### 3. Enterprise collaboration and DAO tooling

The value here does not necessarily come from a public market. It can come from collaboration among multiple organizations:

- **[ArcWork](/en/blog/arcwork/)**: task and project collaboration across organizations, not just managing employees inside one company;
- **[ArcBounty](/en/blog/arcbounty/)**: publishing, validating, and rewarding open-source work;
- **[ArcTreasury](/en/blog/arctreasury/)**: treasury, budgeting, and approvals for independent organizations;
- **[ArcSplit](/en/blog/arcsplit/)**: revenue distribution under public rules;
- **[ArcProposal](/en/blog/arcproposal/)**: proposals, authorization, and governance;
- **[ArcCommons](/en/blog/arccommons/)**: shared open-source components and a maintainer network;
- **[ArcTeam](/en/blog/arcteam/)**: skill-based, cross-organization collaboration.

Suppose an open-source project is maintained by three independent teams: engineering owns the code, design owns the UI, and operations owns promotion. ArcWork manages tasks, ArcBounty posts bounties, [ArcContribution](/en/blog/arccontribution/) records contributions, and ArcSplit distributes revenue by agreement. This structure has more decentralized value than simply cloning Jira.

### 4. Local services and professional services

This is an often-overlooked category that fits open networks well: home services, healthcare and care work, auto repair, education and training, fitness studios, real estate agents, wedding photography, and so on. The shared problem is that providers are fragmented, consumers need a trusted discovery entry point, and centralized platforms control traffic, reviews, and customer relationships.

[ArcCare](/en/blog/arccare/) is exploring trusted collaboration among care institutions, care workers, and users. But health information, privacy, credential checks, and service liability are more sensitive than in an ordinary booking platform, so it needs more careful design. Other local services have similar room: each provider runs its own node, and Hubs become aggregate entry points across providers.

### 5. Identity, data, and trust

This is not ordinary business SaaS. It is infrastructure for the whole decentralized application ecosystem: identity management (IAM), electronic signatures, credentials, customer relationship management (CRM), data spaces, reviews, and credit.

**DIDs and verifiable credentials are not meant to replace every existing login or permission system.** They let identity, credentials, and authorization be reused across organizations. For example, a credential issued by a care institution could be verified on several booking platforms; a photographer's history and client reviews can travel across Hubs. See [ArcIdentity](/en/blog/arcidentity/), [ArcReputation](/en/blog/arcreputation/), and [Identity and Data Spaces](https://www.arcblock.io/en/docs/identity-data-spaces/).

### 6. AI agent services

This is the category I consider most worth positioning for early. Future SaaS products will not only face human users; they can also serve AI agents directly: Agent Discovery, Agent Tool Registry, Agent Workflow Network, Agent Service Network, Agent Data Service, Agent Commerce, Agent Task Marketplace, and more.

Imagine telling an AI agent:

> "Find me a photography equipment shop in Beijing that rents a Nikon Z9, available for pickup tomorrow, at a reasonable price."

The agent can discover several ArcRent nodes, verify the merchant's identity, check availability, price, and rental terms, compare them, and complete the booking. The discovery layer of the future is not only a web directory for humans. It also needs service directories, capability descriptions, authorization, and invocation protocols for agents.

## 4. It Is Not Just Moving SaaS onto Your Own Server

Simply deploying the same SaaS on different servers, with every merchant running its own copy, is not enough. Decentralized SaaS needs three layers:

| Layer | Components | Role |
| --- | --- | --- |
| Independent business node | Each merchant's or creator's own systems, data, and DID | Return software and data ownership to the operator |
| Open network | DID identity, node discovery, service directories, open protocols, cross-node communication, transactions and settlement; DID Mesh, AFS, AUP, MCP, NFT Factory, and more | Let independent nodes find, verify, collaborate with, and transact with one another |
| User entry point | Multiple Hubs and AI agents | Search, recommendation, aggregation, reviews, transactions; agents can call node services directly |

The key design point: **a Hub must not become the only central platform.** There can be many Hubs serving different regions, industries, and audiences. A merchant can join several Hubs and can also run its own entry point.

Similar cross-operator interconnection is emerging in other networks: Bluesky's AT Protocol is exploring shared open networks across apps, and FIWARE Data Spaces provides components for organizational identity, data connectors, service directories, and market transactions. They are not the same as the ARC architecture, but they show that the need is real.

## 5. What to Build First

From the perspective of commercialization and ecosystem building, I would prioritize this way:

**Tier one: easy to form a commercial network**

[ArcShop](/en/blog/arcshop/), [ArcStay](/en/blog/openstay-digital-storefront/), [ArcRent](/en/blog/arcrent/), [ArcTask](/en/blog/arctask/), [ArcPass](/en/blog/arcpass/).

These have clear service providers, consumers, and transaction revenue.

**Tier two: better suited to a long-term ecosystem**

[GLOFTER](/en/blog/glofter-beta-testing-guide/), ArcBlog, [ArcCircle](/en/blog/arccircle/), OpenAds, [ArcWork](/en/blog/arcwork/).

These depend on user relationships, content, contributors, and long-term operation.

**Tier three: ecosystem infrastructure**

[ArcDAO](/en/blog/arcdao/), [ArcSplit](/en/blog/arcsplit/), [ArcCommons](/en/blog/arccommons/), [ArcIdentity](/en/blog/arcidentity/), [ArcAgent Market](/en/blog/arcagent-market/).

These serve ordinary users and can also serve other decentralized applications.

This is only a discussion order, not investment advice or a prediction of success probabilities.

## 6. How It Makes Money: Six Revenue Streams, One Bottom Line

The business model decides whether these projects can last. Traditional SaaS revenue comes from "user → platform → merchant," with the platform controlling software, data, and the entry point. A decentralized SaaS service can earn revenue in six ways:

1. **Node software revenue**: premium features, professional modules, enterprise versions, hosting services;
2. **Transaction service fees**: order matching, payments, settlement, transaction protection;
3. **Discovery and promotion fees**: merchants voluntarily paying for recommendations, advertising, or traffic;
4. **Cross-node service fees**: APIs, data, and business services called between nodes;
5. **DAO maintenance revenue**: grants or maintenance contracts for shared components, protocols, and infrastructure;
6. **Agent service revenue**: per task, call, or transaction when an agent uses a node's service.

One bottom line: **real revenue should come from services that users actually buy, not from issuing NFTs or tokens.** ABT and NFTs can be part of identity, registration, staking, governance, or incentives. Node registration NFTs and ABT staking should not be mandatory for every node to join the network. They can be optional mechanisms for nodes that want public visibility or a listing in a public directory.

Decentralized SaaS should not rebuild another SaaS platform. The difference looks like this:

| Traditional SaaS thinking | Decentralized SaaS thinking |
| --- | --- |
| One platform serves all customers | Many independent operators |
| The platform controls customer data | Each operator controls its own data |
| One platform provides traffic | Multiple Hubs compete to provide traffic |
| The platform owns the ecosystem | Open protocols and DAOs maintain it |
| Users are locked into the platform | Users can migrate across nodes |
| APIs are only for the platform | Services can be called by other apps and agents |
| The platform decides revenue shares | Participants distribute revenue under public rules |

One more time: **not every SaaS product needs to be decentralized.** Prioritize industries that are already made up of many independent operators. They are most likely to create new commercial value through an open network.

## 7. A Day in the Life of a Photographer

Scale the idea up one level and a larger picture appears.

A photographer does not have to live only inside GLOFTER. Use GLOFTER to show work, ArcPass to host photography events, ArcRent to rent equipment, ArcShop to sell products, ArcBlog to publish tutorials, ArcCircle to run a membership community, ArcWork to collaborate with other photographers, and OpenAds to promote services.

These are not modules of one giant platform. They are independently operated service nodes connected by open protocols. The photographer could even have an AI agent help run them.

That is the direction worth exploring for the ArcBlock ecosystem: **not one super-SaaS that replaces Shopify, Booking, and Eventbrite, but hundreds or thousands of independent apps forming an open business internet.**

## 8. When Software Gets Cheap, What Gets Expensive?

One question to take away.

If AI makes building SaaS extremely cheap, then the scarce resources may no longer be software. They may be **customers, trust, service capability, and collaboration relationships**.

If that is true, should we prioritize building the tools that let independent SaaS products discover one another, transact with one another, and share revenue? Or should we keep building more standalone SaaS products?

I lean toward the former as the core of a long-term ecosystem strategy, while using concrete applications such as ArcShop, ArcStay, and ArcRent to test it.
