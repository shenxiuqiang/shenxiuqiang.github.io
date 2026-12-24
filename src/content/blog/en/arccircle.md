---
title: 'ArcCircle: Decentralized Private Communities'
description: 'ArcCircle is a concept for a decentralized network of private paid communities and knowledge communities: each circle runs its own node, members use one DID to join many circles, and membership, content access, and revenue sharing can be verified. AFS and AUP let people and AI assistants share one interaction surface. This article explains the idea, its technical foundation, and a phased roadmap.'
pubDate: '2026-12-21'
tags: ['ArcCircle', 'DID Mesh', 'AFS', 'AUP', 'AI Agent']
cover: '/images/covers/arccircle-en.jpg'
---

> **Note**: ArcCircle is a product concept and target architecture. It is still at the idea stage and has not been launched. The features, economic parameters, and implementation described here are target assumptions, not existing products; the specific protocols and launch scope still need validation.

Xiaomiquan (later known as Knowledge Planet) proved a real need: creators can put their experience, Q&A, work, and peer relationships into a private circle, and members pay on a recurring basis to access content, discussion, and connection. The model itself is not complicated. The hard part is its infrastructure.

On a centralized platform, the circle looks like it belongs to its creator, but **member relationships, content distribution, payment settlement, and user identity are actually controlled by the platform**. When creators change prices, move content, or change how they operate, they are constrained by platform rules. Readers who subscribe to ten circles need ten accounts, ten membership systems, and ten content entry points.

In 2020, ArcBlock proposed an idea in "A New Architecture for DApps": could private paid communities like Xiaomiquan let each circle owner run their own node, with readers using one standard client and their own DID plus a membership credential to access every circle? The article even pointed out a real risk: if a few circles on a platform violate rules, the entire platform can be taken down, and good circles disappear with it.

**ArcCircle is a product-level expression of that idea: instead of building another centralized paid-community platform, it lets each circle become an independent node, lets readers join multiple circles with one identity, and makes membership and revenue distribution verifiable.**

Its goal can be summarized in the line from the concept poster:

**Your Community. Your Control. An Open Knowledge Network.**

![ArcCircle concept illustration: independent circle nodes, one DID, and AI assistants](/images/posts/arccircle/arccircle-concept.webp)

> Above: the ArcCircle concept illustration, showing independent circles, one DID identity, membership credentials, and AI assistants.

## 1. Why Do Paid Communities Need Different Infrastructure?

The core of a paid community is an exchange of trust: members pay and expect continuing content, answers, and peer value; creators invest time and expect stable income and accumulating reputation.

Centralized platforms solved the early problems of discovery, payments, and basic features, but they also left structural issues.

### For creators

- The circle's members, content, and customer relationships belong to the platform, not the creator.
- Pricing, commissions, recommendations, and rules are constrained by the platform; when its strategy changes, creators cannot fully control their own business.
- Moderation is often platform-wide: risk from one circle can affect other circles on the same platform.
- Content formats and business channels are defined by the platform, making it hard to serve members on the creator's own terms.

### For readers

- Subscribing to multiple circles requires multiple accounts, payments, and membership relationships, with high switching costs.
- Personal notes, saved items, and interactions with creators are scattered across platforms and hard to take away.
- Membership credentials and payment records are kept by the platform; if the service shuts down, rights may be hard to continue.
- When an AI assistant tries to organize subscribed content, it can only rely on the APIs the platform chooses to expose.

### For the ecosystem

If every circle is tied to one central platform, new creators, vertical communities, and professional content organizations can only compete through the same entry point. The larger the platform, the more uniform its rules, and the harder it is to accommodate the culture, compliance needs, and business models of different circles.

ArcCircle aims to change not "paid communities" but the underlying **identity, content, membership, payment, and distribution model**.

## 2. ArcCircle's Structure: Circle Node, Circle Hub, and ArcSpace

A single sentence explains ArcCircle:

> **Each circle is an independent node. Readers use one DID to join multiple circles. Content is managed by each circle, and membership and revenue rules are verifiable.**

