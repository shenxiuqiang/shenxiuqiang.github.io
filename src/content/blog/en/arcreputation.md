---
title: 'ArcReputation: A Cross-DAO Reputation Network'
description: 'ArcReputation is a concept for a cross-DAO reputation network: verifiable contribution credentials issued by independent DAOs, presented by domain, source, and context with selective disclosure and revocation, instead of one global score controlled by a central authority.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcReputation', 'Reputation', 'VC']
cover: '/images/covers/arcreputation-en.jpg'
---

> **Note**: ArcReputation is a product concept and target architecture. It is still at the idea stage and has not been launched. The features, protocols, economic parameters, and implementation described here are assumptions to be validated, not capabilities of an existing service.

One developer spends six months maintaining the search module at ArcBlog, ships a booking system for ArcTask, and helps design an advertising component at OpenAds. When another DAO invites that person to lead a new search infrastructure project, the question is not how many followers they have. It is: **Did this work actually happen? Who can attest to it? In which domains has the person been reliable, and which experience is irrelevant to this task?**

Today these questions are usually answered with GitHub links, Discord roles, chat screenshots, and personal impressions. The evidence is scattered across platforms, lacks a consistent source and context, and does not travel with the member. On-chain "reputation scores" have the opposite problem: they compress a complicated history into one number, letting a central authority or a single dispute define a person's entire capability.

ArcReputation builds on contribution records from [ArcContribution](/en/blog/arccontribution/) so that reputation can be carried, queried, and challenged across DAOs. It does not produce a total score. It organizes facts, sources, and assessments into information that supports a decision, and its network consists of independent issuers and verifiers who can validate one another instead of a new central rating agency.

## 1. Why reputation cannot be one score

Suppose a DAO invites someone to own a core module because a dashboard shows "85". That number may blend code, community operations, translation, and early investment. Who chose the weights? If the rating organization shuts down, do the assessments still belong to the member? A single score looks simple but conceals power.

What a DAO actually needs are narrower questions: What has this person delivered in search and backend maintenance? Who issued the claim? What were the scope, duration, and acceptance criteria? Which assessments agree, and which disagree? What is the person willing to disclose?

Reputation should reduce the cost of understanding someone across organizations, not create an unexplained ranking. It can help a DAO decide whether a conversation or a small task is worth starting; it cannot replace trial work and judgment.

## 2. Why ArcReputation deserves to exist separately

When members move frequently between projects, proving capability again and again is wasteful. Developers must find references every time they join a new organization, while DAOs carry the risk of a bad match under asymmetric information. Contributors without governance tokens are especially invisible even when they maintain critical infrastructure for years. ArcReputation lets such records travel across organizations while keeping the scope and source of each assessment, so token holdings do not become the only signal of ability.

## 3. Core capabilities

1. **Verifiable contribution credentials across DAOs.** A DAO can issue a verifiable credential describing a member's role, output, and acceptance result for a specific domain, period, and task. The credential is bound to a DID and includes the issuer, evidence references, and credential status.
2. **Capability views by domain.** Profiles separate search, frontend, documentation, community, security, and operations. Domain definitions can vary between DAOs.
3. **Source and context.** Every credential states the issuer, task, contribution period, acceptance basis, review type (self-reported, peer-reviewed, or DAO-reviewed), and validity period.
4. **Selective disclosure by the member.** Reputation should not expose a full history by default. A member can show an organization only the two or three credentials most relevant to the current task, or prove that they completed a multi-month project in a domain without naming the project or its payment.
5. **Preserved history and revocation.** Credentials can be amended, renewed, suspended, or revoked. Revoking an incorrect credential leaves a record of the issuance, revocation, and reason so that verifiers know a correction occurred. History should not be silently rewritten, and revocation should not hide a dispute; members also need an appeal path.
6. **Independent assessments by multiple DAOs.** Each DAO issues assessments under its own standards. A verifier sees several independent assessments with different weights, not one authoritative score. Negative assessments need scoped claims, retained evidence, a right of reply, and an appeal process; they must not become a permanent cross-organization blacklist.
7. **Explainable queries and access control.** For any query, the system should record who viewed which credentials, when, and why. Members can refuse requests that are not relevant. Any summary shown externally must trace back to original credentials rather than an unexplained model output.

## 4. A typical flow

Suppose a developer, Lin, applies to maintain the payments module at ArcTask. Lin presents three credentials with a DID: the ArcBlog credential for search module maintenance, the ArcTask assessment for a booking system delivery, and a peer review. The ArcTask lead verifies the issuers and credential status, reviews acceptance summaries, and finds that one credential has been revoked with a correction notice. The remaining evidence supports an interview but does not prove that Lin understands payment clearing.

ArcTask therefore starts with a bounded task and records the result as a new credential. Lin does not have to disclose the full history. ArcBlog does not have to issue a total score; it only has to stand behind the facts it signed.

## 5. How it composes with other tools

- **[ArcIdentity](/en/blog/arcidentity/)** supplies the DID, keys, and identity view; reputation credentials attach to an identity rather than a platform account.
- **[ArcContribution](/en/blog/arccontribution/)** records tasks, reviews, and evidence, which are the raw material for reputation credentials. ArcReputation organizes, presents, and queries that material across organizations.
- **[ArcDAO Agent](/en/blog/arcdao-agent/)** can, with authorization, collect relevant credentials, identify evidence gaps, and draft summaries with citations. It cannot replace a human hiring or authorization decision.

This reflects the open-composition principle of the [DAO Tooling Ecosystem](/en/blog/dao-tooling/): tools connect through open interfaces instead of folding identity, contributions, reputation, and decisions into one large platform.

## 6. The role and limits of AI

AI is well suited to turning scattered credentials into a cited summary, comparing evidence against a role description, and flagging expired or revoked credentials. It must stay within limits: it should not infer from names, geography, or unrelated history; generate a hidden "overall score"; issue credentials; or amplify bias. AI can speed up a query, but the judgment still belongs to issuers and verifiers.

## 7. Commercial and incentive value

DAOs save repeated due diligence. Contributors can accumulate portable records of their work. The ecosystem can find contributors more easily. Revenue could come from issuance, verification, or query services, but charging for a better ranking or selling reputation would destroy the purpose of the network.

## 8. Risks and boundaries

- **Issuer credibility**: A credential proves that someone issued a claim, not that the claim is true. Issuers need safeguards against collusion, mass issuance, and favor-based reviews.
- **Privacy**: Contribution records may contain contracts, compensation, or personal data. They should not go on-chain or be public by default; selective disclosure, data minimization, and revocation need to be designed together with verification.
- **False harm**: Negative assessments may involve labor disputes or bias. They need time limits, evidence standards, a right of reply, appeal, and correction.
- **Newcomer barriers**: Members without a history should not be excluded. Reputation should help discover potential, not become a gate.
- **Technical cost**: Verification, status management, and cross-node queries must be usable; otherwise they only add work for contributors.

## 9. A testable MVP

A better starting point is one DAO issuing and one DAO querying in a single domain, with a small set of credentials. Run DID binding, selective disclosure, verification, revocation, and appeal through one recruitment reference. Measure whether the process saves time, identifies revoked credentials, and resolves disputes, not how many credentials were issued.

Conclusion: ArcReputation is not trying to answer "How much is this person worth in the DAO world?" It is trying to answer "Who, in which domain, based on what task and evidence, believes this person has done what?" When multiple independent organizations can answer that question reliably, reputation stops being one organization's database and becomes shared infrastructure for collaboration across DAOs.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
