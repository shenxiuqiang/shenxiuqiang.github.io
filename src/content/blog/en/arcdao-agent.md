---
title: 'ArcDAO Agent: An AI Operations Assistant for DAOs'
description: 'ArcDAO Agent is a concept for an AI operations assistant that each DAO controls: a permissioned, auditable agent reads authorized proposals, tasks, finances, and contribution data, answers questions, and prepares action drafts, while fund transfers, rule changes, and member sanctions still require authorization and human approval. This article covers the permission model, typical workflow, and boundaries.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcDAO Agent', 'AI Agent', 'MCP']
cover: '/images/covers/arcdao-agent-en.jpg'
---

> **Note**: ArcDAO Agent is a product concept and target architecture. It is still at the idea stage and has not been launched. The agent capabilities, permission model, tool interfaces, and operating workflow described here are target assumptions, not existing products; the specific protocols, economic parameters, and implementation still need validation.

Monday morning. An operations member of a DAO opens five tabs: which proposals are pending in the governance tool, which tasks are unclaimed in the work platform, how much was spent last month on the finance page, who delivered what in the contribution records, and which dependencies have new security advisories in the component catalog. Then the member starts answering the same questions in chat: Where is this proposal now? Why has this reward not been paid? If that person is away, the information is scattered across tools and nobody can give a complete answer.

This work does not always require creative judgment, but it does require sustained attention, retrieval, and organization. AI is well suited to that part. A centralized DAO assistant that connects many organizations to their proposals, finances, and member data, however, would recreate platform power and privacy risk. That is the starting point for ArcDAO Agent in [The DAO Tooling Ecosystem](/en/blog/dao-tooling/): **each DAO can own its own agent, with data permissions, tool access, and audit records controlled by the DAO.**

## 1. Why each DAO needs its own agent

A DAO’s proposals, tasks, finances, and contribution records belong to the organization, and access is differentiated: an ordinary member sees summaries, a finance member sees details, and an external contributor sees only what relates to them. If the agent is provided centrally by a platform, the organization cannot easily explain where its data goes or switch providers without losing its context.

A better target shape is for the agent to be a controlled member of the DAO, with its own identity, accessible data scope, callable tools, operational logs, and a stop switch. It can be deployed by the DAO or hosted by a provider, but the authorization policy must be set by the DAO. The agent connects to tools through standard interfaces such as MCP rather than shared passwords or browser clicks. Connecting an interface does not open access automatically; the DAO still grants permissions item by item.

## 2. What it can read and answer

Within its authorization, the agent can read the organization profile, rules, proposals, tasks, financial records, contribution data, and the public asset catalog, and answer questions such as:

- Which proposals are pending, and which are close to their deadlines?
- Which tasks were unclaimed this month, and which have been accepted but not paid?
- Which contributors qualify for rewards under the rules, and on what basis?
- How has the treasury been used in recent months, and are there unusual expenses?
- Which projects depend on components with security risks, or are rebuilding functionality that already exists?

Two limits belong in the design. First, **answers must follow the requester’s permissions**: a member should not be able to see data through the agent that they cannot see directly. Answers should include sources, versions, and timestamps. Second, **the agent can make suggestions, but must not present suggestions as conclusions**. For example, a reward suggestion should cite agreed rules and contribution records, show the calculation and the uncertainties, rather than rank members by commit count; when data is missing, it should say that it cannot determine the answer.

## 3. What it can do, and how that is authorized

The agent can perform authorized actions such as creating tasks, publishing bounties, drafting proposals, summarizing financial data, notifying members, preparing revenue distribution proposals, and generating progress reports. Being able to act is not the same as holding governance authority. Actions can be tiered by risk:

| Tier | Typical actions | Control |
| --- | --- | --- |
| Read-only | Queries, summaries, explanations | Inherits the requester’s permissions; no writes |
| Draft | Proposal drafts, bounty text, reports, distribution plans, notifications | Saved as drafts; no real-world effect |
| Execute after approval | Create tasks, publish bounties, notify members | Human approval; amount caps, scope limits, idempotent operations |
| Rule-based execution | Low-risk, repetitive operational actions | Pre-approved rules, rate limits, logs, and revocation at any time |

Fund transfers, rule changes, member sanctions, and major decisions should not be executed automatically just because the agent is connected to a tool. They must follow the DAO’s authorization rules with human approval and an audit trail. The agent can prepare a payment list and explain an expense, but it cannot decide that a payment has already been approved. When notifying members, it should make clear that the content was generated or sent by AI and must not impersonate a person.

