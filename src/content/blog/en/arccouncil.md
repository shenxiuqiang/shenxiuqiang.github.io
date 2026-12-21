---
title: 'ArcCouncil: Committees and Delegated Authority'
description: 'ArcCouncil is a product concept for managing DAO committees and delegated authority: it defines membership, terms, scope of authority, budget limits, multisig approvals, and revocation for technical, product, finance, security, and community committees, so not every decision needs a full vote while accountability stays traceable. This article covers the problem, core features, a typical workflow, how it composes with other DAO tools, and an MVP path.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcCouncil', 'Governance', 'Delegation']
cover: '/images/covers/arccouncil-en.jpg'
---

> **Note**: ArcCouncil is a product concept and target architecture. It is still at the idea stage and has not been launched. The features, authority model, and economic parameters described here are target assumptions, not existing products; the specific protocols and implementation still need validation.

The default mental image of a DAO is that every decision is voted on by every member. But an organization that is simultaneously maintaining an open-source project, funding grants, and handling security vulnerabilities soon runs into reality: issues accumulate faster than voting attention. Members do not have time to read the technical detail, turnout declines, and small expenses wait weeks for a decision.

The other path is just as dangerous: hand permissions directly to a few core members. Efficiency improves, but the organization starts to depend on individual goodwill. Members do not know who decided what, within which limits, or why. Authority cannot be recalled, and when a responsible person leaves, the permissions remain with the old wallet.

**ArcCouncil starts from a different premise: the problem is not delegation itself, but whether authority is written down, bounded, revocable, and recorded.**

## 1. Committees address efficiency and accountability, not a workaround for governance

Without formal committees, delegated authority does not disappear. It moves into private chats and the tacit understanding among a few long-serving members, where it is harder to audit and harder to revoke. ArcCouncil aims to turn that informal power into an institutional object the organization can see.

It distinguishes two kinds of decisions:

- **Governance decisions**: amending the charter, forking, the overall budget, and who holds core permissions. These should be made by members or by the higher body defined in the charter.
- **Delegated decisions**: specific matters executed within existing rules and budgets. These can be assigned to a committee, but the scope, limits, duration, and reporting method must be explicit.

A committee is not a small board of directors. It is a trustee with an expiry date. Technical, product, finance, security, and community committees typically handle architecture, version priorities, budget and spending, vulnerability response, and membership and events respectively; the charter decides the exact allocation.

## 2. Core features

1. **Committee creation and mandate**: each committee has a name, purpose, scope of responsibility, reporting line, and lifespan. It is not a role label; it is a queryable statement of delegated authority.
2. **Members, terms, and conflicts**: record appointments, terms, alternates, and removal rules. Members disclose relevant interests and recuse themselves where necessary.
3. **Scope and budget authority**: set limits by matter type and amount, including a per-transaction cap, a period total, an expiry date, and explicit exclusions. Anything beyond scope goes back to a proposal or a higher body.
4. **Multisig approval**: decisions are executed through a multisig or an equivalent signing policy, with signers, thresholds, and timestamps recorded. A multisig key should not sit in a chat tool as a shared mnemonic.
5. **Revocation, expiry, and access recovery**: when a member is removed, a committee expires, or a member becomes unreachable, permissions should be recovered. Emergency authority must carry an expiry date.
6. **Decision records and reports**: every decision links to the authorizing clause, its rationale, the vote, dissenting views, and the actual result; a readable report follows at the end of each period. **The record is not decoration. It is what lets later members reconstruct why money was approved.**
7. **Relationships between committees**: define who may propose, review, escalate, or veto. For example, the technical committee flags risk to the security committee and the finance committee reviews over-budget requests; the charter resolves jurisdictional conflicts rather than the stronger party.

## 3. A typical workflow: security vulnerability response

The amounts and thresholds below are examples only.

