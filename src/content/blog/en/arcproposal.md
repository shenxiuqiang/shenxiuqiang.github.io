---
title: 'ArcProposal: A Proposal and Voting System for DAOs'
description: 'ArcProposal is a concept for a proposal and voting system for DAOs: it expands a proposal from a voting page into a full process of drafting, discussion, amendment, voting, execution, and result verification. Passed proposals can generate tasks, budget requests, and execution records, and discussion can be summarized around the points of disagreement. This article covers core capabilities, an illustrative workflow, the role of AI, and risks.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcProposal', 'Governance', 'Voting']
cover: '/images/covers/arcproposal-en.jpg'
---

> **Note**: ArcProposal is a product concept and target architecture. It is still at the idea stage and has not been launched. The features, process, and voting rules described here are target assumptions, not existing products; the specific protocols, economic parameters, voting parameters, and implementation still need validation.

Many DAOs reduce governance to a vote button: a proposal goes live, token balances set the weight, and when the yes-or-no deadline passes, the page keeps only a result. The questions that matter are left unanswered: what problem is being solved, who supports the proposal, which disagreements remain, where the budget comes from, who is responsible for execution, when it counts as done, and how the result is verified.

A proposal passes and nobody acts. A budget is approved but does not match delivery. Discussion stays in chat, and the voting page keeps only a number. ArcProposal treats a proposal as a process with states, owners, and evidence, not a voting page. Voting is only one step.

## 1. Why a Proposal Is More Than a Voting Page

Voting without a record of discussion and amendments hides most of the judgment outside the proposal text. Members see only the final version, do not know what changed, and cannot see minority views. If the executor is not named, passage is only an expression of intent; without acceptance, there is no checkable line between budget and result.

Legitimacy comes from the process as much as from the tally: whether the problem was stated, supporters were public, objections were kept, funds and owners were explicit, and results are inspectable. For open source projects, technical proposals should preserve the rationale and the rejected options; for funders and partners, execution records matter more than a screenshot of the vote.

## 2. Core Capabilities

**1. Proposal description and supporters.** A proposal should state the problem, goals, scope, things it does not cover, alternatives, and risks. Supporters endorse it publicly; support is not the same as a vote or a guarantee of results.

**2. Discussion and disagreement summary.** Members can ask questions, propose alternatives, and raise objections. The discussion should surface unresolved disagreements rather than merely list comments by time, and the final version before voting should keep those disputes visible.

**3. Revision history.** Every revision has a version, a diff, and a reason; supporters can withdraw their endorsement. If the text changes after voting starts, discussion or voting should be restarted, rather than letting a proposal be voted on and then rewritten.

**4. Voting rules and period.** Eligibility, the weight model, delegation, quorum, threshold, start and end time, and options must be clear before voting begins. These rules come from the organization's charter and ArcRules, not from each proposal deciding them on the fly.

**5. Budget, funding source, and executor.** The budget should list amounts, currencies, breakdowns, and milestones; the source may be the treasury, a grant, or a sponsor, and must not be vague. The responsible executor should be a specific role or person, with a named acceptance role. USDC is only an example currency and implies no commitment about prices, payment capability, or revenue.

**6. Execution status and result verification.** After passage, the project should record states such as not started, in progress, completed, paused, or failed, along with milestone evidence, reasons for delays, and budget changes. Results are accepted by a designated role, and deliverables, deviations, and remaining funds remain traceable.

**7. Automated execution chain after passage.** When a proposal passes, the system can create ArcWork tasks and a budget request, linking execution records, acceptance results, payments, and contribution records. Here, "automatic" means creating and linking records, not bypassing financial approval; payment still requires confirmation under treasury rules and multisig.

## 3. An Illustrative Workflow

One scenario in the source document is an ArcBlog DAO member proposing multilingual support with a budget of 500 USDC. This is an illustrative scenario and amount, not a quote or a commitment.

