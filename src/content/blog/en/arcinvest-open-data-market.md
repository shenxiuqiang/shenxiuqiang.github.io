---
title: "Apps Don't Need to Own the Data: ArcInvest and the Case for an Open Data Market"
description: "If AI makes software cheap to build, what makes an investment app worth keeping? I think it is reliable data, verifiable research, a continuous workflow, and a workspace the user owns and can still open after the vendor's service is disconnected. ArcInvest proves value for one person first; ArcData Market makes data supply discoverable, licensable, and replaceable."
pubDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 14
tags: ['ArcInvest', 'ArcData Market', 'Data Market', 'AI Agent', 'ARC']
cover: '/images/covers/arcinvest-open-data-market-en.jpg'
---

> **A note on the concept**: ArcInvest and ArcData Market are working names. This article describes my current system-level reasoning and product direction. It does not mean that ARC already has every capability mentioned here, or that any data provider has granted permission. Prices, revenue splits, and implementation details are hypotheses to test, not quotations or promises of returns. Nothing here is legal or investment advice.

If AI lets everyone build a SaaS product, why should anyone choose yours?

Feature checklists become baseline capabilities, and the size of an engineering team stops being a natural moat. As software itself becomes cheaper, the scarce things are customer relationships, trust, services that can be sustained, and networks for collaboration across organizations. In investing, “more accurate predictions” sound like the most attractive answer, but they are also the hardest claims to verify and one of the easiest ways to cross a regulatory boundary. A model can produce a convincing explanation. It cannot obtain lawful data for an application, create a trustworthy record by itself, or build operational trust out of nothing.

So I would reverse the order: start with a concrete workbench that solves a real problem for one person, then turn the data supply behind it into an open network that can be discovered, licensed, and replaced. The workbench is **ArcInvest**. The supply layer is **ArcData Market**. The real question is not whether AI can recommend a stock. It is whether an application can stay competitive without monopolizing data, whether a user can carry away the research process, and whether data supply can be coordinated across many independent operators instead of one center.

## 1. Single-User Value Comes First; the Network Compounds Later

I still hold to one criterion: the fields best suited to an open network usually have many independent operators already. Users and operators want control over their own data; services need to collaborate across organizations; identity, credentials, reputation, and transaction records need verification; and users do not want to be confined to a single gateway.

But being suited to an open network does not mean the network has to exist for day-one value. ArcInvest has an unusual advantage here: **it can be useful to one person.** A user can run or host a workbench, build watchlists, write research notes, set observation conditions, receive alerts, and preserve state changes and reviews. Those functions can work with no other users at all. I want purchasable, self-deployable software to be the main product: once the user buys the workbench, it should still open if my service is disconnected; ongoing data and optional services are subscribed separately.

That is very different from an application that depends on two-sided aggregation. An empty marketplace has no liquidity; a social network with no friends has no content. Investment research can begin with one real user and one complete research loop. The data market is added later so that the same loop has a choice of suppliers, not so the workbench can borrow a decentralization story.

That is why I describe the product in three sentences: **Your Data. Your Rules. Your Investment Workspace.** The user owns the workbench and the research record they create, along with data they lawfully obtain and their license permits them to keep. The user defines and can inspect the rules. The software remains usable after purchase, while data and optional services are subscribed as needed. When a subscription ends, the paid updates stop; the user's workspace does not.

## 2. Reframe the Problem From Stock Picking to Research

My first instinct was to let AI pick stocks, monitor buy and sell points, and charge for data subscriptions. Two problems make that a poor starting point.

The first is regulation. In mainland China, charging users for a service that recommends specific securities or the timing of a purchase or sale may require a securities investment advisory qualification. Calling the product a “data tool,” renaming the fee a “subscription,” or adding a disclaimer does not by itself change the nature of the business. The second is credibility. A conclusion that is sometimes right is still hard to show as the result of a repeatable process rather than luck, hindsight, or look-ahead data.

Looking again at an existing investment workbench, I found that the most valuable part was not a particular buy or sell zone. It was the workflow that organized scattered market information: watchlists and stage labels, an item-by-item check of technical conditions, states such as approaching or confirmed, high-impact news, intraday monitoring, and pre-market batch updates. A user can see why a state changed, which conditions remain unmet, and how current the data is. Even a wrong judgment has somewhere to be reviewed.

