---
title: 'ArcGrant: DAO Grants and Fund Management'
description: 'ArcGrant is a concept for an open grants marketplace for DAOs: program publishing, applications and review, voting, milestone management, staged disbursement, deliverable acceptance, and fund-use reporting. This article examines how it could direct capital toward overlooked builders and public goods, and what still needs validation.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcGrant', 'Grants', 'Milestones']
cover: '/images/covers/arcgrant-en.jpg'
---

> **Note**: ArcGrant is a product concept and target architecture, still at the idea stage and not yet released. The features, flows, and economic parameters described here are proposals that require validation; they do not represent an existing product. Specific protocols, economic parameters, and implementation approaches still need to be validated.

DAO treasuries spend on two kinds of things: procurement, where a result is expected immediately, and grants for ideas that are worth trying but cannot yet prove they will work. Bounties and task markets fit the first. Grants are the reason ArcGrant would exist. In practice, though, grants often end up rewarding familiar people, existing influence, and polished proposals.

Developers entering an ecosystem for the first time have no contribution history or audience. Even when their work fills a real gap, they are easy to miss; meanwhile, a well-known team can raise money with a vague plan. Once the money is out, there is often no continuous record of whether promises were kept, whether deliverables were actually used, or where leftover funds went.

**The problem is not that DAOs are unwilling to spend. It is that they lack a tool that connects judgment, commitment, delivery, and acceptance.** In the [DAO Tooling Ecosystem](/en/blog/dao-tooling/), ArcGrant sits upstream in that chain: it helps capital find the projects worth backing.

## 1. Being Seen Is Harder Than Being Rewarded

A grant is a form of patient capital. It buys a public good that might exist in the future, not sales that have already been proven. That means grants must be judged with incomplete information, and some funded projects will fail.

If funding relies only on recommendations from the inner circle, it will favor people who already have influence. If it rewards only the most polished proposal, it will reward people who are good at writing proposals. If there is no follow-up after disbursement, the program loses the ability to distinguish commitment from delivery. ArcGrant would change the structure of discovery, review, and disbursement, not simply move an approval workflow on-chain.

The goal is not to spend the largest possible budget. It is to answer three harder questions: **Why this project? What did the money produce? Is the work still being used?**

## 2. Core Capabilities: From One-Time Approval to a Traceable Process

In this concept, ArcGrant could provide:

1. **An open grants marketplace**: all public programs can be browsed and filtered in one place. Each program states its goal, domain, budget range, application window, eligible expenses, intellectual property and licensing requirements, and whether anonymous applications are accepted.
2. **Structured applications**: applicants describe the problem, approach, milestones, budget breakdown, prior work, and key risks, with an emphasis on evidence that can be checked rather than grand narratives alone.
3. **Public review and recorded dissent**: reviewers assess necessity, feasibility, ecosystem value, and cost reasonableness. Anyone with a relationship to an applicant discloses it and recuses. Reviews, discussion, and applicant responses are traceable, not reduced to a single score.
4. **Multiple approval paths**: token holders, contributors, or an authorized committee can make decisions. The DAO chooses the rule, but the decision should be shown separately from the review so that vote counts do not hide gaps in the reasoning.
5. **Milestones and staged disbursement**: every milestone has explicit deliverables, acceptance criteria, and a review date. Funds are released by stage; if a milestone fails, the program can pause, reduce scope, or renegotiate, and unused funds return to the program.
6. **Acceptance and fund-use reports**: a designated reviewer or peer group decides whether delivery meets the milestone, with a remediation period where appropriate. Reports record spending categories, receipts, remaining funds, and next steps; overdue or missing reports can trigger a hold on further disbursement.

## 3. An Illustrative Flow

Suppose a DAO establishes a 100,000 USDC grant program supporting decentralized apps and open-source infrastructure, and a developer applies for 20,000 USDC over four months in three milestones. All figures, ratios, and timelines below are illustrative, not a real program or a promise of returns:

1. The DAO publishes the program and its review rules; the developer submits a plan and budget.
2. Reviewers give their assessments, and the DAO votes under its rules or an authorized committee decides.
3. Once approved, an illustrative 30% is released for the first milestone.
4. Each deliverable that passes acceptance triggers the next payment; a failed deliverable first enters remediation and re-review.
5. At the end, the developer publishes a fund-use report, and deliverables enter the public asset registry under the agreed license.

The key is **tying the pace of money to the pace of delivery**. This cannot guarantee that every project succeeds, but it can prevent funds from being exhausted too early and let later applicants learn which commitments can actually be kept.

## 4. How It Composes with ArcTreasury, ArcProposal, and ArcCommons

ArcGrant should not rebuild treasury and governance systems. A more sensible division of labor would be:

- [ArcTreasury](/en/blog/arctreasury/) holds budgets, executes multisig payments, and keeps balances and records. ArcGrant defines the conditions; the treasury pays against acceptance. Authorization and custody stay separate.
- [ArcProposal](/en/blog/arcproposal/) handles formal votes on major funding programs and rule changes. Smaller grants can be delegated to committees, but the scope and duration of that authority must be public.
- [ArcCommons](/en/blog/arccommons/) registers funded public assets, licenses, and maintenance information, turning "funding a project" into "adding a reusable public asset to the ecosystem."

## 5. What AI Can and Cannot Do

AI could reduce repetitive work for funders and applicants: checking whether an application is complete, identifying overlap between submissions, summarizing the main disagreements in public discussion, comparing milestone evidence with commitments, drafting fund-use reports, and even helping a small team with limited proposal-writing experience express its idea clearly.

But AI should not become the decision-maker. **The value of review lies in judgment and accountability, not in generating more text.** Summaries can flatten minority opinions and amplify the parts that applicants packaged better. AI assistance should be traceable and challengeable; conflicts of interest, final disbursements, and dispute handling must remain human responsibilities.

## 6. Risks: Grants Easily Become a Relationship Game

- **Conflicts of interest**: reviewers, voters, and applicants who have employment, investment, or partnership ties should disclose and recuse.
- **Incumbency bias**: relying on inner-circle recommendations reproduces existing power. Open calls, anonymous initial screening, and proactive outreach can help, but those practices need testing too.
- **Grant farming**: milestones cannot be mere documents or demos that are easy to produce. The test is whether the result is actually used and maintained.
- **Committee entrenchment**: small review panels are efficient, and also easy to capture. Rotate members, set terms, and provide an appeal mechanism.
- **Intellectual property and compliance**: licenses, third-party materials, cross-border payments, tax, and sanctions all need prior agreement and legal review. "On-chain" is not the same as compliant.
- **Grants are not a substitute for markets**: they fit public goods, early exploration, and long-term maintenance. Programs need explicit exit and graduation criteria.

## 7. Start with One DAO and One Program

An MVP does not need to be a network-wide grant platform. A more realistic starting point is one DAO, one clear funding area, public application and review rules, reviewers who take the work seriously, and a multisig account that can release funds by milestone.

Start by testing: do applicants from outside the existing circle actually get a chance? Are milestones delivered at the promised quality? Are fund-use reports published and read? Are funded projects still active and used later? Have review decisions faced well-founded objections?

If the answer is no, adding more voting mechanisms or on-chain features will not make grants better.

What ArcGrant should aim for is not a bigger budget but a more credible way to allocate it: **a new idea should not have to become famous first, the public should be able to inspect where money went, and work that delivers real value should keep being used.**

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
