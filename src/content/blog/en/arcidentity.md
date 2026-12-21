---
title: 'ArcIdentity: DAO Member Identity and Contribution Credentials'
description: 'ArcIdentity is a concept for verifiable identity and contribution credentials in DAOs: anchored by a DID, it turns membership, skills, contributions, task completion, and endorsements into selectively disclosable credentials, with cross-DAO verification, appeals, and corrections. Identity is not owned by a single organization, and one negative assessment should never become a permanent ban. This article covers design principles, core capabilities, composition, and boundaries.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcIdentity', 'Identity', 'VC']
cover: '/images/covers/arcidentity-en.jpg'
---

> **Note**: ArcIdentity is a product concept and target architecture. It is still at the idea stage and has not been launched. The features, credential types, and privacy design described here are target assumptions, not existing products; the specific protocols, economic parameters, and implementation still need validation.

The same developer may maintain the search module in ArcBlog, contribute to the booking system in ArcTask, and do design work for OpenAds. Every time they join an organization, they resubmit material, explain their experience, and wait to be recognized. After they leave, their earlier contributions are hard for the next collaborator to see. DAOs face the same problem: they do not know an applicant's history, so they rely on personal recommendations or token balances, and their member lists live inside one tool that has to be rebuilt whenever governance software changes.

ArcIdentity is not trying to issue everyone a single universal score. It separates identity, membership, capability, and contribution into credentials that can be verified, carried, and corrected. With a DID as the anchor, it turns the claim "who did what, in which role, in which organization, and when" into a verifiable statement.

## 1. Why Identity Cannot Be Owned by One DAO

In a centralized community, identity is granted by the platform and disappears when the platform is left behind. A chain address proves control of an address, not what its owner has done. If membership exists only in one DAO's database, leaving becomes expensive: the organization can freeze your history, other organizations have to ask you for documents, and one disputed assessment may be read as a verdict on every organization you have worked with.

The deeper problem is that different layers are mixed together: identity (who I am), credentials (which issuer attests to what fact), reputation (judgments from multiple organizations in different contexts), and authorization (whether the current organization admits me to a role). When those layers are collapsed, a decision made by one organization looks like a global fact. **Membership is local authorization. Identity is not owned by any single DAO, and one negative assessment should never become a permanent ban on participation.**

ArcIdentity therefore does not decide admission. It provides verifiable evidence and the means to verify it.

## 2. Core Capabilities

**1. A DID identity anchor.** Users participate in multiple organizations with the same DID without registering a new account in each DAO. Organizations can verify the DID, credential ownership, and authorization relationships.

**2. A DAO membership credential.** Issued by a DAO, it records the role, join date, term, and status, and supports expiry, renewal, and revocation. When a member leaves, the credential status is updated while the history remains traceable.

**3. Skill and professional capability credentials.** Issued by organizations, employers, educational institutions, or clients, they describe the capability, its basis, and the scope of work. They should not be pure self-declaration; ideally they link to work samples, tasks, reviews, or tests.

**4. Project contribution and task completion credentials.** These record the task, deliverable, acceptance result, and date. It is important to separate the fact that something was completed from the judgment of how well it was done.

**5. Endorsements and multi-source reputation.** Every endorsement and evaluation keeps its source, context, and date, and is issued independently by different organizations. Reputation is shown by domain rather than compressed into a mysterious cross-DAO total.

**6. Cross-DAO verification and selective disclosure.** With verifiable credentials (VCs), a verifier can confirm the issuer and the credential status without contacting the original organization's administrator. The holder discloses only what the situation requires, such as "was a maintainer," without handing over a complete history.

**7. Appeals, correction, and revocation.** A credential can be recorded incorrectly, an evaluation can become outdated, and an organization can make a mistake. Holders need a way to object, and issuers need a way to correct, revoke, or annotate a credential. The correction itself should be visible rather than silently rewriting history.

## 3. An Illustrative Workflow