That is the starting point for ArcInvest: **not an omniscient AI stock picker, but a record of research as traceable conditions, states, evidence, and events.** AI helps understand questions, organize evidence, explain rules, and assist research. Indicator calculation, data updates, and condition triggers belong to deterministic software. I expand that division of labor in [ArcInvest: A Traceable AI Investment Research Workbench](/en/blog/arcinvest/).

## 3. The Hard Part Is Not an API Call; It Is Trustworthy Data

Beyond the model sits a harder constraint: where the data comes from, whether it may be used for this purpose, whether two sources mean the same thing, who is accountable for quality, and whether updates can continue.

Two providers may both offer “daily bars” while differing on market coverage, price adjustment, trading calendars, and missing values. A historical backtest also has to separate when a trade occurred, when information was disclosed, and when a system received it; otherwise a strategy may simply be using information that was not public at the time. A personal API membership to market data does not automatically grant the right to display it to other users, redistribute it, or store it indefinitely.

If every application buys, cleans, and maintains its own data, every new application repeats the integration and every change of supplier can force a rewrite. The more successful the application becomes, the more it turns into a data supply-chain integrator. **AI can generate an application faster, but it cannot generate lawful, stable, semantically consistent data supply for that application.**

## 4. Separate Supply So Applications Do Not Have to Own the Data

ArcData Market is meant to break that binding. Application developers state the capabilities they need. Data providers supply data within a clearly defined license. Adapter developers handle format and semantic compatibility. Market Hubs handle discovery and matching. Users choose, authorize, pay, revoke, and switch. Data can stay on a provider's node or travel directly to an application after authorization instead of passing through one center.

A market is therefore not “a larger data storefront” or a directory of API keys. It sells **Data Products**: a verifiable bundle of rights, data scope, update method, quality description, and responsibility. One data product can serve several applications. One application can replace its supply with another provider whose semantics are compatible and whose license permits the use. The product design, licensing flow, and business model are covered in [ArcData Market: An Open Data Market That Does Not Own the Data](/en/blog/arcdata-market/).

## 5. Application-Defined Protocols Come Before a Market

Building a generic data market first usually produces a directory with many nodes and no useful data. The order should be: extract a financial data protocol from ArcInvest's real requirements, then test the protocol and the services in real transactions.

The first version of Financial Data Protocol v1 can start with daily bars, intraday data, and filings. An application should declare the capabilities it needs and their meaning: market, interval, price adjustment, trading calendar, update frequency, disclosure time, currency, indicator parameters, and algorithm version. The market then matches providers accountable for those meanings.

This does not require one universal format for every industry. The general market layer handles product descriptions, discovery, subscriptions, and authorization. Finance, lodging, health care, and other fields maintain their own semantics, privacy rules, and quality standards. A financial protocol should emerge from an application. Other domains can reuse the mechanism, but not skip their own data definitions.

## 6. Decentralization Belongs in Ownership and Exit

I do not think putting every quote, position, and research note on a chain is decentralization. Four plainer properties matter more to users: their workbench can run and can be exported, data providers can operate independently, an application can replace a supplier, and a market can have multiple Hubs.

DID, DID Mesh, AFS, AUP, and MCP can be candidate infrastructure for identity, connection, access, authorization, and agent calls, but they have to be tested against today's actual capabilities. DID Mesh is not a ready-made global directory. Product registration, indexes, revocation, online checks, and service quality still have to be built. The first version does not need compulsory NFTs, ABTs, or on-chain settlement. A private node does not have to publish its catalog or stake anything to connect. **A stake does not prove that a node is online, its data is good, or its license is valid.**

In this context, decentralization is a verifiable right to exit: users can take their research with them, applications can replace providers, providers can operate independently, and multiple Hubs can compete. It is not a decorative layer called “on-chain.” A stricter test is this: **after the platform's service is disconnected, a purchased workbench still opens, the user can export rules and records, and switching to a compatible supplier does not require rewriting the application.** If a user deploys the software themselves but must buy data only from you and connect to your license server before it will start, that is still SaaS installed on the user's computer.

