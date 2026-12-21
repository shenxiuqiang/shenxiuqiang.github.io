---
title: 'ArcDispute: Dispute Resolution for DAOs'
description: 'ArcDispute is a concept for dispute resolution in DAOs: classified evidence, statements from both sides, mediation, expert review, arbitration, and appeals for disputes over task delivery, contributor rewards, revenue splits, member conduct, and payments, with decisions connected to enforcement. This article covers the process, evidence standards, safeguards against false accusations, and boundaries.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcDispute', 'Dispute', 'Arbitration']
cover: '/images/covers/arcdispute-en.jpg'
---

> **Note**: ArcDispute is a product concept and target architecture. It is still at the idea stage and has not been launched. The dispute categories, evidence standards, arbitration process, and enforcement model described here are target assumptions, not existing products; the specific protocols, economic parameters, and implementation still need validation.

A DAO hires an external contributor to design a page. The agreement covers source files, two rounds of revisions, and launch support, for a reward of 2,000 USDC (an example only, not a committed amount). On delivery, the reviewer says the exported format does not meet the requirement; the contributor says the agreed scope is complete and the format was added later. Both sides have chat logs. What happens next?

Without a formal mechanism, the usual outcomes are an administrator deciding on impression, or an argument that ends with someone leaving. DAOs talk about transparency and rules, but when a rule meets a concrete fact, someone has to collect evidence, interpret the rule, enforce a remedy, and allow review. That is where ArcDispute sits in [The DAO Tooling Ecosystem](/en/blog/dao-tooling/): it handles what happens when rules meet facts.

## 1. Why a majority vote is not enough

DAO disputes cover task delivery, contributor rewards, revenue splits, member misconduct, and payments. Without a credible path, people who do careful work cannot predict outcomes, informal channels gain influence, and participants avoid tasks with ambiguous boundaries.

The obvious shortcut is to let token holders vote and accept the majority. It looks fair, but it has three problems. **Expertise**: whether code is complete, how a contract should be read, and whether a revenue split is correct require domain knowledge; token holdings do not confer judgment. **Conflicts of interest**: both parties and their supporters have stakes, so votes can be mobilized, or one side can effectively judge its own case. **No reasoning**: with only a vote count, you cannot distinguish insufficient evidence from a majority that simply disagrees, and later participants cannot trust or cite the precedent.

The basic position is therefore: **a majority vote can be part of the procedure, but it cannot be the only basis for a decision.** A credible process also needs evidence standards, expert review, reasoned decisions, and appeals.

## 2. Core functions

1. **Intake and classification.** Record the dispute type, the claims, the related task, proposal, member, or financial records, and the remedy sought, and check deadlines and whether the parties have already tried to resolve it.
2. **Evidence and statements.** Both sides submit facts, evidence, a timeline, and claims using the same structure. Deliverable versions, commits, acceptance records, contracts, invoices, chat logs, and on-chain transactions can serve as evidence. The system records submission times and integrity checks and limits disclosure.
3. **Mediation first.** Scope changes, unclear acceptance criteria, and communication breakdowns are common. Start with mediation to confirm where the parties disagree and whether a compromise exists; concessions made in mediation should not automatically become adverse evidence later.
4. **Experts and review panels.** Technical delivery, commercial contracts, and member conduct should be handled by reviewers with relevant experience and a commitment to procedural fairness. Reviewers disclose conflicts and recuse when necessary.
5. **Arbitration and decisions.** Use a single arbitrator, a small panel, or a multi-stage vote according to the dispute type. Serious sanctions may require a higher threshold. Decisions should state the basis, evidence, reasoning, and remedy, and allow dissent to be recorded.
6. **Records and precedent.** Preserve facts, applicable rules, evidence summaries, and outcomes. Redact before publication, and distinguish internal records from publishable precedent.
7. **Appeals and enforcement.** Appeals should be limited to new evidence, procedural violations, conflicts of interest, or clear error, and handled by different reviewers. Enforcement may include releasing escrow, updating task status, paying or refunding funds, or changing roles; it depends on escrow, permissions, and responsible parties agreed in advance, or the decision remains an opinion.

## 3. Three dispute types, three evidence standards

Fairness does not mean applying one ruler to everything. At least three categories should be distinguished:

