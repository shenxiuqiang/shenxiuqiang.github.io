---
title: 'ArcBounty: An Open Bounty Marketplace for Contributions'
description: 'ArcBounty is a product concept for an open bounty marketplace: DAOs publish bounties, contributors claim and deliver work, and payment follows human acceptance. Tasks cover development, bugs, design, documentation, translation, promotion, content, security audits, testing, and user feedback; it can run standalone or embed in ArcWork. This article covers the workflow, an ArcBlog full-text search example at 500 USDC, AI review boundaries, incentives, and risks.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcBounty', 'Bounty', 'Open Source']
cover: '/images/covers/arcbounty-en.jpg'
---

> **Note**: ArcBounty is a product concept and target architecture. It is still at the idea stage and has not been launched. The workflows, features, economic parameters, and example amounts described here are target assumptions, not existing products or any promise of payment; the specific protocols and implementation still need validation.

Open-source projects never lack a backlog. What they lack is a clear answer to four questions: is this worth doing, what does done look like, who confirms it, and how does the contributor get paid? Many issues stop at "help wanted": maintainers know what they need but cannot write acceptance criteria; contributors want to help but do not know whether their work will be recognized; a bounty goes out and ends in an argument over whether the work was finished.

**A bounty is not a price tag. It is a small contract: what is delivered, how it is accepted, when payment happens, and what happens if the parties disagree.** ArcBounty aims to make those four questions a standard process, so public bounties can be published, claimed, and settled as routinely as everyday collaboration.

## 1. Why open source needs a bounty market

Open-source software is widely used, while maintenance costs often fall on a few people. Donations and grants cover part of the funding problem, but they map poorly to a specific piece of work. A developer fixes the bug blocking a release and may go unpaid because the project has no timely payment path. A maintainer wants to pay for a security audit but does not know whom to hire, how to set scope, or how to accept the result.

Bounties fit work whose **scope is definable and result is verifiable**: a feature, a bug, a document, a translation, an audit. A DAO can reserve a budget upfront, and contributors choose tasks that match their skills and time. The relationship is asynchronous and global; it does not require an employment contract first.

But bounties are not universal. Long-term maintenance, community trust, direction-setting, and exploratory research should not be broken into one-off tickets. Forcing sustained work into bounties tends to reward the fastest claimer rather than the person willing to take responsibility. That work still needs roles, terms, and stable budgets, which is what [ArcWork](/en/blog/arcwork/) and related tools are meant to supply.

## 2. Core features

1. **Publishing a bounty**: define the background, deliverables, acceptance criteria, deadline, reward, funding source, and licensing terms. The publisher must answer "what counts as done" before work starts, not after delivery.
2. **Task types and templates**: support software development, bug fixes, UI/UX design, documentation, translation, marketing, content creation, security audits, testing, and user feedback. Each type needs different evidence — code is judged by tests and a pull request, design by usability, security by controlled disclosure.
3. **Claiming and clarification**: contributors express interest, ask questions, and confirm scope; publishers can extend deadlines or clarify requirements. Complex tasks should not be assigned by first click alone.
4. **Delivery and evidence**: submit a pull request, design file, documentation link, test result, or user feedback. Keep revision rounds and discussion on record so acceptance has something to inspect.
5. **Acceptance and settlement**: acceptance is primarily human; automated checks such as CI, tests, and formatting are inputs, not decisions. After acceptance, [ArcTreasury](/en/blog/arctreasury/) settles according to the terms. Partial acceptance, milestone payments, and joint work need rules stated in advance.
6. **Appeals and disputes**: give a reason for rejection and let contributors appeal; escalate to dispute handling when needed. Multiple contributors can agree on a split through [ArcSplit](/en/blog/arcsplit/) before payment rather than negotiating at the end.

## 3. Example: ArcBlog full-text search bounty

The task below is an example from the concept document. The amount and status are illustrative only, not an actual commitment.