The proposal first sets scope: localization of the interface and documentation, language packs, a fallback strategy, and tests. Two maintainers endorse it publicly. In discussion, members question the quality of machine translation and the long-term maintenance cost; the proposal is then revised to narrow the first phase and add acceptance criteria. Voting follows the eligibility, period, and threshold defined in ArcRules; no specific values are set here. After passage, translation, review, and test tasks are created and a budget request is submitted to the treasury, where multisig approves it under the rules. The named owner submits milestone evidence, and the result is recorded after acceptance. This is an illustrative process and does not describe a real project or a launched feature.

## 4. How It Composes with Other DAO Tools

In the [DAO Tooling Ecosystem](/en/blog/dao-tooling/), ArcProposal owns decisions and process. [ArcCouncil](/en/blog/arccouncil/) defines the boundaries and terms for decisions delegated to committees or specific roles; [ArcRules](/en/blog/arcrules/) manages membership, quorum, and how voting rules change; [ArcWork](/en/blog/arcwork/) executes the tasks, deliverables, and acceptance after passage. Budgets and payments connect to treasury tools, and passage does not remove the need for approval.

Not every decision needs a vote of all members; delegating to a committee or pre-authorizing emergency authority is reasonable, provided the scope, records, and later disclosure are clear.

## 5. The Role of AI

AI can summarize discussions, extract disagreements and unresolved questions, compare versions, check whether a proposal is missing a budget or an executor, and turn scattered ideas into a structured draft. During execution, it can organize deliverables against acceptance criteria.

But AI must not vote, count votes, decide who is eligible, or treat its summary as final. Summaries should cite sources and allow correction. Acceptance, payment, and dispute resolution remain with authorized people.

## 6. Business and Incentive Value

For an organization, the value is not another voting page but a checkable chain linking discussion, decision, and execution: members know why a decision was made, executors know what to deliver, and funders can find the result.

This can also become a service: proposal drafting support, governance meeting facilitation, translation, auditing, and execution tracking, provided the rules are public, conflicts of interest are avoided, and no one profits by influencing the outcome of a vote. Standard proposal interfaces can let cross-DAO grants and joint projects share a record format. ArcProposal does not require a token.

## 7. Risks and Boundaries

**Low participation.** Low turnout makes results less representative, and delegation can concentrate power. Discussion, default delegation, and lowering the cost of voting on small decisions can help, but no single mechanism guarantees legitimacy.

**Capital and manipulation.** Token voting can be affected by large holders, vote buying, or flash loans; Sybil attacks undermine one-person, one-vote; contribution weights can be gamed. Conflicts of interest must be disclosed, eligibility sources recorded, and the limits of each mechanism acknowledged.

**Noise and thresholds.** Too many proposals consume attention. A supporter threshold or deposit can reduce spam, but may exclude smaller members; better templates and layered review only ease this trade-off.

**Execution drift.** Without an executor and milestones, passage is just a wish; changes to scope or budget during execution must leave a revision record. Core teams, moderators, and AI summaries can all frame a discussion, so the raw discussion, minority views, and appeal mechanisms are essential.

**Law and privacy.** Some decisions involve contracts and payments, and a vote does not automatically make them effective; personal information in discussions should not all go on-chain. Emergency pauses, time locks, and appeals can exist, but trigger authority and review must be explicit.

## 8. Minimum Viable Path

The first release can be limited to one organization and two or three proposal types (budget spending, task bounties, and rule changes): structured templates, supporters, a discussion area, revision history, one voting rule, and, after passage, generated tasks and a budget request plus execution and acceptance records.

What to validate is not how many people voted, but whether members actually read and supported a proposal before the vote, whether objections were preserved, whether the executor delivered against milestones, whether the record can later reconstruct why something was done, what was done, and how it turned out, and whether the cycle is faster and clearer than chat.

The quality of governance is not how many votes appear on a page. It is who executes a decision, how it is verified, and whether a record exists when something goes wrong. ArcProposal aims to give proposals a beginning and an end.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