| Type | What must be decided | Evidence and mechanism |
| --- | --- | --- |
| Technical delivery | Whether the agreed scope and standard were met | Original task, acceptance criteria, reproducible deliverables, version and environment notes; experienced reviewers judge, and “it looks good” does not replace “it meets the standard” |
| Commercial contract | Whether payment, delivery, and licensing obligations were fulfilled | Contract, delivery confirmation, invoices, payment and change records; legal or financial input where necessary, with clear limits on what an internal forum can decide |
| Member conduct | Whether a rule was violated and what sanction fits | Charter and code of conduct, verifiable facts, impact and repetition, the member’s statement; procedural fairness, proportionality, and reversibility |

A single dispute may span categories: a failed delivery can raise both a payment question and a question of whether the contributor was wrongly sanctioned. These should be separated into factual, rule-based, and remedial questions rather than settled by one vote.

## 4. How a case runs

Returning to the design dispute: each side states its claim and exchanges evidence; a mediator checks whether the format requirement was part of the original scope. If mediation fails, an experienced reviewer examines a reproducible deliverable and decides whether the work was partly complete or needs correction. A party can request review within a fixed period on the basis of new evidence or a procedural problem. Enforcement follows the pre-agreed rules for escrow, repayment, or task status. Most cases should resolve at mediation or evidence exchange; formal adjudication should be reserved for what genuinely needs judgment.

## 5. How it composes with rules, proposals, and AI

- [ArcRules](/en/blog/arcrules/) defines the scope of claims, evidence standards, how reviewers are selected, appeal periods, available sanctions, and enforcement authority. Without those, arbitrators have to invent rules case by case.
- [ArcProposal](/en/blog/arcproposal/) handles budgets, rule changes, and larger expenditures related to a dispute. A decision may trigger a payment or refund, but the funds should still move through a proposal or treasury authorization.
- [ArcDAO Agent](/en/blog/arcdao-agent/) can organize materials, extract a timeline, translate, check for missing evidence, or find relevant precedent. It cannot replace review or decide who is right.

One boundary is easy to miss: **rules should not exist mainly to generate arbitration.** If most disputes come from vague task descriptions, missing acceptance criteria, or undocumented changes, the first fix is better collaboration and rule design, not more arbitration.

## 6. Value and incentives

The first value of dispute resolution is not revenue. It is predictability. When participants know there is a path when disagreement arises, they are more willing to take on tasks that require judgment and long-term commitments; external contributors are more willing to invest when acceptance, payment, and remedies are recorded.

Beyond that, professional services are possible: mediators, reviewers, and panels with domain experience can be paid; redacted records can become precedent and training material; insurance or escrow providers may need such records to assess risk. Fees should reflect work and expertise, with transparency and conflict-of-interest constraints. If practitioners profit from case volume, they may have an incentive to let disputes escalate.

## 7. Risks and boundaries

- **Reviewer capture.** A permanent group holding adjudication power becomes a new power center; low participation can leave outcomes to a few active members. Rotation, recusal, public rules, dissent channels, and external review are necessary.
- **Unenforceable decisions.** Without agreed escrow, role permissions, and accountable parties, a ruling may have no effect. On-chain signatures should not be assumed to enforce every outcome automatically.
- **Limited legal effect.** An internal DAO decision is not a court judgment. Contract, labor, fraud, or personal-rights issues may lie beyond an internal process; it should not be presented as legal advice or as a substitute for remedies under applicable law.
- **Privacy and retaliation.** Evidence may contain personal information and trade secrets; public hearings can cause further harm. Minimum disclosure, confidentiality options, and anti-retaliation rules are required.
- **Protection against false accusations.** Accusation is not conviction: limit publicity, avoid punishment while a case is pending, keep sanctions proportionate, and provide correction, restoration, and record cleanup if a claim is disproven. Appeals must also not become an endless tool for delay.

## 8. A realistic MVP

A realistic starting point is one DAO and one dispute type, such as task acceptance and reward payment, with a clear evidence checklist and reviewer rules, run through mediation, a small review panel, and one limited appeal. Early cases can use historical disputes or simulated funds without moving real assets; once the process is stable and enforcement responsibility is clear, real payments can be connected. The things to watch are not whether a ruling was produced but whether disputes resolve earlier, whether both sides understand the reasoning, whether enforcement happens, and whether repeated appeals or clear bias appear.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