## 7. Separate Revenue, Transaction Value, and Profit

I prefer to price software, data, and computation separately. The local workbench is sold by major version: the user buys software they can keep using, with a defined period of updates and support. A data subscription pays for rights a provider grants. Cross-device sync, remote alerts, hosted computation, AI summaries, and other optional services are subscribed separately. Even when the user brings an API key, a workbench can still charge for hosting, computation, notifications, and AI usage. Self-deployment reduces the provider's opportunity to touch user data, but it does not solve piracy; recurring subscription revenue should come from updated data and authorized services, not from locking software shut.

The market does not produce every dataset. When a provider sells directly, the market can charge an agreed transaction service fee. When a user brings a credential, the market can charge for adaptation, hosting, or computation. Resale and revenue sharing are possible only after permission exists. If a data product costs CNY 100 a month and 1,000 subscriptions are sold, transaction value is CNY 100,000. A 10% market service fee would produce CNY 10,000 in market revenue. Transaction value is not market revenue, and a service fee is not profit. Data licenses, model costs, servers, payment fees, support, and compliance still have to be paid.

The sequence has to be reversed accordingly: obtain a real licensing quote, estimate the cost of serving one user, then test whether users will pay for ongoing service. Do not set a low package price first and hope data costs will somehow disappear.

## 8. Implementation Order: A Working Loop Beats a Network Diagram

I would proceed this way, not start with a strategy marketplace, automatic trading, or on-chain settlement:

1. **Prove value for one user.** Complete the minimum personal workbench: watchlists, data updates, user-defined observation conditions, event records, research notes, export, and AI research assistance.
2. **Grow the protocol out of the application.** Separate market data, filings, and indicator calculation from the UI and AI analysis. Define the required capabilities, timestamps, and error rules. Connect two lawfully available sources and test whether replacing a provider actually works.
3. **Let third parties adapt data.** Publish an adapter SDK, capability declarations, test cases, quality checks, and local templates.
4. **Build a minimal market.** Start with one Hub: provider registration, a product directory, compatibility filters, subscriptions, authorization, and revocation. Complete the loop inside ArcInvest: discover, connect, update, and switch.
5. **Open the network later.** Add independent Hubs, third-party data nodes, cross-application authorization, agent calls, and any settlement or contribution arrangements that satisfy the licenses.

The measure of success is not how many nodes have registered. It is whether **one data product can be reused lawfully by several independent applications, and one application can switch to a provider that is semantically compatible and properly licensed without rewriting its interface layer.** Even then, types, adjustment methods, and historical data have to be tested. A matching API name does not prove matching data.

## 9. Boundaries and Falsification: What Would Make This Fail?

I do not want to hide the conditions under which the idea does not work:

- **The user value does not hold.** If nobody wants to keep recording conditions, checking evidence, and reviewing decisions, the workbench is only a more complicated market-data page. An open protocol behind it does not make it worth paying for.
- **The data supply does not hold.** If licenses are too expensive, providers will not offer comparable products, or quality cannot be sustained, subscription revenue will not cover the service and the market has no reason to exist.
- **Substitution does not hold.** If changing providers still requires rewriting code, recalculating indicators, or reconciling incompatible history, or if a purchased workbench will not open after the vendor's service is disconnected, then “self-deployment” is just SaaS installed on the user's computer and the “open market” has only moved the interface to another page. Lock-in has not decreased.
- **Compliance does not hold.** If the actual service falls inside unlicensed securities investment advice, a new name, a split fee, or blaming a third-party strategy will not resolve the business boundary.
- **Governance does not hold.** If one Hub ends up controlling discovery and trust, or one provider is the only source of usable data, a new center has replaced the old one.

These questions determine what to test first. The workbench first has to be useful. The data market first has to let one dataset be reused and switched. An open network only becomes meaningful after those two things are true.

What I want to test is not complicated. Can one person really own their workbench and preserve their rules, evidence, and mistakes? Can one data product move between applications without being captured by a single platform? Can a piece of research still be explained and checked after the data provider changes?

**Make one person's loop work first. Then let supply move between applications.** That is harder than drawing a decentralization diagram, and much closer to a product that can exist.
