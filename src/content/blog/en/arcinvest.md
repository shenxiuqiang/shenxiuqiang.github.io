---
title: 'ArcInvest: A Traceable AI Investment Research Workbench'
description: 'ArcInvest is a self-deployable, long-lived AI investment research workbench: not an “AI stock picker” promising returns, but a traceable record of watchlists, conditions, evidence, alerts, and reviews. The software is sold by major version, with data and optional services subscribed separately.'
pubDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 15
tags: ['ArcInvest', 'AI Agent', 'Investment Research', 'ARC']
cover: '/images/covers/arcinvest-en.jpg'
---

> **A note on the concept**: ArcInvest is a working name and remains at the product-concept stage. This article describes a target product and architecture; it does not claim that these features already exist, and it is not investment advice. AI output cannot replace market data, the original filing, or deterministic calculation. Any function involving securities investment advice, data licensing, or privacy should be professionally reviewed before launch.

If a product's main selling point is “AI picks stocks and tells you when to buy and sell,” two questions deserve to be asked first. Can the judgment be reviewed? And what qualification is required to provide that kind of advice?

AI can certainly contribute to investment research. It can summarize filings, organize evidence, explain indicators, and help a user turn a vague idea into explicit conditions. But packaging “which security to buy and when” as model output is both hard to prove as a repeatable process and potentially close to the boundary of regulated securities investment advice.

This is not a hypothetical concern. In the [Shenzhen Securities Regulatory Bureau's 2023 investor-protection case compilation](https://www.csrc.gov.cn/shenzhen/c105615/c7462141/content.shtml), a company packaged stock-selection services as software charged by monthly or annual subscription. Without a securities investment advisory qualification, it provided recommendations about specific securities and the timing of trades. Its activity was found to be illegal securities investment advice. Neither the software label nor the subscription fee changed the nature of the business.

I would therefore begin somewhere more basic and more durable: **give the user a research workbench they actually own.**

That is the positioning I write for ArcInvest: **Your Data. Your Rules. Your Investment Workspace.**

## 1. Step Back From the “AI Stock Picker”: Get the Research Process Right First

My first instinct was to let AI pick stocks and monitor buy and sell points, then charge for data subscriptions. The need is real, but the product means something very different depending on which promise sits at the center. If the core promise is prediction, users keep asking for the next signal. If the core capability is recording research, users stay for their own rules, evidence, workflow, and history.

Looking again at an existing investment workbench, I found that its most valuable part was not a particular buy or sell zone. It was the workflow that organized scattered market information into something a user could verify:

- Watchlists and stage labels let a user follow a small set of names over time.
- An item-by-item technical check makes a conclusion reviewable.
- States such as “approaching” and “confirmed” reduce the need to stare at the same chart every day.
- News and high-impact news filters reduce information overload.
- Intraday monitoring and pre-market batch updates turn routine tracking into repeatable tasks.

What is worth preserving is the logic underneath: **turn the judgment process into traceable conditions, states, evidence, and events.** A user can see why a state changed, which conditions remain unmet, and how current the data is. Even a wrong judgment has material for review instead of leaving only an AI conclusion.

That is the line between ArcInvest and an “AI stock picker.” ArcInvest does not promise returns, make the trading decision for the user, or treat an AI-generated price as market data. A stock picker has to prove exactly the things that are hardest to prove.

## 2. Why Serve One Person First: Single-User Value Does Not Wait for a Network

Decentralized applications often have to wait for network effects. If sellers do not come, buyers do not come, and the service has no value. An investment research workbench has a different advantage: **it can be useful when only one person uses it.**

A user can run the workbench on their own computer or server, build watchlists, write research notes, set observation conditions, receive alerts, and preserve changes of state and reviews. Those functions still work with no other users. A data market adds choice on top of that loop when the user does not want to be tied to one market-data provider, or when an application wants to connect to more lawful sources. That is when discovery, adaptation, authorization, and switching become necessary.

This determines the order of work. It is not a matter of drawing a large open network and finding users to fill it. First make one person's research process work. Then grow data interfaces and protocols out of their real needs. I discuss the wider system in [Apps Don't Need to Own the Data](/en/blog/arcinvest-open-data-market/); this article is only about the ArcInvest workbench.