| Component | Role | Main capabilities |
| --- | --- | --- |
| Circle Node | Creator or community operator | Circle identity, content, membership plans, pricing, member management, payments, and revenue sharing |
| Circle Hub | Discovery and aggregation node | Discover circles by domain, region, or topic; search, compare, and recommend |
| ArcSpace | The reader's personal space | Subscription relationships, notes, saved items, membership credentials, and AI-generated summaries |
| Standard client / AI assistant | Human and machine entry points | Join circles with a DID, read, interact; AI assists within authorized limits |

### 2.1 Circle Node: the creator's own community node

Each circle operates an independent Circle Node, including:

- **Circle identity**: creator DID, node DID, circle name, description, rules, and contact details;
- **Membership plans**: monthly/yearly subscriptions, one-time purchases, different tiers and benefits;
- **Content and discussion**: articles, Q&A, discussion boards, resources, images, and member interaction;
- **Member management**: joining, expiration, renewal, removal, admins, and moderators;
- **Payments and revenue sharing**: collection, renewals, refunds, and distribution to creators, collaborators, and operators under agreed rules;
- **Governance rules**: circle rules, removal, appeals, content use, and exit policies.

Creators can change servers or migrate deployments while the circle identity and membership credentials remain valid. Readers do not have to register or purchase again after a migration.

### 2.2 Circle Hub: making circles discoverable

Independent nodes solve autonomous operation, but raise a question: how do readers find circles?

A Circle Hub is a discovery layer. It can aggregate circles by domain (AI, photography, design, investing), region, or audience, and help users search, compare, and receive recommendations. **A Hub does not own the circle.** It can charge transparent discovery or service fees, but it does not control the circle's members, content, or pricing.

The same circle can appear in multiple Hubs, and readers can also enter directly through a link shared by the creator. This avoids a structure where there is only one entry point and every circle has to depend on it.

### 2.3 ArcSpace: the member's personal side

A reader's ArcSpace stores subscription records, membership credentials, notes, saved items, and AI-generated summaries. The circle belongs to its creator's node, while part of the subscription relationship and reading history belongs to the reader's own space.

This lets users keep a continuous identity and reading history across circles instead of starting from zero with every subscription.

## 3. A Complete User Journey

Imagine a photographer creating a paid community to share shooting experience, gear reviews, and portfolio critiques.

1. **Create the circle node**: the photographer launches a Circle Node and sets the circle rules, membership plans, pricing, and content boundaries.
2. **Discover and verify**: readers find the circle through a Hub, social sharing, or a direct link, and review the creator's identity, rules, and public description of past content.
3. **Join and pay**: the reader chooses a membership plan and pays; the circle issues a membership credential (which can be an NFT or a verifiable credential).
4. **Enter the circle**: the reader proves membership with their DID, reads content, joins discussions, and downloads resources.
5. **Ongoing interaction**: posting, comments, questions, and saved items; creators and moderators manage content according to the rules.
6. **AI-assisted reading**: readers can authorize their own AI assistant to read subscribed content, generate summaries, organize notes, and search past discussions. The assistant's access cannot exceed the reader's own permissions.
7. **Renew or leave**: membership expires, renews, or ends; credential status is updated, and readers can export their notes and records.
8. **Migrate**: when a creator changes servers, the circle DID and membership credentials remain valid; clients reconnect through the updated service endpoints.

The key in this flow is not "NFTs as tickets." It is that **membership can exist independently of a single platform, so neither readers nor creators are locked into one application.**

## 4. Technical Foundation: Why DID Mesh, AFS, and AUP?

In "Revisiting the 2020 DApps Architecture: From One Client to Many Nodes to AFS and AUP Shared by Humans and AI," ArcBlock retraces the technical path from 2020 to today. For ArcCircle, that path matters more than building just another community app.

### 4.1 DID: one identity across many circles

Readers and creators each have a DID. Readers joining different circles do not need to register a new account in every circle; circles can verify DIDs, membership credentials, and authorization relationships.

Membership can be issued by the circle and bound to the reader's DID. **A membership credential proves "who purchased which rights," rather than handing all of a user's identity data to a platform.**

