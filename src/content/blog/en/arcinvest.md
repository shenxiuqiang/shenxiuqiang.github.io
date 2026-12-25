---
title: 'ArcInvest: A Traceable AI Investment Research Workbench'
description: 'ArcInvest is a concept for a traceable AI investment research workbench that keeps conditions, evidence, alerts, and reviews in one record. Users keep their rules and choose their data suppliers.'
pubDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 15
tags: ['ArcInvest', 'AI Agent', 'Investment Research', 'ARC']
cover: '/images/covers/arcinvest-en.jpg'
---

> **A note on the concept**: ArcInvest is a working name and remains at the product-concept stage. This article describes a target product and architecture; it does not claim that these features already exist, and it is not investment advice. AI output cannot replace market data, the original filing, or deterministic calculation. Any function involving securities investment advice, data licensing, or privacy should be professionally reviewed before launch.

In investment research, the conclusion is usually the easiest thing to keep. The process is the hardest.

Why did a stock enter my watchlist? What did I believe at the time, and what worried me? Which condition triggered an alert, which filing supported it, and which version of the rule was in force? If all I can see six months later is a price chart, even knowing the outcome does not tell me how sound the original judgment was.

ArcInvest is my attempt to answer that problem. It is not a machine for predicting the next move. It is an AI investment research workbench that turns the research process into **traceable conditions, states, evidence, and events**.

## 1. Quote Tools Are Everywhere. Traceable Research Is Not.

Quotes, news, financial statements, and charting tools are already abundant. AI can now summarize filings and explain technical indicators. Yet these capabilities tend to live in separate interfaces. A thesis stays in a note, a condition lives in a chat history, a number comes from a chart, and an alert appears for a moment with almost no context around it.

The result is a familiar gap: information keeps accumulating, while the basis for a judgment becomes harder to reconstruct. We know what is happening now, but cannot say why we thought what we thought then. We also lose the distinction between the original analysis, evidence added later, and an explanation invented after the fact.

Research is not a single glance at a quote. It is a process that unfolds over time. It contains at least four things: **what I want to test, what conditions I set, what evidence I rely on, and how the situation changes afterward.** If a tool keeps only the latest price and conclusion, it loses everything in between.

ArcInvest begins by treating investment research as an act of record-keeping. Only when the process is preserved can review, correction, and improvement have material to work with.

## 2. What ArcInvest Is: A Workbench, Not a Stock Picker

I want ArcInvest to be a research workbench that its user actually owns and operates. A watchlist is not merely a list of quotes; it is a group of research hypotheses under observation. A note is not a passing thought; it is a record with a time and a source. An alert is not just “something happened”; it should say which rule, which piece of evidence, and which state changed.

The product rests on three principles:

- **Traceable.** Important judgments expose their sources, data times, rule versions, and invalidation conditions. State changes remain in a history instead of being quietly overwritten by a new conclusion.
- **Clear division of labor.** AI handles language, evidence organization, and explanation. Deterministic software handles indicator calculations, rule evaluation, and triggers.
- **User-owned.** Rules, notes, and research records can be exported. Positions are private by default. Data sources can change instead of being welded to one platform.

It does not promise returns, treat an AI-generated price as a market quote, or place orders automatically in its first version. A good research tool should make the user's judgment more accountable, not replace judgment with an answer that merely sounds intelligent.

## 3. Product Structure: From Watchlist to Evidence Trail

ArcInvest can be organized around six parts.

### 1. Watchlists and Research Notes

Users build watchlists and groups according to their own process: names under observation, companies waiting for a filing to validate a thesis, or ideas that need a fresh look. Each research page can hold the original reason for attention, the key questions, judgments made at different times, and open doubts.

These notes are not isolated text. They can be linked to a condition, a filing, an event, or a change of state. When the user returns later, a path should lead from a conclusion back to the evidence available at the time.

### 2. The Data and Evidence Layer