1. Vulnerability information enters a private channel of the security committee so exploit details are not exposed publicly.
2. The committee first checks ArcRules for the scope of authority and the current budget available for this category.
3. The committee creates a decision record: severity, interim mitigation, repair scope, proposed payment, and the eventual disclosure plan.
4. If the request is within authority, the committee approves it by multisig — for example, a hypothetical rule allowing up to 2,000 USDC per emergency repair. ArcTreasury releases the funds.
5. After the fix, the committee files a report covering actual spending, the outcome, and longer-term changes that members should vote on.
6. Members may request a review. If the cost or response exceeds authority, it must go through the proposal process. The charter may set a disclosure window, but confidentiality cannot become a permanent excuse.

Efficiency comes from not convening a full vote for every response; accountability comes from being able to trace each step back to its authorizing clause.

## 4. How it composes with other DAO tools

- **[ArcRules](/en/blog/arcrules/)** is the source of authority: which committees exist, what they may do, their limits, and who can revoke them all live in the rules. ArcCouncil does not create power on its own.
- **[ArcTreasury](/en/blog/arctreasury/)** executes and records: once a committee approves, funds move according to budget and payment rules, and the treasury verifies limits and evidence.
- Matters beyond scope, rule changes, or cross-domain issues should go to a proposal. A passed proposal can create, adjust, or dissolve committees, closing the loop from governance mandate to committee execution to treasury settlement.
- In the larger picture, these tools are part of the [DAO Tooling Ecosystem](/en/blog/dao-tooling/).

ArcCouncil should not become a chat app for committee members. Discussion can happen anywhere, but decisions must return to a queryable record.

## 5. What AI can and cannot do

AI is well suited to checking and organizing: verifying whether a request falls within scope, flagging expiring terms or conflicts of interest, compressing long discussions into decision summaries, drafting periodic reports, tracking unusual spending, and answering questions such as “who approved this payment, and under which clause?”

The boundary is equally clear: AI cannot vote, sign, approve, revoke authority, or add and remove members, and its risk warnings are not audit conclusions. The final judgment remains with people and multisig.

## 6. Business and organizational value

ArcCouncil does not generate revenue directly, but it lowers the threshold for an organization to expand its budget and delegate work. Without credible authority structures, each expense must either squeeze into a full vote or fall into undocumented decisions by a few people. For small DAOs it saves every member time; for operations or finance service teams, clear records make the service auditable and replaceable rather than a new invisible power center.

## 7. Risks and limits

- **Oligarchy**: delegation can calcify into a closed circle. Term limits, periodic confirmation, recall procedures, and permission recovery are required.
- **Conflicts of interest and capture**: committee members may be vendors or beneficiaries; disclosure, recusal, and outside review are required.
- **Transparency versus security**: security details may need to stay private for a time, but that does not mean forever. Disclosure deadlines and redaction rules are needed.
- **Emergency powers**: a vulnerability or payment crisis can justify temporary expansion of authority. It must be limited in amount and duration and reviewed afterward.
- **Accountability gaps**: when committees pass responsibility to each other, the charter must define an escalation path; otherwise an efficiency tool becomes a delay tool.
- **Records are not accountability**: if overreach has no consequence, the record is just form. Real accountability needs the charter, the treasury, and members' power of recall.

## 8. An MVP that can be validated

Start with one DAO and two committees. The MVP should include only what is necessary: committee creation, membership and terms, scope, multisig approval records, expiry and recovery, a decision log, and periodic reports. Leave cross-DAO networks and token mechanisms out for now.

The test is not whether the committee page looks good. The questions are:

- Does the time from proposal to execution actually shrink?
- What share of decisions are found to exceed authority and redirected to a proposal?
- Can every related payment be traced to its authorization and approval?
- Can ordinary members find out who approved what, and does access end when a member leaves?

**If a committee makes decisions faster while making it harder for members to see what happened, it has simply moved opacity into a more formal room.** ArcCouncil tests another possibility: not every decision is voted on, but every delegated decision can be traced and revoked.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