### 4.2 AFS: uniform paths to community content and capabilities

AFS (Agentic File System) organizes a node's data and actions into a uniform directory:

- Articles, members, membership plans, bills, and saved items all have paths;
- Reading, searching, writing, and executing actions use a consistent semantics;
- AI agents can first inspect the directory and then read and act within permissions, like a programmer familiar with a terminal, instead of requiring custom tool adapters for every circle.

For ArcCircle, content, member management, payments, and revenue sharing can be provided by different modules, but all of them can be accessed consistently through AFS.

### 4.3 AUP: one interface for humans and agents to understand

AUP (Agentic UI Protocol) is a declarative interface protocol. It describes "what the interface is, where the data comes from, and what actions exist" in a structured document, and the runtime renders it according to device capabilities.

That brings two direct benefits:

- Creators do not need to build separate pages for every terminal; the same AUP can render as web, mobile, wallet, or presentation views.
- AI assistants do not need to guess from browser clicks and pixels; interface semantics correspond to AFS data paths, so AI can understand content and actions more accurately.

### 4.4 DID Mesh and ARC: independent nodes that connect and migrate

DID Mesh lets circle nodes, personal spaces, clients, and AI assistants establish verifiable connections; ARC provides a runtime for independent nodes. Combined with AFS and AUP, these form the basis for "one standard entry point accessing many independent circles."

This is consistent with the vision from ArcBlock's 2020 article: **many small, simple independent nodes connected by a common protocol, so a user with a standard client can access countless nodes.** What changed in the AI era is that, in addition to human clients, AI assistants need the same semantic entry point.

## 5. Membership, Revenue, and Trustworthy Distribution

Paid communities cannot run on ideals alone. Creators need income, collaborators need their share, and readers need to know what their money buys.

Mechanisms ArcCircle could explore include:

- **Membership subscriptions**: monthly, yearly, or one-time purchases of membership benefits;
- **Tiered content and services**: different tiers for different content, Q&A, or event access;
- **Revenue sharing under agreed rules**: distribution among creators, guest instructors, operators, and service providers under transparent rules;
- **Verifiable records**: membership, renewals, revenue splits, and refunds can be verified, reducing disputes;
- **Points or reputation**: readers can appreciate good content or accumulate contribution records.

ArcBlock's article mentions the combination of **on-chain membership passes (NFTs), ContractNFT declarative revenue sharing, and in-place payment checkout**. These can be candidate technical paths for ArcCircle, but several points need emphasis:

1. On-chain records are suitable for membership, rights status, revenue-sharing rules, and credentials; paid content and private chats should not be put on-chain.
2. NFTs should be functional membership credentials, not speculative assets.
3. Payments and refunds must comply with local regulation; in the early stages, familiar payment methods can be supported first.
4. Revenue-sharing rules must be public, explainable, and open to dispute resolution.

**The value of a membership credential is what it proves, not what it can be sold for.**

## 6. AI Assistants: Reducing Repetitive Work for Readers and Creators

The ArcCircle poster lists AI assistance as one of five core capabilities. Its greatest value is letting AI participate in community reading and interaction within authorized limits.

For readers:

- Summarize new content from subscribed circles;
- Turn long discussions into key points and save them to ArcSpace;
- Answer "what are the best views on a topic in the circles I subscribe to?" using notes and history;
- Express appreciation for high-quality content within user-authorized limits and budgets (for example, the KARMA reputation tipping mentioned in ArcBlock's article).

For creators:

- Help organize historical Q&A and generate a content index;
- Retrieve relevant answers for new members and cite the source;
- Help detect repeated questions, rule violations, and discussions needing human intervention.

But the boundaries must be explicit:

- AI cannot bypass paywalls or access controls;
- A reader's AI can only access content the reader is entitled to;
- Paid content cannot be republished, sold, or shared with unauthorized third parties;
- Important judgments, member management, and dispute handling remain human responsibilities;
- AI authorization scope, budgets, logs, and revocation must be visible.

**AI is an assistant to members and creators, not the administrator of the community, and it should not become a new content intermediary.**

## 7. This Does Not Automatically Mean "No Governance"

Decentralization reduces single-platform control and single points of failure. It does not remove responsibility for content or legal compliance.

ArcCircle must face:

- **Content compliance**: illegal content, copyright infringement, and false advertising still need to be handled by node operators and creators;
- **Payments and refunds**: unclear rules around undelivered promised content, misleading claims, and automatic renewals must be resolved;
- **Member privacy**: private circle content, member lists, and discussions do not become public because DID is used;
- **AI use**: summaries, training, cross-circle retrieval, and automated interaction must have clear authorization boundaries;
- **Community governance**: circle rules, moderators, appeals, member exit, and data export cannot be missing;
- **Operational responsibility**: if a creator changes servers, stops operating, or migrates the community, how member rights continue must be stated in advance.

ArcCircle's value is not "make the platform disappear and fairness follows." It is to reduce the number of control points and make identity, credentials, revenue rules, and governance more transparent and replaceable.

## 8. Where to Start Validating?

We should not start with a "global paid-community network." A more realistic path:

### Phase 1: One domain and a few real circles

Choose photography, AI, design, or another professional field; invite a small number of creators who already have real paying members; each runs a Circle Node; get circle identity, membership, content, and payments working before focusing on discovery.

### Phase 2: Membership credentials and personal space

Introduce membership credentials, ArcSpace notes and saved items, and renewal/refund flows; test whether members keep their rights after switching clients or nodes.

### Phase 3: Multiple Hubs and standard discovery

Let the same circles be discovered by multiple Hubs; test whether creators accept different Hub rules and whether readers can compare and choose.

### Phase 4: AI assistants and cross-circle collaboration

With clear authorization and permissions, let readers' assistants summarize content across circles and creators' assistants help with operations; test whether AI truly improves reading and interaction rather than adding noise.

Metrics should go beyond creator count and registrations:

- Renewal and retention of paying members;
- Whether creators can earn predictable income from a circle;
- Whether rights continue after a member or server migration;
- Quality of refund, complaint, and content dispute handling;
- Whether AI summaries are used and improve content consumption;
- Whether readers are willing to put more long-term relationships into this network.

## 9. Why Does ArcCircle Belong to the Open Application Network?

ArcCircle is not an isolated community app. If a circle node can be accessed by AI assistants, recommend content to readers, and cooperate with other nodes in this series, it can be an application node in the Open Application Network.

Its relationship with other applications in the [ArcBlock ecosystem](/en/blog/arcblock-ecosystem/) is natural:

- Photography communities can use [ArcLicense](/en/blog/arclicense/) to manage content licensing;
- Creators can offer consulting or services through [ArcWork](/en/blog/arcwork/);
- Offline events and paid content can connect with [ArcPass](/en/blog/arcpass/);
- Circle nodes can be discovered through Hubs instead of being monopolized by a single platform.

This aligns with [Open Application Network](/en/blog/open-application-network/): **applications are nodes, Hubs are the discovery layer, and users and AI assistants are the entry points.**

## Conclusion: A Digital Home for Every Circle

What ArcCircle wants to validate is not "whether decentralization can replace every community platform," but a more specific question:

**If every paid circle can run its own node, readers use one DID to join multiple circles, membership and revenue rules can be verified, creators can set prices and rules independently, and AI assistants can serve readers and creators within authorized limits, could a "Xiaomiquan"-style relationship become a digital home owned by its members and creators together?**

It should not require ordinary users to understand DID, NFTs, or AFS. What readers should feel is: one identity for multiple circles, clear membership benefits, notes they can take away, and an AI assistant that helps instead of getting in the way.

What creators should feel is: the members are theirs, the content is theirs, the rules can be configured by them, and migration does not reset the community to zero.

**Your Community. Your Control. An Open Knowledge Network.**

---

Reference: [Revisiting the 2020 DApps Architecture: From One Client to Many Nodes to AFS and AUP Shared by Humans and AI](https://www.arcblock.io/en/articles/from-graphql-standard-client-to-afs-and-aup-revisited/)

---

This article is part of the ArcBlock Open Application Network series. Related reading: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).
