---
title: 'ArcSplit: Automated Revenue Sharing'
description: 'ArcSplit is a concept for automated revenue sharing: when a DAO, open-source project, or independent app earns revenue, it is distributed across developers, design, content, growth, community, service providers, Hubs, and infrastructure using fixed shares, task contribution, transaction contribution, promotion results, contribution points, milestones, or a mix. It supports periodic settlement, nested team splits, conditional triggers, weight reviews, and freezes, disputes, and appeals.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcSplit', 'Revenue Sharing', 'Incentives']
cover: '/images/covers/arcsplit-en.jpg'
---

> **Note**: ArcSplit is a product concept and target architecture, still at the idea stage and not yet released. The features, algorithms, percentages, and settlement methods described here are goals, not existing functionality; protocols, economic parameters, and launch scope still need validation.

A decentralized app is run by ten people: core developers, design, content, growth, community, service providers, a Hub operator, and infrastructure. One month, the app earns 10,000 USDC.

The money arrives, and the questions begin. Development says the features are all theirs. Growth says the users came through them. Service providers say they delivered the orders. A split agreed in one meeting leaves someone feeling shortchanged three months later; renegotiating every payment is unbearable.

## 1. Revenue Rules Are an Invisible Institution

A traditional company distributes through salaries and bonuses; a DAO has no compensation department, but it still needs a public answer: this month's revenue — why is it split this way?

The problem is not unique to DAOs. An independent app, an open-source project, or a service network stitched together from small teams faces the same situation. The difference is that a company can let management decide, while a DAO has to run on rules — rules that are verifiable, explainable, and adjustable.

ArcSplit aims to turn "distribution" from a negotiation at a meeting into an institution that keeps running: **when revenue comes in, compute who is owed what under rules agreed in advance, and be able to explain why.**

## 2. Define Roles Before Percentages

The first step is not a percentage but a role boundary. Common roles include core development and infrastructure; product design and content; marketing and community; service providers and Hubs; and coordination and administration (scheduling, finance, dispute handling).

Roles must be specific. A clause like "community operations 10%" cannot be executed at closing unless it says whether that means content, support, or events. Each role needs an owner, a boundary, and checkable outputs.

## 3. Seven Distribution Algorithms

| Algorithm | Where it fits | Main risk |
| --- | --- | --- |
| Fixed shares | Long-term maintenance, operating budgets | Rigid over time, drifts from current contribution |
| Task contribution | Development, design, documentation | Arguments over what a task is and whether it was accepted |
| Transaction contribution | Merchants, service providers, channels | Attribution and refund disputes |
| Promotion results | User growth, marketing | Fake traffic, double counting, attribution windows |
| Contribution points | Long-term community contribution | Point inflation and gaming |
| Milestones | Product development and delivery | Subjective milestone boundaries, slippage |
| Hybrid | Multi-role apps | Complexity that demands an explanation layer |

None of these is intrinsically better. **Choosing an algorithm is choosing who carries the uncertainty.** Fixed shares reduce negotiation cost but expose contributors to revenue swings; transaction-based shares are fairer but push the attribution problem into the rules. ArcSplit should make that choice visible instead of defaulting to some "standard split."

## 4. Example: A Monthly Split of 10,000 USDC

The rules below are illustrative only, used to show how the tool calculates. They are not a project's actual revenue or a commitment; any proportions must be set and published by the team itself:

| Role | Share | Amount (illustrative) |
| --- | --- | --- |
| Development and maintenance | 35% | 3,500 USDC |
| Content and creation | 20% | 2,000 USDC |
| Promotion and acquisition | 15% | 1,500 USDC |
| Hub operations | 10% | 1,000 USDC |
| Community contribution rewards | 10% | 1,000 USDC |
| DAO reserve | 10% | 1,000 USDC |

Beyond the percentages, the calculation itself has to be explained: where the 10,000 USDC came from, whether unpaid costs and reserves are deducted first, who within each role gets paid, and on what data.

## 5. Core Features

