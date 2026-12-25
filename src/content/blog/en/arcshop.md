---
title: 'ArcShop: Building a Decentralized Commerce Network of Independent Shops'
description: 'ArcShop is an open commerce network concept built on ARC and DID Mesh: merchants run independent Shops, developers operate Shop Hubs, and consumers and AI agents discover, connect, and transact through open protocols. This article covers the product idea, business model, architecture, and phased roadmap.'
pubDate: '2026-12-17'
updatedDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 3
tags: ['ArcShop', 'DID Mesh', 'ARC', 'AI Agent']
cover: '/images/covers/arcshop-en.jpg'
---

If every merchant can have an independent shop of their own, how do consumers discover them? And how can different shops interoperate for product search, transactions, and services?

That is the question ArcShop sets out to answer.

ArcShop is not a new marketplace meant to replace Amazon or Taobao. It is an **open commerce network concept** built on ARC and DID Mesh: merchants operate their own Shops, developers and communities run Shop Hubs, and consumers and AI agents discover, connect to, and use those shops through open protocols.

![ArcShop concept poster: independent shops, Shop Hubs, DID Mesh, core technologies, and a phased roadmap](/images/posts/arcshop/arcshop-concept-poster.jpg)

> Above: the ArcShop concept poster (AI-generated), summarizing independent shops, Shop Hubs, DID Mesh, core technology, and a phased roadmap.

> **Note**: ArcShop is currently a reference application concept we have proposed on top of ARC and DID Mesh. This article describes the target architecture and product vision; it does not present unbuilt capabilities as existing features.

## 1. Why Rethink E-Commerce?

Online commerce today is built largely on the centralized platform model. Amazon, Taobao, JD.com, and others bring together merchants, products, and consumers, offering a complete shopping experience through a unified catalog, search system, transaction system, and payment system.

This model has dramatically lowered shopping costs for consumers and created market opportunities for many merchants. But at the same time, merchants have become increasingly dependent on the platform. They must follow platform rules, pay for traffic and transaction commissions, and accept the platform's product display and search ranking mechanisms. Customer relationships, operational data, and traffic channels are often held by the platform. Merchants own their products and brands, but find it hard to truly own independent digital commerce infrastructure.

Consumers face a similar problem: product discovery, merchant reputation, transaction records, and membership relationships are scattered across different platforms and are hard to move freely.

This model was reasonable in the traditional internet era. Building a full e-commerce platform required substantial software development, server resources, operations teams, and marketing investment, and centralized platforms solved those problems by concentrating resources.

But AI is changing how software is produced. When AI can rapidly generate stores, product management systems, search engines, transaction interfaces, and AI agents, the technical barrier to building an independent shop drops dramatically.

In the future, a merchant may not need to join a large e-commerce platform to do business online. Every merchant can have their own shop, every shop can operate independently, and different shops can be connected through open protocols.

That changes the question: **if every merchant can own an independent shop, how do consumers discover them? How do different shops interoperate for product search, transactions, and services?**

That is exactly what ArcShop wants to explore.

## 2. ArcShop: Not Another Centralized Marketplace

ArcShop is a decentralized commerce network concept built on ARC and DID Mesh.

It does not aim to build another mega-mall that owns all merchants, products, and transaction data. It aims to build an open commerce connection system in which independent shops operate autonomously and connect to one another through Shop Hubs.

The core idea of ArcShop is:

**Every merchant owns a Shop, anyone can create a Shop Hub, and consumers and AI agents can discover and use these shops through open protocols.**

The network has three main parts:

- **Shop**: an independent store responsible for products, inventory, orders, and commercial services.
- **Shop Hub**: a shop and product aggregation network responsible for discovery, search, recommendation, and traffic distribution.
- **Consumer & AI Agent**: consumers and intelligent agents that discover shops and complete transactions through different entry points.

This is a **Shop + Hub** organizational model. It does not require all merchants to join one marketplace, nor does it require consumers to use only one Hub. Different Hubs can serve different markets, regions, product categories, and customer groups. They can compete with one another and also connect to one another.