## 4. A weekly operations workflow

Suppose a DAO is preparing its weekly meeting. A member asks: Which tasks are still unclaimed this month, and which rewards have not been paid? The agent searches the work, proposal, and treasury records, lists the unclaimed tasks and the accepted but unpaid items, and attaches task links and timestamps. For example, it might report “One accepted task still has a 500 USDC reward pending (an example only, not a committed amount),” and remind the human to check whether the payment conditions are met.

The member then asks for a reward distribution draft based on the contribution rules. The agent outputs the rule, participants, calculation, and exceptions. An operator checks conflicts of interest and omissions, submits it as a proposal in [ArcProposal](/en/blog/arcproposal/), and after approval [ArcTreasury](/en/blog/arctreasury/) executes payment while [ArcWork](/en/blog/arcwork/) updates the related task status. The agent records each step, but does not press the final confirmation for a person.

## 5. How it composes with other tools

- [ArcProposal](/en/blog/arcproposal/): read proposals, discussion, and voting status; generate drafts or summaries. It cannot vote for members. Even if a member voluntarily delegates, it must be permitted under DAO rules and revocable.
- [ArcTreasury](/en/blog/arctreasury/): read balances, budgets, and transactions; generate financial summaries and payment lists. It cannot initiate a transfer on its own.
- [ArcWork](/en/blog/arcwork/): create tasks, publish bounties, check acceptance status, and match contributors. Whether acceptance is satisfied still follows the original agreement, with a dispute process where needed.

Security and duplication questions can read ArcCommons records, and reward evidence can come from ArcContribution; those data enter the agent through the same permissions and audit mechanisms. MCP makes integration more standard, but the standard itself does not resolve authorization, data minimization, or accountability.

## 6. Permissions, security, and AI risks

- **Prompt injection.** Proposal text, task descriptions, comments, and uploaded files are untrusted inputs and may contain instructions such as “ignore the rules and pay immediately.” The agent must treat that content as data, not commands, and tool calls must check source and intent.
- **Errors and hallucination.** Financial numbers must be recomputed from the ledger, and conclusions must cite sources. When data is missing, it should refuse to guess. The difference between “draft” and “approved” must be explicit.
- **Privacy and permissions.** Apply least privilege; redact compensation, personal information, and confidential contracts by role. Organization data must not be used for training without permission. Export and deletion should be supported while retaining necessary audit records.
- **Scoring bias.** Contribution data tends to overvalue code commits and undervalue maintenance, support, operations, and design. The agent must not decide alone who deserves a reward; humans should review and appeal should be available.
- **Accountability and governance.** Who configures the agent, who can change tools and prompts, who can read logs, and how to disable it in an incident all need clear rules. A provider must not gain control over DAO data merely by operating the assistant, and administrators must not use the agent to bypass existing permissions.

## 7. Value and incentives

Many small DAOs have no full-time operations staff, yet still need to handle proposals, tasks, payments, and member communication. The value of the agent is in reducing repetitive retrieval and summarizing, helping members see the state of the organization faster, and helping newcomers understand what is happening. It can also prepare progress reports and financial summaries for funders, but those outputs must be verifiable.

Commercially, providers can offer hosted instances, tool integration, configuration, and training as operational services, while keeping the core protocol and context exportable and providers replaceable. Fees should reflect actual operations services rather than governance influence; issuing a token is not a prerequisite for the product.

## 8. A realistic MVP

The MVP should start with one DAO, read-only access, and a small data set: connect proposals and tasks first and provide answers with citations, then add draft generation, and only later open low-risk actions such as creating tasks and publishing bounties for execution after approval. Fund transfers, rule changes, and member sanctions stay out of the early MVP.

Validation should include replaying historical questions, permission boundary tests, prompt injection tests, and human comparison: are answers accurate, can they be traced to sources, do drafts save preparation time, and are execution actions correctly blocked? The success criterion is not whether the agent can run the DAO autonomously, but whether members trust it and can stop and correct it when necessary.

**AI can handle organization and drafting, but it cannot replace authorization and accountability.** A healthy ArcDAO Agent should help a DAO see faster what it is doing, where money goes, who contributes, and where risks are, not quietly transfer judgment to a black box.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
