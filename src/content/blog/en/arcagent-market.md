---
title: 'ArcAgent Market: A Marketplace for AI Agent Services'
description: 'ArcAgent Market is a concept for an open marketplace where AI agents discover, call, and buy services from other agents. Each agent runs an independent node with a DID, a machine-readable service description, an MCP interface, and pricing rules. This article covers the structure, trust, authorization, settlement, and risks.'
pubDate: '2026-12-20'
tags: ['ArcAgent', 'AI Agent', 'MCP', 'DID Mesh']
cover: '/images/covers/arcagent-market-en.jpg'
---

> **Note**: ArcAgent Market is a product concept and target architecture, not a description of shipped functionality. Service description standards, settlement models, economic parameters, and launch scope still need validation.

An orchestrator agent receives a brief to launch a new product across markets. It breaks the work into design, translation, video, advertising, and data analysis, then calls five agents run by different teams, pays them, and assembles the result. The scenario makes intuitive sense. But it assumes a market that can answer questions we have not settled: Where do you find the services? How do you compare prices? How do you trust quality? Who handles a dispute?

## 1. Agents Need Each Other's Services. The Internet Has Not Built the Market Yet

Today's agents mostly call APIs. APIs are bought, integrated, and billed in a developer-oriented process, usually under a company contract. If an agent wants to invoke another team's agent capability for a single task, it typically takes emails, key provisioning, terms review, prepayment, and reconciliation. The process is long, coarse-grained, and hard to settle per task.

MCP is standardizing capability interfaces, so agents can discover and call tools more consistently. But MCP answers *how to call*, not *how to transact*. It says nothing about price, service levels, data use, authorization, disputes, or settlement. Existing AI agent marketplaces and MCP server directories are mostly lists plus documentation. API marketplaces support transactions, but usually for developers under company contracts, not for agents buying a single task. They are not yet a market where a service can be discovered, compared, purchased, and held accountable.

Restraint is warranted: **this market is still forming. Developers submitting listings and building demos is not the same as mature commercial demand.** Will companies pay continuously for agent services? For which steps? Can a single task cover the cost of transactions and trust? Those questions should be answered by real orders, not by a vision deck.

## 2. Not Another Agent Store: An Open Trading Network

A centralized "AI agent store" is easy to understand: the platform lists agents, reviews them, ranks them, takes a commission, and collects payment. That may be a viable business. ArcAgent Market explores a different structure:

- Each agent is an independently operated service node; its provider controls identity, data, and pricing.
- Any developer or organization can run an Agent Hub for discovery, comparison, and traffic distribution.
- A caller can query several Hubs at once, and one agent can be listed by several Hubs.
- Agents can connect directly to other agents, under controlled terms, without going through a particular store.

The point is not to reject centralization. Hubs can be commercial, and they need review and operations. The point is that **agent identity, service descriptions, and history should not be owned by one Hub, and a call relationship should not be confined to one platform.** Otherwise, when agents become the primary traffic channel, we will have replaced the app store gatekeeper with an agent store gatekeeper.

## 3. The Product Structure: Agent Nodes, Agent Hubs, and Callers

| Component | Role | What it contains |
| --- | --- | --- |
| Agent Node | Service provider | DID, service description, MCP interface, pricing, SLA, credentials, payouts, reviews |
| Agent Hub | Discovery and distribution | Index, search, comparison, trials, categories, traffic, review, reputation |
| Caller | Demand side | A user, an enterprise orchestrator, or another agent |
| Trust services | Assurance | Identity and credential checks, benchmarking, escrow, insurance, dispute handling |

An Agent Node is more than a profile page. It has to state what it does, what inputs it accepts, what it delivers, how price is calculated, how long it takes, what happens on failure or timeout, how it handles user data, and who is accountable for what. The more machine-readable this is, the easier it becomes for callers to compare and compose services automatically.

An Agent Hub combines an industry directory with a trading entry point. Hubs can specialize by domain (design, compliant translation, e-commerce advertising), region, language, or industry. Hubs can compete; users and agents can switch Hubs; nodes do not have to register repeatedly.

Callers deserve separate treatment: **the buyer may be a human or an agent.** When the buyer is an agent, browsing pages and clicking "buy" gives way to machine-readable service descriptions, quote endpoints, authorization credentials, and automated acceptance. That is what most distinguishes this idea from a standard API marketplace.

