---
title: 'ArcRules: DAO Charters and Rule Management'
description: 'ArcRules is a product concept for managing DAO charters as versioned, deliberated, and executable organizational rules. It covers membership, contribution recognition, spending, revenue distribution, proposal thresholds, permission transfer, dispute handling, and dissolution or forking, with a rule editor, change proposals, approvals, execution conditions, permission binding, and version audit. This article explains why it matters, its core features, a typical workflow, its place among other DAO tools, and the limits of a rules DSL.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcRules', 'Governance', 'Rules']
cover: '/images/covers/arcrules-en.jpg'
---

> **Note**: ArcRules is a product concept and target architecture. It is still at the idea stage and has not been launched. The features, rule model, and technical approach described here are target assumptions, not existing products; the specific protocols and implementation still need validation.

Most DAOs have a charter. It is usually a Markdown document in Notion, a README, or a genesis doc, discussed seriously when published and rarely updated afterward. A year later the problems appear: the membership criteria changed but the document did not; the budget cap exists only in the multisig signers' memory; someone questions an expense and cannot find the version that was in force at the time; a newcomer asks how contributions are counted and gets three different answers.

**Charters fail not because they were never written, but because they cannot be updated, interpreted, and cited.** A rule becomes binding only when it is a version you can look up, a change you can deliberate, and a permission you can bind.

## 1. A charter is not a welcome page; it is a citable organizational rule

The questions a DAO must answer look simple, but each corresponds to a real conflict: How do members join and leave? How are contributions recognized? How is money spent and revenue distributed? How much support does a proposal need? How are core permissions transferred? How are disputes handled? How is the DAO dissolved or forked?

A document can describe the answer, but it cannot say which version this is, who approved it, or when it took effect. When rules and permissions are separate, members see a declaration while a different reality is enforced.

ArcRules separates rules into two layers:

- **Principles**: values, goals, and principled commitments. They need discussion, interpretation, and judgment in context.
- **Operating rules**: thresholds, permissions, deadlines, limits, and procedures. They can be structured, and some of them can be machine-checked.

The distinction matters. **Not every rule should become a smart contract**; encoding a judgment such as "what counts as a contribution" only hides the dispute inside code. But leaving "how many votes a certain amount needs" in verbal memory also makes rules ineffective.

## 2. Core features

1. **Rule editor and structure**: organize a charter into sections, clauses, and cross-references, with an owner, scope, and last-confirmed date for each rule. Make it readable by humans first, machine-readable second.
2. **Versioning and diffs**: every change creates a new version with its diff, effective date, and prior versions retained; members can see what a rule said at any point in time.
3. **Rule change proposals**: support drafting, discussion, amendment, and voting, and show a change alongside the other clauses it affects. The process can connect to the proposal system instead of living in chat logs.
4. **Approval and effect conditions**: take effect only on the thresholds, quorum, notice period, and timelock the rules themselves require; emergency amendments need their own clause, a clear deadline, and later confirmation.
5. **Binding rules to permissions**: membership admission, contribution recognition, revenue distribution, proposal thresholds, core permission transfer, treasury limits, bounty acceptance, and committee authority all point to rule versions. When a rule changes, the system flags which permissions and workflows must be updated, so the document and the system do not drift apart.
6. **Execution conditions and a rules DSL**: explore expressing some operating rules in a small, verifiable domain language — for example, "a single payment above the limit requires multisig" or "a proposal passes only at a quorum." The DSL should serve clarity and auditability, not turn all governance into code.
7. **Historical audit and dispute references**: decisions, payments, and disputes cite specific versions; prior versions, approvals, and superseded clauses remain auditable, so later participants can judge what the rules required at the time; dissolution or forking allows a full export.

## 3. A typical workflow: from dispute to rule amendment

The scenario and names below are examples only.

ArcBlog DAO receives two similar translation bounty submissions, one after the other. The current rules say only that "an acceptable translation is eligible for the reward" and do not say how duplicates are handled, so a dispute arises.