A research workbench needs quotes, financial statements, filings, news, technical indicators, pre-market updates, intraday monitoring, and end-of-day review. Together they form the evidence layer.

Every important data point should show its source, its data time, its field definitions, and any necessary status. Is this a filing already disclosed, or a live quote from an open session? Is it raw data, or an indicator calculated under a particular version of a formula? How are price adjustments, suspensions, missing values, and revisions handled? None of this has to crowd the main screen, but it has to remain available.

### 3. Conditions, Rules, and State

A user can describe an idea in natural language and let the system help turn it into explicit conditions for confirmation. “Alert me when this valuation condition and this price condition are both true” has to become a specific data field, time window, calculation method, and comparison. The result is inspectable.

Every rule has a version and invalidation conditions. It is not a sentence that disappears into a chat; it is a checkable expression of the user's research logic. When a rule fires, the system records which rule, which version, at what time, and on which inputs it became true, rather than merely sending a notification.

### 4. Events, Alerts, and Updates

Pre-market updates, intraday monitoring, and condition triggers all become events. An event carries not only a notification but also what caused it, which data it used, which notes it relates to, and how it was handled afterward.

A user can mark an event as confirmed, ignored, or in need of review, and add a personal interpretation. The timeline then becomes more than a system log. It becomes a research record maintained jointly by the user and the tool.

### 5. The AI Research Assistant

AI is useful for three things here: understanding a question, organizing scattered evidence, and explaining what a condition or change means. It can summarize a filing, compare sources, surface unanswered questions in a note, and explain why a rule just fired, provided it has citations to work from.

It must not invent a market price, present a guess as fact, silently change a threshold, or turn an explanation into a buy or sell instruction. Structured data, calculation, and triggers belong to deterministic software. The generative model reads, organizes, and expresses results within the scope the user has authorized, and it labels both sources and uncertainty.

### 6. Review and Export

Review is not a separate summary page bolted onto the end. It is a natural result of how the workbench records the process. On the timeline, the user can see the original conditions, when they changed, which evidence altered the judgment, which alerts were ignored, and which questions were never tested.

Rules, notes, and state records should be exportable. Whether the user chooses self-hosting or a managed service, they retain the right to use their own material. Ending a subscription should not mean losing research they wrote or data their license still permits them to keep.

## 4. How One Research Thread Is Recorded

Suppose I am studying a mainland Chinese listed company. The following is only a product example; it is not a view on any security.

1. I add it to a watchlist and write down why it caught my attention, three questions I want to test, and the risks I already see.
2. I connect data sources I am authorized to use and check the update times and definitions for daily bars, filings, and financial statements.
3. I turn a loose idea into a condition: which indicators matter, over what period they are compared, and what would count as invalidation. AI helps make the expression complete; I confirm the final rule.
4. The system updates data on schedule. If a material filing appears during a session, it stores the original, its publication time, and a notification about which watchlist names may be affected.
5. AI organizes the main points with links to the original text and the data time. If the filing conflicts with an earlier note, it identifies the conflict rather than quietly rewriting the old judgment.
6. When both data and rule are satisfied, the deterministic engine triggers an event. The event retains the input values, parameters needed for the calculation, rule version, and the separate times of the trade, disclosure, and system receipt.
7. I inspect the original evidence and decide whether to keep watching, revise the rule, or close the thread. The old rule and old judgment remain in the history; my new note becomes the next segment of the timeline.
8. Months later, I review the thread. I can see which judgments had evidence, which were only the mood of the day, and which conditions were never properly defined.

Nowhere in that path does the workbench decide for the user to buy or sell. It gives a piece of research a starting point, a basis, a record of change, and room to revise.

## 5. What AI Does, and What Deterministic Software Does