- **Task**: implement full-text search for ArcBlog.
- **Reward**: 500 USDC, paid by the ArcBlog treasury (example).
- **Deliverables**: use SQLite FTS5; support Chinese and English search; provide an API and tests; submit a pull request.
- **Acceptance**: a project maintainer reviews it manually; payment follows acceptance.
- **Status**: waiting to be claimed.

The example shows what matters: the publisher has stated what to build, to what standard, how to submit, and who accepts, so contributors can judge fit before claiming. If a search feature is built jointly by an indexing contributor and a frontend contributor, the payout can follow an agreed split; if only part of the delivery is finished, whether to accept partially or ask for the rest should also be recorded.

## 4. How it composes with other DAO tools

- **[ArcWork](/en/blog/arcwork/)** manages ongoing projects and the full collaboration process; ArcBounty can embed there as a bounty module or run as a standalone application.
- **[ArcTreasury](/en/blog/arctreasury/)** provides budget and settlement: a bounty should confirm that funds are reserved when published, and pay by the agreed rule after acceptance, so no one finishes a task to find an empty treasury.
- **[ArcSplit](/en/blog/arcsplit/)** handles multi-party contributions and ongoing distributions; a bounty reward can follow a split agreed before the claim.
- Together these tools form part of the [DAO Tooling Ecosystem](/en/blog/dao-tooling/).

## 5. The role of AI

AI can turn a vague request into deliverable steps, draft acceptance criteria, point out missing edge cases, and give a rough effort range based on similar projects. It can also do a first pass on a delivery: run tests, check that required files exist, compare against the acceptance checklist, and flag obvious issues. For contributors, AI can help interpret scope and draft a submission note.

But AI cannot be the final acceptor, and it cannot release funds. Final acceptance keeps a human reviewer, and rejections and disputes must be appealable. An AI first pass lowers reading cost, but it can also flood a project with low-quality, batch-generated submissions, so source disclosure, submission-rate limits, and clear quality thresholds are necessary. Security audits in particular do not fit a fully public automated process; vulnerability details need controlled disclosure and qualified reviewers.

## 6. Business and incentive value

Bounties connect budget to a concrete outcome: funders can see what their money supported, contributors see a clear reward for finished work, and maintainers can turn "we want this but have no time" into a delegable task. Compared with hourly work, outcome-based bounties fit distributed collaboration and short delivery cycles.

Bounty funds should come from a treasury, a grant, or project revenue, not token issuance; **open source is a foundation for public collaboration, not a demand that everyone work for free.**

## 7. Risks and limits

- **Unclear scope and acceptance**: the most common source of disputes is scope, not skill. Publishers need to invest time in clear boundaries, and platforms should provide templates.
- **First-come and duplicated work**: rewarding only the first claimer can generate abandoned duplicate effort. Projects need to distinguish expressions of interest, parallel exploration, and final acceptance.
- **Security and confidentiality**: public bounties can expose unfixed vulnerabilities. Security work needs private channels, controlled disclosure, and a public write-up afterward.
- **Liability and compliance**: bounties are not employment, but tax, contract, intellectual property, and labor classification still depend on local law. Licensing and ownership must be stated when the bounty is published.
- **Maintainer load**: bounties can add contributions and review work. Review must be treated as budgeted labor, not a free extra for maintainers.

## 8. An MVP that can be validated

Start with one open-source project, around ten bounties, and two or three task types such as development, documentation, and bug fixes. Have maintainers accept work manually, connect basic CI, and do not let AI make final decisions. Confirm that the budget is reserved, that acceptance criteria are workable, and how disputes are handled before opening the marketplace or allowing third-party publishers.

Useful metrics include time from publication to first valid claim, delivery completion rate, first-pass acceptance rate, rework rounds, dispute rate, share of repeat contributors, and actual cost per accepted delivery. **A bounty market is not validated by how many contributors registered. It is validated by whether anyone is willing to complete a second task.**

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
