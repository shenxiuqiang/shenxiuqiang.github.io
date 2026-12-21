---
title: 'ArcDAO: A Decentralized Organization Management Platform'
description: 'ArcDAO is a concept for decentralized organization management: every DAO gets an independent organization space for members, roles, multi-level permissions, contribution records, multisig, and governance. It does not require a token and can be combined with ArcIdentity, ArcProposal, and ArcTreasury. This article covers the product logic, a typical workflow, the role of AI, and the minimum viable path.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcDAO', 'Organization', 'DID']
cover: '/images/covers/arcdao-en.jpg'
---

> **Note**: ArcDAO is a product concept and target architecture. It is still at the idea stage and has not been launched. The features, governance models, and implementation described here are target assumptions, not existing products; the specific protocols, economic parameters, and implementation still need validation.

Open source projects usually have a code repository, a chat group, and a list of members, but rarely a real organization layer. When someone joined, what permissions they hold, and why they left often survive only in an administrator's memory. Once a project has a budget, tasks, and external partnerships, the gaps become visible: who can approve spending, who can remove a member, who can sign on behalf of the organization, and whether membership is simply token ownership?

ArcDAO starts from the idea that a DAO should be treated as a real digital organization, not a list of token holders. It gives each project an independent organization space that brings members, roles, permissions, rules, contributions, and relationships into one traceable structure. It does not require a token, and it does not treat token balance as the only source of authority.

## 1. Why the Organization Layer Needs to Stand Alone

Most teams coordinate through a repository, a chat group, and a spreadsheet. That works early on, but the gaps are clear: invite links replace formal joining and leaving, outsiders cannot tell who represents the organization, membership, content, and financial permissions are scattered across tools, and switching tools erases the history of contributions and access.

On-chain voting answers "how to decide" but not "who is eligible, how roles are defined, and who executes the decision." An organization layer belongs between those questions. This need is even more direct for open source projects and public-interest groups that do not issue a token: they still need member management and budget approval, but they have no governance token to rely on.

## 2. Core Capabilities

**1. An independent organization space.** Configure a name, charter, governance rules, and an external identity. The space can be deployed or moved independently instead of living as a tenant on someone else's platform.

**2. Joining, inviting, and leaving.** Support applications, invitations, and identity verification. When a member leaves or is removed, roles and permissions are revoked while signed historical records are retained.

**3. Roles and multi-level permissions.** Define roles such as Founder, Maintainer, Developer, Contributor, and Treasurer, and break permissions down into member management, content publishing, proposal creation, payment initiation, transaction signing, and other operations. Default to least privilege and leave a record for every key action.

**4. Contributions and organization history.** Link tasks, proposals, evaluations, decisions, and financial activity into verifiable records. This is not a simple contribution score; it is traceable evidence that later incentives and reputation can draw on.

**5. Relationships between DAOs.** Support cooperation, sponsorship, delegation, joint projects, and parent-child relationships. Both sides confirm the relationship publicly, without merging their members, rules, or funds.

**6. Multisig and financial operations.** Link multisig accounts and configure who can initiate a payment and who must co-sign. By design, ArcDAO does not hold private keys and does not replace a treasury tool.

**7. Configurable governance models.** The model can vary by the type of decision instead of being fixed for the whole organization:

| Model | Suited to |
| --- | --- |
| One-person, one-vote | Communities and public-interest organizations |
| Contribution-weighted voting | Open source software projects |
| Token voting | Organizations with an explicit token economy |
| Multisig authorization | Finance and critical operations |
| Delegated voting | Larger organizations |
| Hybrid governance | Large projects and cross-organization collaboration |

**A DAO without a token can still govern itself.** Membership can come from a DID, an invitation, contributions, or verifiable credentials. A token is simply a source of weight that some organizations choose; it should not be ArcDAO's default premise.

## 3. A Typical Workflow (Illustrative Scenario)

Imagine that ArcBlog, an open source blog project, uses ArcDAO to create an organization space. The founder adds the charter, invites two maintainers, and grants them member management and content publishing permissions; a finance lead can initiate payments. An outside developer joins with a DID and becomes a Contributor. After completing a search module, the developer has the task and code links recorded by a maintainer.

A proposal for multilingual support is handled in ArcProposal, while budget approval and multisig payment run through ArcTreasury; ArcDAO keeps the link between the authorization and the result. When the developer later leaves, permissions are revoked but the contribution record remains. ArcBlog can also establish a partnership with ArcTask, without merging either organization's members, rules, or funds. This is an illustrative scenario and does not describe a real project or an implemented feature.

## 4. How It Composes with Other DAO Tools

In the [DAO Tooling Ecosystem](/en/blog/dao-tooling/), ArcDAO owns only the organization layer. Identity and credentials can come from [ArcIdentity](/en/blog/arcidentity/), so one person can participate in multiple organizations with a DID. Decisions and voting go to [ArcProposal](/en/blog/arcproposal/), and funds, budgets, and multisig go to [ArcTreasury](/en/blog/arctreasury/). All three can be deployed independently and replaced as needed.

Interoperability depends on standard interfaces for organizations, members, roles, proposals, and assets. If switching tools means losing history, ArcDAO is just another centralized administration panel.

## 5. The Role of AI

AI can generate role and permission templates, draft charter clauses, flag roles that have been vacant for too long or permissions concentrated in too few hands, summarize membership changes and decisions, and serve as a guide for new members.

But granting or revoking roles, changing rules, and approving funds must be confirmed by authorized people. Suggestions need to explain their basis, keep logs, and allow human veto. Otherwise, AI becomes a new shadow administrator.

## 6. Business and Incentive Value

For a project, the value is a visible organizational structure at low cost: members know where they sit, partners can verify roles, and contributors leave with a portable record. For the ecosystem, common interfaces let new projects, funders, and service providers discover and collaborate, and allow third parties to offer nodes, templates, deployment, or charter consulting without locking up the organization's data.

In the longer run, a project can start with members and roles, then add proposals, budgets, and more complex governance as real needs appear, rather than building an entire governance system on day one.

## 7. Risks and Boundaries

Transparency does not mean making everything public: member lists and identity information need role-based disclosure. Being on-chain does not automatically make something legal: verifiable records should be separated from personal data and contractual responsibility, and ArcDAO does not turn a DAO into a legal entity by itself.

Governance can be captured by a few people: multisig signers, roles, and contribution weights can all concentrate, so term limits, revocation, audits, and appeals are needed. One-person, one-vote must resist Sybil attacks; token voting must resist capital dominance; contribution weights must resist gaming.

Leaving, mistakenly granted roles, contribution disputes, and credential revocation all need a correction process. Writing every rule into an immutable contract while leaving no room for human judgment is not decentralization; it is freezing mistakes in place.

## 8. Minimum Viable Path

The first release should cover one main line: create an organization space, join and leave with a DID, configure three to five roles and their permissions, keep signable contribution records, connect one multisig flow, and implement two governance models, one-person, one-vote and contribution-weighted voting. Charters, cross-DAO relationships, and AI suggestions can come later.

The question is not how many organizations registered. It is whether a project can stop maintaining its member list in a spreadsheet, whether a member can use their history to explain why they belong, whether a dispute has rules, records, and a responsible person when it arises, and whether the organization can keep running after moving to another deployment.

Treating a DAO as a digital organization means making membership, permissions, and responsibility clear before talking about tokens, voting, and incentives. ArcDAO aims to be that layer.

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