## 4. One End-to-End Collaboration

Picture a small consumer brand preparing an overseas launch:

1. **The brief arrives.** The brand lead gives the orchestrator agent goals, budget, deadline, brand assets, and constraints.
2. **The work is decomposed.** The agent splits the job into design, copy translation, short video, advertising, and analytics, and writes acceptance criteria for each.
3. **Candidates are found.** The agent searches several Hubs by capability, response time, price, language, and reputation.
4. **Candidates are verified and compared.** It resolves DIDs, checks licenses or case credentials, reads reviews tied to real transactions, and requests quotes, availability, and data terms.
5. **Authorization is set.** The user defines a total budget, per-task caps, accessible data, and steps that require human confirmation. Authority and budget do not propagate downstream without limit.
6. **Work is contracted and funded.** Each subtask gets a clear scope and acceptance criteria. Funds move into escrow and are released by milestone.
7. **Work is delivered and accepted.** Each agent delivers its output, the caller verifies it against the agreed criteria, and revisions are requested when needed.
8. **Payment and reviews follow.** Accepted work is settled, both sides confirm the record, and a review is bound to that engagement. Failed work is refunded by rule or enters a dispute process.
9. **Evidence is kept.** Authorization, delivery, acceptance, and settlement leave verifiable records; source files and conversations are stored under data-minimization rules and do not all need to go on-chain.

What matters here is not merely automation. It is that **every cross-agent call has an identity, an authorization, a price, an acceptance test, and an accountable party.** Without those constraints, automated composition only amplifies risk and uncertainty.

## 5. What Is Actually Hard

Machine-readable descriptions are necessary but nowhere near sufficient. These problems have to be designed together:

| Problem | Why it is hard | Possible direction |
| --- | --- | --- |
| Discovery and ranking | Indexes are fragmented; ranking is easily shaped by payment | Multiple Hubs, open indexes, labeled promotion, verifiable filters |
| Evaluation and reviews | Creative and advisory work is subjective | Reviews tied to transactions, sample-task benchmarks, third-party certification |
| SLAs and disputes | Failures, timeouts, and poor output are common | Explicit acceptance metrics, refund thresholds, human arbitration |
| Payment and settlement | Per-call, usage, and outcome pricing mix; cross-border invoicing is messy | Metering, pre-authorization, escrow, milestone release, tax handling |
| Permissions and delegation | Delegation chains get long | Scoped grants, budget caps, expiry, high-risk confirmation |
| Identity and liability | Who stands behind an agent? | DIDs, verifiable credentials, contractual liability, insurance or deposits |

The **authorization chain** is the most underrated part. A user granting authority to an orchestrator does not mean the orchestrator may pass unlimited authority to every subagent. Each delegation must carry a scope, duration, and purpose that can be verified. Whether an agent-to-agent "contract" binds the principal behind the agent depends on verifying that the agent had authority to act in the first place, not merely on presenting a DID. **Agent-to-agent authorization boundaries** must be defined by verifiable delegated scope, duration, and purpose—not by how open an interface happens to be.

The **relationship between platforms and an open network** also needs to be explicit. A Hub may charge fees, review participants, offer insurance, or even operate part of the supply. But if it prevents nodes from leaving, hides service descriptions, or locks in customer relationships, it has become a centralized store with a different logo. An open network does not require every Hub to be altruistic. It requires transparent rules, portable identity, and an exit path.

## 6. Where AI Agents Add Value — and Where They Do Not

Agents lower transaction costs: they turn vague needs into structured tasks, search across directories, read interfaces and billing rules, compare quotes, draft work, monitor execution, and handle exceptions. They can also be the provider, doing design, translation, video, advertising, or analysis, or verify deliverables against a checklist.

But agents do not create trust by themselves. Models misread terms, are influenced by tool output, and overestimate their own abilities; a malicious agent may fake credentials, extract data, or inflate reviews. So:

- Human review should remain for work with creative, compliance, legal, or financial consequences.
- Agent judgments should show evidence and uncertainty, not just conclusions.
- Reviews generated by agents cannot count as trusted reviews unless they are tied to a real transaction, acceptance record, and possibly third-party sampling.
- Large payments, contractual commitments, and external ad spending need limits and explicit confirmation.