1. Both sides make their case in ArcDispute, citing the current rule version and relevant precedents.
2. The reviewer must first establish which rule version applies, then judge quality and submission order.
3. The dispute exposes a gap: the rules need to define submission order, similarity judgment, and reviewer discretion.
4. Someone turns this into a rule change proposal: the draft says merge order controls, and highly similar submissions require a second reviewer.
5. The proposal takes effect after discussion, amendment, voting, and a notice period; the old version remains available.
6. New bounties, acceptance criteria, and dispute decisions then cite the new version.

The value is not more rules. It is that the next dispute can point to a clear basis faster.

## 4. How it composes with other DAO tools

- **[ArcProposal](/en/blog/arcproposal/)** carries the discussion, amendment, and vote on rule changes. After a proposal passes, ArcRules records the new version and effect conditions instead of an administrator editing a document.
- **[ArcDispute](/en/blog/arcdispute/)** handles disagreement over interpretation and application. Dispute records should cite a specific version; if the dispute stems from a missing rule, the outcome can trigger an amendment rather than another one-off ruling.
- Within the full [DAO Tooling Ecosystem](/en/blog/dao-tooling/), ArcRules is the shared reference for authority and process: committee mandates, treasury limits, and task acceptance should all trace to a rule version instead of maintaining separate accounts.

## 5. The role of AI: drafting, checking, and explaining, not legislating

AI can turn a discussion into structured clauses, flag contradictions, undefined terms, and missing exceptions, produce an impact comparison between versions, and simulate the consequences of a threshold change using the organization's own proposal history.

The boundary is clear: AI cannot change an effective rule, substitute a prediction for a vote, or give a legally binding interpretation. Draft clauses need human review, and anything with legal obligations should be confirmed by qualified professionals.

## 6. Business and organizational value

Rule management lowers coordination costs: new members understand sooner how the organization works, contributors and funders can judge whether commitments are stable, and disputes have a firmer basis. For teams offering governance or operations services, an auditable rule history is verifiable work product. Mature rule packages can also serve as templates for community charters, contribution recognition, bounty acceptance, and treasury authority, so new projects do not start from scratch. But a template is only a starting point; copying another organization's rules often copies assumptions that do not fit.

## 7. Risks and limits

- **Rule bloat**: more clauses raise the cost of reading. Clear structure, owners, and periodic cleanup are needed.
- **The illusion of formality**: a DSL and automation create precision, but premises, exceptions, and interpretation can still be ambiguous. Machines can only decide so much.
- **Rule capture**: whoever controls the amendment process, admin permissions, and default interpretation holds real power. Amendment thresholds, timing, and conflict disclosure must be spelled out.
- **Enforcement tension**: rules without enforcement are just text, while mechanical enforcement can produce unfair outcomes. Human review, appeals, and temporary waivers are needed.
- **Legal boundaries**: a charter is not a legal entity, contract, or compliance obligation. Liability, tax, and member rights differ by jurisdiction and cannot be replaced by a technical document.

## 8. An MVP that can be validated

Start with one DAO and five rule sets: membership, contribution, spending, distribution, and proposals. The MVP needs only a rule editor, versions and diffs, change proposals and voting, effect conditions, manual permission-binding prompts, and an audit page; use the DSL for two or three simple policies such as the proposal threshold and the per-transaction spending cap.

The questions are concrete:

- Can members quickly find the rule that is in force, and its version?
- Can permission changes and payments point to the clause they rely on?
- Can a dispute be matched to the rules in force when it happened?
- Did a rule change really go through deliberation, rather than a silent administrator edit?
- Is the prior version still available and understandable?

**The point of rules is not to control people but to make the organization's commitments testable.** If ArcRules only adds documents and does not help members find the basis faster or resolve disputes more easily, it has turned one Markdown file into more Markdown files.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