The result is an open commerce network rather than a commercial market controlled by a single platform.

![ArcShop open decentralized commerce network: independent stores, cross-store discovery, trusted transactions, and an open ecosystem](/images/gallery/application-concept-illustrations/arcshop-open-market-wide.webp)

> Above: ArcShop concept illustration (AI-generated): independent stores, cross-store discovery, trusted transactions, and an open ecosystem.

## 3. Shop: Let Every Merchant Own a Digital Store

In the ArcShop network, each merchant can independently deploy a Shop. A Shop is not merely a product showcase website but a complete, independent commercial service node. Merchants can own their brand, domain, product catalog, inventory, pricing system, order system, and customer relationships.

### 1. Independent identity

Each merchant has their own DID identity, and a shop can describe its identity links, service endpoints, and verification information through a DID Document. The merchant is no longer just a merchant ID in some platform database, but has a digital identity that other applications can recognize and verify.

### 2. Product and inventory management

Merchants independently manage product names, images, and details; categories, brands, and specifications; pricing and promotion rules; inventory and supply; shipping methods and service regions; and product licensing and sales conditions. Product data is managed by the merchant's own Shop and need not all be stored in a centralized marketplace.

### 3. Independent orders and customer relationships

Consumers can discover products through a Hub, but transactions can be established directly with the merchant's Shop. Merchants handle orders, shipping, after-sales, and customer service themselves. They retain their customer relationships and do not lose the ability to run their store if a particular Hub shuts down.

### 4. Choosing commercial services independently

Different merchants can choose different payment, logistics, marketing, customer service, and AI services. Merchants can connect to multiple Hubs and can also serve consumers directly through their own websites.

**The core principle of Shop: merchants own their store, control their operational data, and choose their services and sales channels themselves.**

## 4. Shop Hub: Turning Independent Shops Into a Commerce Network

Independent shops solve the problem of merchant autonomy, but introduce new challenges. If every merchant operates independently, how do consumers know which shops exist? How do they find the products they need? How do they compare prices and service across merchants?

Traditional e-commerce solves these problems with a centralized marketplace. ArcShop introduces the Shop Hub instead.

A Hub is an open node for shop discovery, product aggregation, and traffic distribution. Any developer, company, or community can create its own Hub and aggregate different kinds of shops according to its positioning. For example:

- General Shopping Hub: general merchandise.
- Electronics Hub: electronic products.
- Photography Hub: photography gear and services.
- Fashion Hub: clothing and fashion.
- Local Shopping Hub: local stores and lifestyle services.
- Global Shopping Hub: cross-border goods and international merchants.

Each Hub can have its own brand, audience, search rules, and recommendation mechanisms.

### Core capabilities of a Hub

**Shop discovery**: discover independent shops through DIDs and service descriptions, obtaining shop identity, service endpoints, and public information.

**Product aggregation**: obtain product catalogs, prices, and inventory from different shops through standardized product interfaces.

**Search and recommendation**: build its own product index supporting category, keyword, region, price, and brand search, and optionally use AI for natural-language search and personalized recommendations.

**Traffic distribution**: Hubs bring consumer visits to independent shops, and merchants can pay reasonable fees to Hubs based on actual transactions, promotion, or service agreements.

**Commercial services**: Hubs can provide value-added services such as marketing, advertising, brand promotion, product reviews, merchant certification, and customer service.

### Multi-Hub competition and collaboration

ArcShop does not require all shops to join one Hub. The same shop can be listed by multiple Hubs. For example, a photography gear store could appear in a general shopping Hub, a photography Hub, and a local lifestyle Hub.

Different Hubs can offer different search and recommendation experiences for their audiences and strategies. Consumers can also freely choose the Hub they trust.

This means Hubs can compete on traffic and user experience without having to control merchants' identities, products, or transaction relationships.

**A Hub is not the owner of the shops. It is an organizer of the commerce network, a discovery service, and a traffic service provider.**