## 3. Four Layers: Workbench, Rule Engine, Data Services, and Open Protocol

ArcInvest can be understood in four layers, each closer to external infrastructure than the one before it.

1. **The personal investment workbench.** Watchlists, research notes, observation conditions, event alerts, review, and export. Users can deploy it privately and keep using the version they purchased.
2. **AI and the rule engine.** Filing summaries, indicator explanations, condition evaluation, evidence citations, and historical validation. AI handles understanding and explanation; deterministic software handles calculation and triggers.
3. **Subscription data and computation services.** Market data, financial statements, filings, news, indicator calculation, and scheduled updates. These can come from different providers under defined subscription rights.
4. **Independent nodes and an open protocol.** Node identity, service discovery, authorization, subscription credentials, data portability, and agent calls.

The first two layers are the product a user touches every day. The third is the paid service foundation. The fourth need not exist in the first release, but it decides whether the workbench can grow into a replaceable data network later.

## 4. What to Keep in the Current Workbench, and What to Add

The existing capabilities are a useful starting point. The next step should not be more charts for their own sake. It should make the research **inspectable, reproducible, and portable**.

![Current ArcInvest workbench screenshot: watchlist, current positions, technical-condition checks, news and update controls, and an intraday T-trade reference](/images/posts/arcinvest/workbench-example.webp)

> Above: an example of the current investment-workbench interface, showing the watchlist, current positions, technical-condition checks, news and update controls, and an intraday T-trade reference. The securities, prices, and positions in the screenshot illustrate the interface only; they are not a recommendation or investment advice.

| Existing capability | Product value | What to add next |
| --- | --- | --- |
| Watchlists and stage labels | Identify names worth tracking | Custom pools, groups, and filters |
| Item-by-item technical checks | Make conclusions reviewable | Show indicator source, calculation time, and invalidation conditions |
| States such as “approaching” and “confirmed” | Avoid looking at the same chart daily | State-change history and alert deduplication |
| News and high-impact news | Reduce information overload | Source links, event time, relevance, and uncertainty |
| Intraday monitoring | Follow changes during the session | Data-delay notices and user-defined thresholds |
| Pre-market batch updates | Reduce daily manual work | Job status, retries, and update logs |

The point is not that the product needs a few more indicators. **Its value depends on whether every indicator and alert leads back to its source, rule, and time.** A state change with no recorded cause forces the user to guess next time. An alert with no deduplication soon becomes noise.

## 5. AI and Deterministic Software: Facts, Explanation, and Judgment Must Stay Separate

AI is best at three jobs here: understanding the user's language, organizing scattered evidence, and explaining a condition or result. It can help turn “I want to track a case where a valuation condition and a price condition become true together” into candidate conditions. It can summarize filings, compare sources, point out a conflict with an old note, and explain why a rule fired within the scope the user authorized.

But investment data imposes one basic requirement: **anything calculable must be reproducible.** Market fields, financial-statement values, adjustment methods, indicator parameters, trading calendars, suspension handling, update times, and condition triggers should be read and calculated by deterministic software. AI must not generate a price, a financial number, or a real-time quote on the fly, or turn a guess into a fact without a citation.

ArcInvest therefore keeps several layers apart: raw data and its source; indicators calculated under a particular version; conditions and rules confirmed by the user; and AI-generated summaries and explanations. Each layer keeps its own time and version. AI may say that a rule is satisfied, but it must be able to point back to the inputs, parameters, and result that produced it. It may question a result; it must not quietly rewrite the data or the threshold.