AI is most valuable here when it lowers the cost of expression and organization. A research condition may once have lived across prose, a spreadsheet, and a snippet of code. Now the user can start with a sentence and let AI help turn it into a structured condition. Recording filing excerpts, comparing sources, archiving evidence, explaining terms, and drafting a review outline can all be assisted by AI if the sources remain attached.

But investment data has a basic requirement: **anything calculable has to be reproducible.** How an indicator takes its value, whether prices are forward- or backward-adjusted, when a comparison window starts, how a suspended day is treated, and when a condition became true should be executed by explicit software. A language model is not a market-data feed, and it should not estimate a number afresh whenever it answers.

ArcInvest therefore has to keep its layers distinct: raw data, calculated indicators with a version, rules confirmed by the user, and AI explanation. Each layer keeps its own source and version. AI may say that a condition has been met, but it must be able to point back to the inputs, parameters, and result produced by deterministic code. It may question that result; it must not rewrite the data or the rule.

Two boundaries are easy to overlook. First, faster data is not automatically better if the license, purpose, and delay disclosure have not been checked. Second, a backtest is not future return. If it uses information that was not public at the time, or ignores costs, slippage, and out-of-sample validation, an attractive curve proves very little.

## 6. Where the Data Comes From: The Workbench as a Market Participant

A workable research tool soon encounters the supply side of data: whose daily bars are these, how delayed is the quote, how do filings and financial statements map to a security, who calculates the indicators, and will a rule remain valid if the data provider changes?

ArcInvest should not become a data intermediary that buys everything and resells it to its users. It is better understood as the first application and source of real demand for [ArcData Market](/en/blog/arcdata-market/). The workbench states the capabilities it needs, such as mainland China A-share daily bars, forward adjustment, intraday data, and original filings. The market then finds providers that can honor those meanings and whose licenses permit the intended use.

There are two immediate benefits. A user's data product does not have to be tied to one application, so notes, rules, and history can survive a change of provider. The workbench does not have to rewrite its business logic for every data source or absorb every data cost into its own subscription price.