## 5. DID Mesh: Letting Commercial Services Discover and Connect Themselves

Shop + Hub is how ArcShop organizes its products. DID Mesh is the underlying connection concept worth validating.

On the traditional internet, a merchant usually has to register with an e-commerce platform to be searchable and discoverable there. In ArcShop, a merchant can own a DID and describe its identity and services through a DID Document: shop identity and verification information, product catalog services, product query APIs, order services, payment services, and MCP service endpoints.

When a Hub needs to connect to a shop, it can resolve the DID to obtain the corresponding identity document and service information. This separates a shop's identity from any specific traffic platform. Merchants can switch Hubs without re-establishing their identity, and Hubs can discover new shops without merchants registering repeatedly on each platform.

One distinction matters: DID Resolution solves the problem of resolving a known DID. Discovering unknown DIDs among a huge number of shops still requires service directories, indexes, search, and discovery mechanisms. ArcShop can treat this as an important area of open protocol research.

We hope to gradually develop a unified specification for describing commercial services, so that different Shops, Hubs, and Agents can understand the services each other provides.

## 6. AI Agent Commerce: Making AI a Participant in the Commerce Network

This is one of the most promising directions for ArcShop.

Today's AI agents can already understand user needs, search products, analyze prices, and compare products. But the shopping experience still relies mainly on product catalogs and APIs provided by centralized platforms.

In the future, if every independent shop can offer standardized service interfaces to agents, AI will no longer be confined to a single e-commerce platform. A user could directly tell an agent:

> “Find me a camera suitable for professional photography under 20,000 yuan, and compare prices, stock, and after-sales service across merchants.”

The agent could then: understand the user's product requirements and budget; discover relevant Shops and product services; retrieve product information, prices, and stock; compare products and services from different merchants; ask merchants for more details; create an order after user authorization; complete payment through a supported method; and track the order and logistics status.

In this process, MCP can serve as one way for agents to interact with shop services. DID provides the identity foundation, DID Documents describe service endpoints, ARC provides the application runtime, mechanisms such as Agent Access can handle agent connection and authorization, and shops execute actual operations through their own business interfaces.

This will make shops not just web pages for human browsers, but commercial service nodes that AI agents can understand and call.

### From product search to autonomous transactions

In the future, AI agents may become an important commercial traffic channel. Consumers may not open a marketplace every day; instead they express needs to their own agent. Based on the user's authorization, the agent discovers products across Shops and Hubs, compares services, and executes purchases.

Merchants would not have to rely on one centralized platform for customers and could offer products and services directly to different agents.

This is a new mode of commercial interaction:

**From users actively visiting marketplaces to AI agents proactively discovering commercial services based on user needs.**

Of course, payment, refunds, authorization, transaction confirmation, and consumer protection still require clear rules. An agent must not gain unrestricted transaction authority just because it can call an interface.

## 7. Business Model: How Can an Open Network Operate Sustainably?

Decentralization does not mean every service must be free. ArcShop aims to build an open commerce network where different participants can earn returns by providing services.

**Shop revenue**: merchants earn revenue by selling products and services and can set their own prices, promotions, and commercial policies.

**Hub revenue**: product promotion and advertising, merchant marketing services, order referral commissions, membership and value-added services, data analytics, and commercial tools. Hub fees should follow public, transparent service agreements.

**Infrastructure service revenue**: developers can provide infrastructure services such as product search, payment, logistics, identity verification, data storage, and AI customer service, charging merchants or Hubs.

**AI Agent service revenue**: AI agent developers can offer specialized services such as shopping assistants, product comparison, procurement agents, and supply chain management.

This will form a commercial economy involving merchants, Hubs, infrastructure providers, and agent service providers.

## 8. How ARC Supports ArcShop

ArcShop does not need to build a complete application runtime infrastructure from scratch. It can use ARC's existing technology stack to validate the capabilities an open commerce network needs, step by step. A suggested division of responsibilities:

- **DID and DID Document**: identity and service description for merchants, shops, Hubs, and agents.
- **ARC and Blocklet**: application packaging, runtime, and deployment foundation for independent Shops and Hubs.
- **AFS**: unified access to and organization of application resources, providing addressable resource interfaces for products, orders, files, and services.
- **AUP and Web Device**: building user-facing interfaces and storefront experiences.
- **Identity & Data Spaces**: exploring user identity context, authorization, and data management so users can better control their digital identity and data.
- **Agent Access and MCP**: connecting external AI agents so they can discover, authenticate, and use shop services.
- **ArcBlock Chain**: exploring on-chain capabilities such as digital assets, verifiable records, and payment settlement.

None of this means all products, inventory, and orders must go on-chain. High-frequency business data can be managed by independent shops, while necessary identity, authorization, transaction proofs, and settlement records can use on-chain mechanisms as needed.

The goal is for each layer to do its own job, not to force all data onto a blockchain for the sake of decentralization.

## 9. The ArcShop Roadmap

ArcShop should start from a genuinely usable product rather than trying to build a global commerce network from day one. Four phases are suggested.

### Phase 1: Independent Shop

Complete an independent shop MVP: merchant registration and identity management, product management and categorization, product details and display, inventory and pricing, cart and orders, merchant dashboard, and consumer interface.

The key question for this phase: can a merchant run a complete online store independently on ARC?

### Phase 2: Shop Hub

Launch the first Hub: shop discovery and onboarding, product catalog aggregation, cross-shop search, product comparison, merchant recommendations, and traffic analytics and referral.

The key question for this phase: can multiple independent shops form a usable shopping market through open interfaces?

### Phase 3: Open Commerce Network

Open up commercial service protocols step by step: shop identity and service description specifications, standardized product catalog interfaces, cross-Hub shop discovery, order and payment interfaces, merchant and service reviews, and third-party Hub access.

The key question for this phase: can Shops and Hubs built by different teams connect to one another without depending on the same operator?

### Phase 4: Agent Commerce

Introduce AI agents: agent product search, cross-shop product comparison, merchant AI customer service, automated procurement and order creation, user authorization and payment, and an agent commercial services marketplace.

The key question for this phase: can AI agents become independent participants in an open commerce network?

## 10. What Does ArcShop Want to Prove?

ArcShop is not just about building a decentralized e-commerce application. It wants to use real commercial demand to validate a different way of organizing business from the traditional internet platform.

The core logic of traditional e-commerce: the platform gathers merchants, the platform manages products, the platform controls traffic, and consumers transact inside the platform.

ArcShop wants to explore another logic: merchants operate independently, Hubs aggregate services, open protocols connect different shops, and consumers and AI agents freely discover commercial services.

The biggest difference between the two models is not what the storefront page looks like, but who controls identity, data, traffic, and business relationships in the commerce network.

If a Shop can run independently, be discovered by multiple Hubs, accept service requests from different agents, and keep operating without depending on a single centralized marketplace, then it has the foundation of a truly open commerce network.

That is ArcShop's most important validation goal.

## Conclusion: From Centralized Marketplaces to an Open Commerce Network

AI is lowering the cost of building software and replicating applications. In the future, building a shop may no longer require a large technical team, and creating a Hub may no longer require the resources of a major internet company.

The important question becomes: how can these independent applications discover, connect, collaborate, and transact with one another?

DID Mesh offers a connection and identity foundation worth exploring, ARC provides the runtime for independent applications, open protocols let different shops and Hubs interoperate, and AI agents may become the new entry point connecting consumers with commercial services.

ArcShop wants to test these ideas in a real commercial scenario.

We do not need to create another Amazon. What we need to explore is:

**If every merchant owns their own shop, every developer can create their own Hub, and every AI agent can discover and use commercial services, can the internet form a global commerce network that does not depend on any single platform?**

That is the future ArcShop wants to explore.

**ArcShop — Not Another Marketplace. A New Commerce Network.**