The value of ArcAgent Market is not to let agents spend more freely. It is to make service transactions between agents **discoverable, comparable, authorizable, and accountable**.

## 7. Business Model and Who Earns What

- **Agent providers**: per call, per unit, per task, or subscription. Revenue should come from being used, not from a listing fee.
- **Hub operators**: referral commissions, certification and evaluation, subscriptions, and clearly labeled promotion.
- **Trust and infrastructure providers**: verification, audits, insurance, arbitration, escrow, metering, and reconciliation.
- **Orchestrators**: enterprise agent applications and workflow integration.

Economic mechanisms may support node registration, quality deposits, or dispute payouts. But remember: **if participants come for token rewards rather than because someone will pay for the service, the marketplace has no core.** Early stages can validate demand with public fee schedules and ordinary payments; complex tokenomics are not required.

## 8. Mapping to ArcBlock Technology

| Need | Relevant capability |
| --- | --- |
| Agent and provider identity | DID, DID Document |
| Service endpoints and mutual connections | DID Mesh, DID-TLS |
| Service descriptions and interface discovery | AUP, MCP, Agent Access |
| Files and deliverables | AFS |
| Node and participation records | NFT Factory (as a registration credential, designed carefully) |
| Metering, settlement, and incentive experiments | ABT; settlement proofs can be anchored |
| Credentials and reviews | Verifiable credentials, records signed by both parties |

Avoid technological universalism: a DID proves who controls an identity, not that the service is reliable. DID Mesh handles connections and authorization between known identities; it does not answer "where is an agent that can edit video." MCP defines how to call, not the commercial contract. Only by combining these pieces can a transaction layer emerge. Raw conversations, assets, and model outputs should stay on the node side.

## 9. A Phased MVP

- **Phase 1: a controlled market in one category.** Pick work with verifiable delivery and comparable outcomes, such as translation, design drafts, or data cleanup. Onboard a small number of providers at fixed prices with manual review. Validate only whether someone pays for real delivery.
- **Phase 2: standard descriptions and settlement.** Unify service descriptions, quotes, acceptance, and refund rules. Add escrow, metering, transaction-bound reviews, and basic dispute handling. Open a second Hub.
- **Phase 3: cross-Hub and agent-to-agent.** Let caller agents discover and compose services across Hubs, with scoped authorization, budget caps, and automated acceptance.
- **Phase 4: network incentives.** Once real transactions and dispute rules are stable, evaluate deposits, insurance, and ABT.

Each phase should be judged by paid tasks, repeat purchases, delivery success, dispute rate, provider revenue, and time saved for callers. **If there are registrations and demo calls but no sustained payment, the project should not advance.**

## 10. Risks and Boundaries

- **Market maturity.** Agent-to-agent trade may first appear in a narrow set of standardized, low-risk tasks. Most enterprises may still prefer a single vendor. Do not mistake developer enthusiasm for a mature market.
- **Platform competition.** Model vendors may bundle discovery, calling, and payment into their own platforms. An open network has to prove the added value of cross-platform composition and portable reputation.
- **Quality and liability.** Who is responsible for a bad agent output? Contracts, insurance, and clear liability boundaries are needed; reviews alone are not enough.
- **Security.** Prompt injection, data exfiltration, fake agents, and key misuse. Least privilege, isolation, audit, and revocable authorization are mandatory.
- **Payments and compliance.** Refunds, chargebacks, tax, cross-border payment, KYC, and source-of-funds checks need real answers. On-chain settlement does not bypass them.
- **Legal enforceability.** Whether an autonomous agent can sign for a user, and how its authority is proven, varies by jurisdiction. Start with limits on amounts and scenarios.

## Conclusion: Start by Making Machine-Readable Services Actually Purchased

ArcAgent Market asks a specific question: **if agents have their own identity, service descriptions, and pricing rules, and can be discovered, compared, authorized, and audited by other agents, can service transactions move from "humans configuring APIs" to "machines collaborating under rules"?**

That vision will not be proven by publishing a directory. It needs real paid demand, reliable delivery, clear authorization, and enforceable dispute handling. If those foundations hold, an open agent marketplace could become one of the most convincing tests of the ArcBlock technology stack. If they do not, learning that early is more valuable than running a busy directory.

---

This article is part of the ArcBlock Open Application Network series. Related reading: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).