Imagine a developer completes ArcBlog's search module. ArcContribution records the task, code, and acceptance result, and ArcBlog issues a contribution credential stating the role, date, and delivery. When she applies for a collaboration with ArcTask, she presents only her DID, skill credentials relevant to booking systems, and recent contributions, without submitting her entire history. ArcTask verifies the issuer and credential status without contacting the ArcBlog administrator.

If she disputes an evaluation, she can appeal to ArcBlog. After review, an incorrect credential is corrected or revoked, and the historical status is kept with a note. This is an illustrative scenario, not a process that has already been launched.

## 4. How It Composes with Other DAO Tools

In the [DAO Tooling Ecosystem](/en/blog/dao-tooling/), ArcIdentity is the credential and verification layer. [ArcContribution](/en/blog/arccontribution/) records raw contributions and evidence, [ArcReputation](/en/blog/arcreputation/) aggregates assessments from multiple organizations and domains, and [ArcDAO](/en/blog/arcdao/) uses verified membership and role claims for local admission and permissions.

ArcIdentity should not take over member management. Whether a DAO admits someone and what role it grants are still decided by that organization's own rules. ArcIdentity supplies verifiable material so the decision relies less on guesswork.

## 5. The Role of AI

AI can map work and tasks to skill categories, point out missing evidence, help a holder assemble only the credentials a situation needs, or organize an appeal into a timeline. It can also flag obviously contradictory records for the issuer to review.

But AI must not issue credentials, decide reputation, or determine access, and it must not score people with undisclosed metrics. Its output should cite specific evidence, leaving room for human review and appeal. Personal credentials should not be used for model training or cross-organization profiling without explicit consent.

## 6. Business and Incentive Value

Portable credentials reduce repeated proof. DAOs recruiting contributors, project teams forming, and funders reviewing grants all need to judge strangers, and collecting material from scratch every time is slow and unreliable. Contributors do not have to re-explain the same experience, and organizations do not have to lock member data inside their own systems to preserve trust.

This creates a new division of labor: DAOs, teams, and clients can be issuers, and verifiers can offer screening, auditing, or recommendation services based on credentials. The value comes from lower coordination and verification costs, not from selling an opaque total score.

## 7. Risks and Boundaries

**Privacy.** Selective disclosure with VCs is not anonymity. Credentials can leak the issuer relationship, timing, or organization identity, and several credentials can be correlated. Personal data should generally not be placed on a public chain, and disclosure scope and retention periods need to be configurable.

**Issuer trust.** Verifying a signature proves who issued a credential, not that its content is true. Low-quality issuers, conflicts of interest, and paid certification can all pollute the system. Evidence standards, multiple sources, transparent criteria, and appeals are necessary.

**Negative records.** Confirmed serious misconduct may need to be recorded because other organizations have a legitimate safety interest. But a record should describe the facts, its scope, and its duration, and it should allow appeal and correction. Removing a member is one organization's decision; it is not an industry-wide ban.

**Keys and gaming.** Losing a DID key can make credentials unusable, and recovery mechanisms must not recreate a central authority that can take over an identity at will. Mutual-endorsement circles, bulk issuance, and fake accounts inflate reputation, so evidence must be shown and any single source must have limited weight.

## 8. Minimum Viable Path

The first release can do four things: bind a DID; issue, verify, and revoke one type of DAO membership credential; issue one type of contribution credential with evidence; and support one selective-disclosure and appeal flow. It should connect first with ArcDAO and ArcContribution, deferring universal reputation scores and a complete skill taxonomy.

The questions to validate are concrete: can a member complete verification without contacting the original administrator? Can a verifier tell a fact from an evaluation? Can an incorrect record be corrected? Do credentials still work after a migration or tool change? Can a holder disclose less without losing the opportunity?

The failure mode of an identity system is not that nobody uses it. It is that it keeps people out. ArcIdentity aims to make trust portable and keep judgment in context, not to turn a person into a permanent file.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