Historical validation follows the same requirement. If a backtest uses information not public at the time, or ignores costs, slippage, and out-of-sample performance, a beautiful curve proves little. Model output and backtest results should never be packaged as a guarantee of future returns.

## 6. How One Research Record Takes Shape

Suppose I am studying a mainland Chinese listed company. The following is a product example, not a view on any security.

1. I add it to a watchlist and write down why it caught my attention, the questions I want to test, the known risks, and the initial stage label.
2. I connect data sources I am authorized to use and check the update times and definitions for daily bars, filings, and financial statements.
3. I turn a vague idea into a condition: which indicators matter, how they are compared, and what would count as invalidation. AI helps complete the expression; I confirm the final rule.
4. The system updates data on schedule. If a material filing appears during a session, it stores the original and publication time and notes which watchlist names may be affected.
5. AI summarizes the key points with a link to the original and the data time. If the filing conflicts with an earlier note, it identifies the conflict rather than quietly rewriting the old judgment.
6. When data and rule are both satisfied, deterministic software triggers an event and records the input values, parameters, rule version, and the separate times of the trade, disclosure, and system receipt.
7. I inspect the original evidence and decide whether to keep watching, revise the rule, or end the thread. The old rule and old judgment remain in the history; the new note becomes the next segment of the timeline.

That sequence is more than viewing a result. The user is accumulating a research record they can return to later. Weekly usage, data quality, alert quality, and actual willingness to pay are more honest measures of success than a “prediction hit rate.”

## 7. Rules Can Be Shared, but a Rules Market Is Not Regulatory Arbitrage

A future workbench could support collaboration around rules, but I would first separate three very different things:

| Asset | How it could be offered | Product boundary |
| --- | --- | --- |
| Open-source rule templates | Users read, modify, verify, and run them themselves | A template is not a promise of returns; its author must explain its limits |
| Paid calculation services | An operator provides continuous computation, data access, and maintenance | Priced as a service and resource, without automatically becoming investment advice |
| Regulated investment advice | A qualified local entity provides specific security selection or timing recommendations | Requires the relevant qualification and carries suitability, disclosure, record-keeping, and complaint duties |

A rules marketplace is not a way around regulation. Even if a third party publishes a strategy and a user subscribes independently, the platform's actual service and responsibility still have to be assessed. Calling it a “tool,” a “data interface,” or a “strategy template” does not automatically change the nature of the business. If the advice route is pursued, the work needs to be done lawfully with a qualified institution, with clearly assigned responsibilities rather than a rented license.

## 8. Users Own the Workbench: Buy the Software, Subscribe to Data and Services

I would rather make user-deployed software the main product than operate a hosted SaaS for every user indefinitely. But one correction matters: self-deployment reduces my opportunity to touch user data; it does not solve piracy. Software runs on a machine the user controls, so a license check can be bypassed. The better fit for ArcInvest is to let users buy software they can keep using, then pay for continually updated data and services.

The three sales models carry different responsibilities and concerns:

| Sales model | What the provider mainly carries | What the user mainly worries about |
| --- | --- | --- |
| Hosted SaaS | Servers, accounts, backups, operations, continuous availability | Positions, strategies, and research records held by the provider |
| Traditional client license | Installer, compatibility, license checks, updates | Dependence on the vendor's license server; whether it still works after shutdown |
| Self-deployment + optional subscription | Installation and upgrades, documentation, compatibility, data services | Maintaining the device, backups, and recovery |

Self-deployment is not free of maintenance. It shifts the provider away from holding every user's data and keeping it online toward delivering reliable software and replaceable services. That trade is attractive to people who are willing to deploy it themselves and care about investment privacy. Those who do not want the maintenance burden can still use third-party hosting.

I would split ArcInvest into three parts:

- **Local workbench.** Watchlists, observation rules, research notes, history, and local computation. Sell it by major version, with a clearly stated period of updates and support. Once purchased, it remains usable; when a subscription ends, the user can still export their material.
- **Data market.** Users subscribe to data products such as daily bars, intraday quotes, and filings, or connect accounts they already have. The application relies only on standard interfaces and can change provider. I may operate the market or offer data products, but only with the required licenses.
- **Optional services.** Cross-device sync, remote alerts, hosted computation, and AI summaries. Before a service is enabled, say what data leaves the device, who receives it, and how long it is retained.

Watchlists, observation rules, research notes, and history should be exportable. Sensitive information such as positions should be private by default, not broadcast. The first version does not need compulsory NFTs, ABTs, or on-chain records; ordinary software and open interfaces can first validate identity, authorization, and export.

## 9. Self-Deployment Is Not Piracy Proof, and Not Replaceability

Copying an installer does not give the user continuously updated data, a supplier's license, or hosting service. Even so, paid data may still be forwarded in violation of terms. Supplier licenses, access credentials, quotas, and anomaly monitoring can reduce the risk; they are not perfect anti-piracy. Relying on client-side cracking protection is less valuable than placing the product's value in ongoing service.

The value of decentralization should land in replaceability. If a user deploys the software but can only buy data from me and must connect to my license server to launch it, that is just SaaS installed on the user's computer. A stronger test is: **after the platform's service is disconnected, a purchased workbench still opens; the user can export rules and records; switching to a compatible data supplier does not require rewriting the application.**

Validate these three things first, then decide whether the software is sold closed-source, with an open core, or fully open source. If third-party adapters and an application ecosystem matter more, open interface specifications and SDKs are more valuable than stronger client-side copy protection. This also does not erase the regulatory boundary: selling the software rather than a subscription, or splitting the fee into a data plan, does not remove requirements for functions that recommend specific securities or timing.

## 10. Business Model: Local Software, Data Subscriptions, and Optional Services Priced Separately

Prices are still assumptions for testing willingness to pay. They are not market quotations and do not yet include a specific data-license cost.

| Item or service | Test pricing | Main entitlement |
| --- | --- | --- |
| Local workbench | Purchase by major version, with a defined update and support period | Watchlists, observation rules, notes, history, and local calculation; remains usable after purchase |
| Basic data subscription | CNY 29–59/month | Licensed updates to daily bars, financial statements, and filings |
| Advanced research subscription | CNY 99–199/month | More data, research summaries, historical computation, and alerts |
| Optional services | Per-service subscription or separate quote | Cross-device sync, remote alerts, hosted computation, AI summaries, and similar services |
| Team or enterprise node | Separate quote | Team collaboration, private deployment, data access, and computing resources |

If a user brings their own data API, the workbench can still charge for hosting, computation, notifications, and AI usage. That preserves openness without depending entirely on the margin between bought and sold data.

At CNY 99 a month, 100 paying users represent CNY 9,900 in monthly revenue, and 1,000 represent CNY 99,000. Neither is profit. Data licenses, model usage, servers, payment fees, support, taxes, and compliance still have to be deducted. Get real licensing quotes before setting a package price. Otherwise, every new subscriber may just enlarge the loss.

## 11. Technical Structure: Prove the Loop With a Modular Monolith

The first version does not need to be split into a dozen services. It can use Next.js, React, TypeScript, Node.js, and the existing dark interface as a modular monolith.

| Module | First version |
| --- | --- |
| Workbench | Next.js, React, TypeScript; watchlists, rules, notes, and state timeline |
| Data access | Provider Adapter that normalizes formats and authorization tags across suppliers |
| Indicator engine | TypeScript calculations with versioned indicators and traceable input sources |
| Job scheduling and storage | Node.js Worker for scheduled updates, retries, idempotency, and logs; SQLite for a single node, PostgreSQL when multi-user hosting requires it |
| AI assistant | Reads only authorized data, cites sources, returns structured output, and states uncertainty |
| Subscription system | Plans, expiry, quotas, authorization scope, and usage statistics |
| Decentralized extension | Node identity, service directory, authorization, export, and an MCP interface |