1. **Modeling the plan.** Define roles, shares, algorithms, and exceptions while keeping version history; changes need logging and authorization.
2. **Periodic settlement and nested splits.** Settle daily, weekly, monthly, or quarterly; a role can be split further by member or sub-team.
3. **Conditional triggers.** Automatic distribution when revenue crosses a threshold, weight adjustments after repeated goal achievement, final release at project close; triggers must be readable and pausable.
4. **Weight reviews.** Re-evaluate weights periodically and let members propose adjustments with the discussion on record, so rules do not become something nobody reads again.
5. **Freezes, disputes, and appeals.** Freeze only the disputed portion without blocking everyone else's settlement; provide evidence, review, and appeal paths, and record the outcome.
6. **Verifiable records.** Each payout traces back to income source, rule version, contribution data, and approval; external reports can be generated where needed.
7. **Calculation separated from custody.** ArcSplit computes who is owed what; funds are held and moved by the treasury or multisig, so changing a rule does not equal controlling the money.

## 6. One Full Cycle

1. **Confirm revenue.** The treasury or finance system marks distributable revenue and deductions for the period.
2. **Apply the rules.** Compute under the current plan; if revenue is below expectations, the rules decide whether to scale down or defer.
3. **Produce the breakdown.** Each person's amount due, the basis for it, and the data sources, item by item.
4. **Confirm at the node.** Role owners confirm members and nested splits; members may object within the window.
5. **Disputes and payment.** Disputed amounts are frozen for review while the rest is paid as usual, executed by the treasury or multisig.
6. **Review the cycle.** Check weights, data definitions, and outcomes; any change for the next period needs authorization.

One easily overlooked detail: **the settlement window matters more than calculation precision.** If members see the breakdown only after payment, even an accurate algorithm produces resentment.

## 7. Composition With Other Tools

- [ArcContribution](/en/blog/arccontribution/) supplies task, contribution, and evaluation data; ArcSplit must define exactly which data "task contribution" reads, otherwise the algorithm is just a new name.
- [ArcTreasury](/en/blog/arctreasury/) handles accounts, approvals, and payments; ArcSplit handles the rules. Keeping them apart makes auditing possible.
- [ArcWork](/en/blog/arcwork/) task and contract records can supplement fixed shares, particularly for cross-organization services and project delivery.

ArcSplit can also stand alone. Many independent apps do not want a full DAO, but they still need a trustworthy way to share revenue. **The more directly revenue lands in a contract or account, the more the project needs a tool that can explain the split.**

## 8. What AI Can Do

AI fits three jobs: explanation — translating rules and data into "why you received this amount"; simulation — showing how changing a percentage affects next period's revenue; anomaly detection — a role's weight persistently diverging from its contribution record, or the same transactions counted twice.

AI should not set weights. Contribution evaluation involves human judgment and organizational power relationships; handing weights to a model makes existing biases easy to lock in. A better division of labor: AI provides evidence and projections, people decide, and the rules keep a record.

## 9. Business Value and Risks

Commercially, ArcSplit could become foundational infrastructure: pricing by active roles, settlement runs, or volume managed; offering rule templates, audits, and dispute assistance to independent apps and open-source projects. Its value is not inventing a new token but making "splitting the money" predictable.

The risks are concrete too:

- **Unreliable input data.** "Promotion results" invites fake traffic, "contribution points" invites gaming. Data sources must be bounded, caps set, and spot checks allowed.
- **Opaque algorithms.** The more complex the rule, the more explanation matters; otherwise members can only trust or leave.
- **Irreversible automation.** Wrong payouts, bad addresses, or tampered weights cause losses; pause switches, caps, and clawback procedures are required.
- **Revenue volatility and law.** Automated distribution is not stable income; do not promise future revenue. A split may constitute wages, fees, or a profit share, with contract, personal income tax, and accounting implications.
- **Governance and contracts.** Who may change the rules, and how long does it take? Without answers, automation only accelerates conflict. On-chain rules are not automatically correct; upgrade and emergency procedures must be designed in advance.

## 10. A Minimal Viable Start

Do not build a general engine for seven algorithms first. The MVP can be one app, one team, one hybrid plan (80% fixed shares, 20% task contribution), a monthly settlement cycle, and manual review with an objection window.

Run it for one real month: revenue comes in, the breakdown is computed and published, objections are collected, and payment follows human confirmation. The questions are specific: do members understand why they got what they got? Are objections actually resolved? Next period, are enough people still willing to stay and keep doing the work? If not, no sophisticated algorithm will solve distribution.

ArcSplit is not trying to replace negotiation with code. It wants the result of negotiation to be executable, checkable, and correctable. **How the money is split determines who stays to do the work.**

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