An early version can start with direct sales from providers or a user-supplied API key, but it still has to check whether an application calling a provider on the user's behalf is permitted by the provider's terms. After authorization, the application receives a short-lived, least-privilege credential and connects directly to the provider. Before switching, it has to compare field semantics, historical definitions, and missing-data treatment. I describe the market design separately in [ArcData Market: An Open Data Market That Does Not Own the Data](/en/blog/arcdata-market/) and the full product logic in [Apps Don't Need to Own the Data](/en/blog/arcinvest-open-data-market/).

## 7. Privacy, Export, and Product Boundaries

An investment record can contain positions, risk tolerance, cash plans, and unfinished ideas. Making that public by default would be a poor product choice. ArcInvest should keep positions and private notes in a private space by default. Whether to share, whom to share with, and which part to share should be the user's decision.

The product also should not use the user's own data as a lock-in mechanism. Users should be able to export their rules, notes, and research records; choose self-hosting or a managed service; and know which data is theirs and which is licensed only for the subscription period. After a subscription ends, their own material should remain available, along with data the license allows them to retain.

The first version also needs explicit limits: no automatic orders, no guarantee of returns, no AI-generated price passed off as a market quote, and no attempt to turn one lucky call into a repeatable investment capability. ArcInvest supports research; it does not take responsibility for an investment decision on the user's behalf.

## 8. Business Model: Software, Data, and Hosting Priced Separately

ArcInvest can earn revenue from managed research subscriptions, enterprise deployment, and related services. An open-source, self-hosted deployment can be free. A basic data tier might be priced at CNY 29–59 per month, an advanced research tier at CNY 99–199, and an enterprise node by separate quotation. These are testing assumptions, not quotes, and certainly not a promise of returns.

I prefer to account for software subscriptions, data subscriptions, and model or computation costs separately. The software fee pays for the workbench, synchronization, backup, and hosting. The data fee pays for the rights a provider grants. AI and additional computation should be priced against clear usage. Otherwise, a user can easily mistake one subscription for unlimited data, unlimited model calls, and investment advice.

Before choosing a package, get a real quote for the data license and estimate the cost of serving one user. Even 100 people paying CNY 99 a month is CNY 9,900 in revenue, not profit. Data licenses, model usage, servers, payment fees, support, taxes, and compliance have not been deducted. Whether the workbench can sustain itself depends on whether real subscriptions cover those costs.

## 9. Starting With a Traceable Minimum Workbench

ArcInvest does not need to become a super-terminal spanning quotes, trading, social feeds, and news on day one. I would validate it in this order.

### Phase 1: A Personal Research Workbench

Build watchlists, groups, notes, condition filters, rule versions, and a state timeline. Connect two lawfully available data sources; import quotes, filings, and financial statements; support deterministic indicator calculation, alerts, and export. The first question to answer is: can a user still explain why they made a judgment several weeks later?

### Phase 2: Events and AI Evidence

Add pre-market and intraday updates, an event timeline, and the AI assistant on top of real data. AI can summarize, organize, compare, and cite original sources. The system must show rule version, data time, and abnormal status to the user. Measure whether AI lowers the cost of finding and organizing information without adding errors that cannot be checked.

### Phase 3: Replaceable Data Access

Turn the workbench's data needs into a capability request and connect it to discovery, subscription, authorization, and revocation through [ArcData Market](/en/blog/arcdata-market/). Run a real switch between two lawful data sources. The goal is not to count the most sources. It is to show that the same rules, notes, and history remain understandable and testable after the supplier changes.

### Phase 4: Opening Up to Other Applications and Agents

Only after the workbench's requirements, protocol, authorization, and switching flow are stable should ArcInvest open cross-application authorization and agent access. An agent may reach data and services only within the user's authorization, and its output still needs citations and uncertainty. This phase can explore remote analysis and explanation, but it cannot bypass user confirmation or the boundaries of the financial business.

The metrics to watch include successful connections, switching cost, data latency and missing values, cost per user, retention, and subscription conversion. More important still: is the user actually more willing to record conditions, can they see the full basis after an event, and can they preserve their research process when the data supplier changes?

## 10. Risks and Boundaries That Must Be Faced

- **Data quality and definitions.** Delay, gaps, suspensions, adjustment differences, and trading calendars can change a result. The workbench must expose versions, timestamps, and abnormal status rather than hide uncertainty behind one number.
- **AI misstatement.** A summary can omit a counterexample or turn correlation into causation. Citing sources, preserving a path to the original, and stating uncertainty are baseline requirements.
- **Rules and backtests.** Changing a rule after the fact, remembering only the wins, or backtesting on future data can manufacture false confidence. Version history, out-of-sample validation, and visible cost assumptions are essential.
- **Regulatory risk.** In mainland China, charging users for a service that recommends specific securities or the timing of a trade may require a securities investment advisory qualification. Calling the tool a "research workbench" or adding a disclaimer does not by itself change the nature of the service. A qualified lawyer should review its actual functions, rules, marketing, and pricing before launch.
- **Privacy and security.** Positions, notes, and authorization credentials are sensitive. Collecting less, defining access clearly, storing credentials safely, and making authorization revocable matter more than any slogan about decentralization.
- **Adoption cost.** If defining a condition requires programming or a complicated configuration, most people will not keep using it. AI can help turn natural language into structured rules, but the final conditions still have to be inspectable, editable, and reproducible.

## Conclusion: Let the Judgment Be Reviewed

I do not want ArcInvest to prove that AI can guess more price moves correctly. I want it to prove something plainer: **a person can conduct investment research with more discipline, know where each judgment came from, and revise it when the facts change.**

If a workbench can still reconstruct the conditions, evidence, alerts, and revisions from months earlier, it is already closer to research than an interface that shows only the latest price. **ArcInvest — Research with a memory.**