Data should move through an inspectable chain: authorized source → normalized data and timestamps → indicator and condition calculation → AI research assistance → personal workbench and alerts → versioned history of triggers and state changes. AI is an explanation layer in this chain, not a source of fact.

Adjustments, suspensions, trading calendars, data delays, missing values, and the mixing of intraday and closing data all need explicit handling. Without that, a better model is only producing a more fluent explanation of a wrong or unlicensed input.

## 12. MVP: Validate One Person's Continued Use

The first version is not a strategy trading marketplace, automatic trading, or on-chain settlement. It is one complete loop:

1. **Define the boundary.** Decide the target market, licensed data scope, and permitted features. Resolve securities advisory, privacy, and licensing questions first.
2. **Build the self-deployable workbench.** Watchlists, data updates, user-defined observation conditions, event records, research notes, and export. Define the license model for purchase by major version and the included update and support period; confirm that it still opens and exports after the vendor service is disconnected.
3. **Add AI research.** Summaries of filings and news, indicator explanations, source citations, and data-anomaly notices, with fact clearly separated from conjecture.
4. **Validate software purchases and data subscriptions.** Invite a small group to use it and observe weekly usage, data cost, alert quality, and actual willingness to pay for the software, ongoing data, and optional services rather than registration counts alone.
5. **Open the network later.** Once the local workbench and replaceable data subscriptions have stable demand, add service discovery, third-party data nodes, and agent calls.

Metrics include weekly usage, data and model cost per user, whether alerts can be trusted, software purchase conversion, subscription conversion, and retention. The thing to establish is whether users will buy and keep using the software, pay for updates and computation, and keep their research process when the data provider changes.

## 13. Boundaries and Risks

- **Regulatory risk.** In mainland China, charging users for a service that recommends specific securities or the timing of a purchase or sale may require a securities investment advisory qualification. Calling the fee a “data subscription” or adding a disclaimer does not automatically change the nature of the service. A qualified lawyer should review the actual functions, rule logic, marketing, pricing, and third-party strategy arrangements before launch.
- **Data and licensing risk.** A personal API membership is not a resale license. Display, caching, historical storage, derived indicators, and AI processing may all have separate conditions for market data, financial statements, and filings. I cover the licensing and market mechanism in [ArcData Market](/en/blog/arcdata-market/).
- **AI misstatement risk.** A summary can omit a counterexample; an explanation can turn correlation into causation. Original citations, visible timestamps and uncertainty, and a path back to the source are baseline requirements.
- **Rules and backtest risk.** Users may change a rule in hindsight, remember only the successes, or test a strategy with future data. Version history, out-of-sample validation, and cost assumptions should be visible.
- **Software licensing and maintenance cost.** Self-deployment cannot prevent an installer from being copied or a license check from being bypassed, and the user must maintain the device, backups, and recovery. The business value should sit in ongoing data, authorization, and services, with third-party hosting kept as an option.
- **Adoption and privacy risk.** If recording a condition requires programming, most people will not keep using it. If positions, notes, and credentials lack clear least-privilege access, users will not put important research into the product.

## Conclusion: The Moat Is Not Prediction, but Sustainable Research

I do not want ArcInvest to prove that AI can guess more price moves correctly. I want it to prove something plainer: **a person can conduct investment research with more discipline, know where each judgment came from, and revise it when the facts change.**

The capability worth building is not a model that claims to predict the future. It is reliable data supply, a verifiable research process, a workflow that keeps running, and a research space the user controls. Traditional market software sells a terminal and an information gateway. ArcInvest aims to sell software that can be kept, then charge for continuously updated data and optional services while the user owns the workbench.

**ArcInvest — Your Data. Your Rules. Your Investment Workspace.**
