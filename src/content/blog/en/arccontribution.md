---
title: 'ArcContribution: Contribution Records and Evaluation'
description: 'ArcContribution is a concept for recording and evaluating contributions in DAOs: code, bug fixes, design, documentation, community answers, onboarding, content, funding, resource coordination, and promotion, drawing on GitHub, ArcWork, ArcBounty, and other data. It combines quality, impact, maintenance responsibility, and peer review rather than relying on token holdings, commit counts, hours worked, or AI-generated code.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcContribution', 'Contribution', 'Reputation']
cover: '/images/covers/arccontribution-en.jpg'
---

> **Note**: ArcContribution is a product concept and target architecture, still at the idea stage and not yet released. The features, flows, and economic parameters described here are proposals that require validation; they do not represent an existing product. Specific protocols, economic parameters, and implementation approaches still need to be validated.

The easiest source of influence in a DAO is often tokens. But tokens record capital, not labor. They answer "who took the risk," not "who keeps the project running."

Imagine a developer with no governance tokens who maintains a core module for six months: fixing bugs, reviewing PRs, writing documentation, and answering newcomers. Under some governance rules, their voting power and share of revenue might be close to zero, while someone who only provided capital and never maintained anything could have more say. The opposite failure is also common: if evaluation counts commits, hours online, or AI-generated code, fragmented commits, performative overtime, and code volume get rewarded. ArcContribution is not a leaderboard; it is a way to **record contributions faithfully and use them thoughtfully in specific decisions and allocations.**

## 1. Tokens Record Capital, Not Labor

Token holdings measure financial stake and risk. That is a legitimate right in treasury decisions and should not be dismissed. But they cannot answer who keeps delivering. If an organization looks only at holdings, governance becomes "who bought the most." If it looks only at automated metrics, governance becomes "who games the system best."

In the [DAO Tooling Ecosystem](/en/blog/dao-tooling/), ArcContribution adds a contribution dimension; it does not replace property rights. The two answer different questions and should have different permissions and weights.

## 2. Where Contributions Come From

Contributions go far beyond code: code and review, bug fixes, product design, documentation, community answers, onboarding, content, financial support, resource coordination, and promotion.

Different contributions leave different evidence. Code can be seen in commits and reviews; answers are scattered across discussions; coordination often leaves no visible output. A system that rewards only what is easy to quantify will miss the rest. Financial support should also be a separate category: funding is a contribution, but it should not buy judgment in other dimensions. Otherwise governance returns to "whoever has the most money."

## 3. Records and Evaluation Are Different Things

**Records** answer what happened: who, when, what, with whom, and with what evidence. The system can automatically collect GitHub commits, PRs, reviews, issues, and releases; tasks and deliverables from ArcWork; bounty records from ArcBounty; and members, beneficiaries, or third parties can add attestations. Identities are linked through DIDs, but which accounts to link and what data to publish should be the person's choice.

**Evaluation** answers how much it was worth: quality, impact, maintenance responsibility, and peer review. It needs reviewers, evidence, conflict disclosure, and appeal, not a total score that never balances. The same record can carry different weights when used for reward allocation, grant eligibility, or a governance role.

The distinction matters because records should be as faithful as possible while evaluation must remain contestable. Collapsing both into a score that cannot be questioned makes the system neither verifiable nor correctable.

## 4. Why Commit Counts, Hours, and AI Code Volume Are Unreliable

Any single metric becomes unreliable once it becomes a target:

- Commit counts can be inflated by splitting commits while increasing review cost.
- Lines of code punish refactoring and deletion; a one-line fix can be worth more than thousands of new lines.
- Hours online reward inefficiency and performance, and cannot distinguish deep work from idle time.
- AI-generated code is growing fast, but review, integration, and maintenance costs can be higher.
- Review, design, documentation, and answering questions determine whether a project survives, yet are the least visible to these metrics.

Better dimensions are quality, impact, and maintenance responsibility: does a change solve a real problem, is it used, does it introduce incidents, does the author keep responding and fixing afterward? Peer review adds context; long-term records reveal patterns. Even then, judgment is affected by bias, so appeals and periodic review are necessary.

## 5. An Illustrative Flow

Imagine a developer with no governance tokens who maintains a core module for six months (an illustrative scenario):

1. The system collects GitHub PRs, reviews, and issues; maintenance tasks from [ArcWork](/en/blog/arcwork/); and fixes recorded through ArcBounty. The developer chooses what to publish.
2. Two peers add context about the developer's reviews, answers, and help with newcomers.
3. A review group assesses quality, impact, and maintenance responsibility, and discloses conflicts.
4. The developer can add evidence or appeal the assessment.
5. Results can inform a recommendation for [ArcReward](/en/blog/arcreward/), portable reputation in [ArcReputation](/en/blog/arcreputation/), and eligibility for later roles.

Records, evaluation, rewards, and reputation are four different things: ArcContribution provides evidence, not payment; ArcWork holds tasks and deliverables; ArcReward defines allocation; ArcReputation stores authorized history. No single score should decide all of it.

## 6. AI: Help See, Do Not Replace Judgment

AI can summarize PRs, issues, and reviews; link identities across platforms; detect duplicate contributions; flag security issues no one has answered; spot anomalies (burst commits, reciprocal reviews, low-quality generated content); and help contributors organize their materials.

But AI cannot be the final evaluator. Models can amplify volume, miss contributions in other languages, and cannot be held accountable. Private chats, private repositories, and meeting notes should not enter evaluation without consent. AI involvement, data access, and conclusions must be visible, revocable, and subject to human appeal. In particular, do not treat AI-generated code volume as contribution: it is neither quality nor responsibility.

## 7. Risks and Boundaries

- **Contribution farming**: splitting commits, reciprocal reviews, and small batch fixes can create false signals. Use multiple evidence sources, random audits, conflict disclosure, and anomaly review.
- **Quiet work gets ignored**: documentation, answers, and mentoring are often invisible. Automated data alone will keep undervaluing them.
- **Review bias**: familiarity, reputation, language, and time zone all affect judgment. Use multiple reviewers, rotation, and records of minority opinions.
- **Privacy and surveillance**: do not record hours online, keystrokes, or private conversations. Publish the minimum and allow correction and deletion.
- **Identity and teams**: multiple accounts, team collaboration, and bot contributions all need attribution rules. Automated output should not count as personal contribution.
- **Contribution is not governance power**: token holders' property rights and contributors' voice are two separate questions. Contribution should be an input to specific decisions, not automatically create a new rank.
- **Legal and labor**: rewarding contributors can raise tax, employment, and contract questions. The nature of the relationship must be clear.
- **The rules can be gamed too**: the evaluation system needs periodic, public review.

## 8. Start Small

An MVP should not begin with automatic scoring across every contribution type and the whole organization. A more realistic start is one DAO, three to five contribution types, GitHub plus manual attestation, a small review group, an appeal process, and a quarterly cycle. Use records first for recognition, reward recommendations, and opportunity allocation rather than immediately changing core governance weights.

Test: are new contributors recognized? Does quiet work enter the picture? Are disputes taken seriously? Are review costs manageable? Is farming detected? Do rewards correlate with real impact?

The value of contribution records is not to turn people into a score. It is to make visible and fairly treat the people who hold no tokens and have no audience yet keep the project running. Evaluation will always be contested; what matters is that disputes have evidence, rules, and an appeal.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
