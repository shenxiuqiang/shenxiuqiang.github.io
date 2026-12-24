---
title: 'The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration'
description: 'AI makes applications cheaper to build, and open source makes code reusable. What determines whether an ecosystem lasts is collaboration, governance, and value distribution. This article maps an open collaboration stack of 19 independent DAO tools, how they compose, how to avoid rebuilding the same thing, and the opportunity of a DAO as a Service Network.'
pubDate: '2026-12-21'
category: 'product'
series: 'dao-tooling'
seriesOrder: 1
tags: ['DAO', 'Open Collaboration', 'ArcBlock', 'AI Agent', 'Open Source']
cover: '/images/covers/dao-tooling-en.jpg'
---

AI is lowering the cost of producing applications. With AI, a developer may soon build a marketplace, blog, community, or hotel booking system.

That raises an often overlooked question: **if every team uses AI to build a similar application, and all of them open source the code, does an ecosystem automatically emerge?**

Not necessarily. Open source makes code available. It does not automatically solve collaboration, operations, governance, or value distribution. A project can have many developers but no effective collaboration mechanism; many contributors but no fair way to share revenue; many users but no sustainable operating income.

This is the argument we made in [Code Is No Longer the Moat — Ecosystems Are](/en/blog/code-is-not-the-moat/): as the cost of generating software falls, what becomes scarce is ecosystem collaboration, governance, and the ability to keep operating.

The answer this article proposes is: **a complete DAO Tooling Ecosystem.**

It is not a "company management suite." It is organized around the questions a decentralized organization faces from formation to long-term operation: how to organize members, discuss and set rules, allocate work, manage funds, record contributions and distribute rewards, and evaluate outcomes to keep improving.

Around these questions, I have envisioned 19 DAO tools that can be deployed independently and composed with one another. This article explains why they need to exist, maps the products, shows how they fit together, and discusses priorities and risks.

> **Note**: All 19 tools below are product concepts still at the idea stage and have not been launched. Features, economic parameters, and implementation are target assumptions, not existing products or a settled development plan. ArcWork was previously introduced as a freelance network; this article also discusses its role in DAO collaboration.

## 1. Why Is Open Source Not Enough?

Open source lets others use, review, improve, and fork your code. But if an ecosystem has only code, without ongoing maintenance and shared operation, it is still easy to copy.

Decentralized applications can build another kind of moat:

| Component | Problem it solves | Mechanism |
| --- | --- | --- |
| Open Source | Code, interfaces, protocols, and data formats are open | Reuse, review, improvement, forking |
| DAO Governance | Participants jointly decide the project's direction | Proposals, discussion, delegation, decisions |
| Collaboration | Developers, designers, and operators can work across organizations | Tasks, bounties, temporary teams |
| Incentives | Participants receive a fair return | Contribution records, rewards, revenue sharing |
| Shared Network | Applications share protocols, tools, discovery channels, and services | Hubs, public assets, service networks |

A moat comes from accumulated contributors, collaboration relationships, service networks, and trust, not static code. **Open source lets others copy your code; a DAO gives more people a reason to build, maintain, and operate the project together.**

A DAO does not eliminate competition. It lets competition happen on common protocols and an open ecosystem: different teams can build different products on the same protocol and compete on user experience, service quality, and expertise instead of rebuilding infrastructure.

## 2. What Does a DAO Need? Six Categories and 19 Products

A DAO is not just "voting" and a "treasury." It is closer to a complete digital organization, needing organization, governance, collaboration, funds, contribution, and cross-organization collaboration — plus AI-native capabilities.

### 2.1 Organization and member management

- [ArcDAO: A Decentralized Organization Management Platform](/en/blog/arcdao/): create a DAO space and manage members, roles, permissions, governance rules, and multisig accounts; supports one-person-one-vote, contribution-weighted, token, delegated, and hybrid governance, and explicitly does not require every DAO to have a token.
- [ArcIdentity: DAO Member Identity and Contribution Credentials](/en/blog/arcidentity/): use DID, verifiable credentials, and contribution proofs so members can carry their identity, skills, and history across DAOs.

### 2.2 Decision-making and governance

- [ArcProposal: A Proposal and Voting System for DAOs](/en/blog/arcproposal/): a complete flow from proposal, discussion, and voting to execution tasks, budgets, and result verification, not just a page showing vote counts.
- [ArcCouncil: Committees and Delegated Authority](/en/blog/arccouncil/): let technical, product, finance, security, or community committees make decisions efficiently within clear authority, with terms, budget limits, revocation, and audit.
- [ArcRules: DAO Charters and Rule Management](/en/blog/arcrules/): make charters versioned, reviewable, and executable rules; rules can bind to permissions and some can become machine-enforced policies, while complex judgment remains human-discussed and appealable.

### 2.3 Collaboration and task management

- [ArcWork: A Decentralized Network for Freelancers and Professionals](/en/blog/arcwork/): although its earlier article focused on freelancing and talent matching, in a DAO context it can also handle projects, tasks, claiming, delivery, acceptance, and contribution records.
- [ArcBounty: An Open Bounty Marketplace for Contributions](/en/blog/arcbounty/): focused on publishing, claiming, delivering, accepting, and settling bounties; AI can help break down requirements and draft acceptance criteria, while final acceptance still needs human review and appeals.
- [ArcTeam: Forming Temporary Teams and Collaborating on Talent](/en/blog/arcteam/): assemble temporary teams from different organizations based on skills, credentials, prior contributions, and availability to cooperate on a project with agreed revenue terms.

### 2.4 Funds and value distribution

- [ArcTreasury: DAO Treasury Management](/en/blog/arctreasury/): accounts, multisig, multi-chain assets, budgets, spending requests, approvals, automatic payments, and financial reports, making funds transparent, traceable, and authorized.
- [ArcSplit: Automated Revenue Sharing](/en/blog/arcsplit/): automatically calculate and execute revenue distribution by fixed shares, task contributions, transaction contributions, promotion results, contribution points, or milestones.
- [ArcGrant: DAO Grants and Fund Management](/en/blog/arcgrant/): publish grant programs, receive applications, review, vote, disburse by milestones, verify outcomes, and report on fund use.
- [ArcRoyalty: Ongoing Revenue and Royalties for Open Source](/en/blog/arcroyalty/): explore voluntary revenue sharing when open source components are used in commercial applications. It must be clear that open source licenses do not themselves require users to pay royalties; sharing must rest on voluntary licensing, commercial agreements, or service contracts.

### 2.5 Contribution, reputation, and incentives

- [ArcContribution: Contribution Records and Evaluation](/en/blog/arccontribution/): record code, design, documentation, answering questions, content, promotion, and coordination, and evaluate quality, impact, maintenance responsibility, and peer review rather than commit counts or token holdings.
- [ArcReputation: A Cross-DAO Reputation Network](/en/blog/arcreputation/): verify contribution credentials across DAOs, show reputation by domain, source, and context, let members choose what to disclose, and allow appeals and corrections for incorrect credentials.
- [ArcReward: Contribution Rewards and Incentive Distribution](/en/blog/arcreward/): connect contributions, tasks, rewards, and revenue, and support points, stablecoins, tokens, and NFTs. Proof of contribution and economic reward should be designed separately.

### 2.6 Cross-DAO cooperation and public assets

- [ArcFederation: DAO Federations and Cross-Organization Collaboration](/en/blog/arcfederation/): support cooperation agreements, joint proposals, joint projects, shared funds, resource exchange, revenue sharing, and cross-organization disputes.
- [ArcCommons: A Platform for Open Source Commons](/en/blog/arccommons/): register common assets such as UI, identity, payments, booking, search, files, AI tools, smart contracts, and protocol specifications, and track usage, dependencies, maintainers, and vulnerabilities.
- [ArcDispute: Dispute Resolution for DAOs](/en/blog/arcdispute/): handle disputes over task acceptance, contribution rewards, revenue distribution, spending, and member behavior; different disputes need different evidence standards and review mechanisms, not just a majority vote.

### 2.7 AI-native capabilities

- [ArcDAO Agent: An AI Operations Assistant for DAOs](/en/blog/arcdao-agent/): read authorized organizational, proposal, task, financial, and contribution data to answer questions, generate summaries, and prepare tasks and reports; fund transfers, rule changes, member penalties, and major decisions must still follow authorization rules with human approval and audit.

These 19 tools are not feature modules to be packed into one giant platform. They should be like nodes in an open application network: **independently deployable and callable as services by other applications.**

## 3. Do Not Turn DAO Tools Into a New Centralized Platform

Packing all 19 functions into one DAO admin dashboard would create another centralized platform.

A more reasonable approach is an open application network:

- Each DAO can use its own ArcDAO node.
- Each DAO can choose its preferred task, treasury, and revenue-sharing applications.
- Contribution records and reputation can be called as independent services.
- AI agents can read and operate on authorized data through standard interfaces.
- Tools connect through DID, DID Mesh, AFS, AUP, MCP, NFT Factory, ABT, and other infrastructure.

The key is **standardized interfaces**: any DAO tool can provide a common description of organization, members, proposals, tasks, contributions, treasury, payments, and authorized operations. Other tools and AI agents then do not need adapters for every application.

This is also why DAO tools themselves should be decentralized applications rather than features in a SaaS platform: **they can run independently, compose with one another, and serve as public services instead of platform modules.**

For more on application nodes, Factories, discovery Hubs, and standard interfaces, see [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).

## 4. DAO as a Service Network: DAOs Can Be Service Providers Too

Traditional SaaS is a company providing software services to users.

A **DAO as a Service Network** envisions a group of independent DAOs jointly providing a complete digital service through open protocols.

For example, a decentralized application that needs to build and operate long-term could choose:

- ArcDAO for organization management;
- ArcWork for development collaboration;
- ArcBounty for task bounties;
- ArcTreasury for fund management;
- ArcSplit for revenue distribution;
- ArcCommons for shared components;
- ArcDAO Agent for AI management and daily operations.

These tools can be operated by different teams and DAOs and connected through protocols. A DAO does not have to build every management tool; it can call services provided by other DAOs and pay per usage or per service agreement. The organizations providing the services can earn ongoing revenue.

This makes a DAO more than a way to manage an organization; it can also be a **service provider** on the open internet. That may be the real market opportunity for a DAO tooling ecosystem.

Of course, this raises new questions: how is service quality guaranteed? How is cross-organizational data authorized? How are fees settled? Who resolves disputes? These require interface standards, service ratings, dispute mechanisms, and exit paths, not just "we all use DID."

## 5. How Do We Avoid a Flood of Duplicate Applications?

If every DAO builds identity, treasury, task, and distribution tools from scratch, the ecosystem will produce a great deal of duplication. I suggest two mechanisms:

**Open Source Commons + DAO Stewardship.**

It has five principles:

1. **Reuse first, rather than rebuild**: before starting a project, search the shared component catalog; use or improve mature components first.
2. **Allow forks, but encourage collaboration**: anyone can fork, but must make upstream relationships, licenses, and contribution sources clear; good improvements can flow back upstream.
3. **Public infrastructure is maintained by DAOs together**: identity, payments, search, and other shared components need not be maintained separately by every application; a specialized DAO can maintain them.
4. **Allow specialized competition**: different DAOs can build different products on the same open protocols and compete on user experience and service quality.
5. **Link contribution to revenue**: DAOs and individuals maintaining shared components should have opportunities to earn from commercial use, grants, and maintenance contracts.

An important principle:

> **Open source is the foundation of public collaboration, not a demand for unpaid labor. A DAO is the organizational mechanism that lets shared assets be maintained sustainably and operated fairly.**

## 6. AI-Native: Let AI Participate in Operations Without Taking Over Governance

Traditional DAO tools often just move company management software on-chain. In the AI era, DAO tools should be AI-native from the start.

AI can handle a great deal of repetitive work:

| Tool | What AI can handle |
| --- | --- |
| ArcDAO | Suggest organization structures and permissions |
| ArcProposal | Summarize discussions, extract disputed points, draft proposal summaries |
| ArcWork | Break down tasks, match contributors |
| ArcBounty | Draft acceptance criteria, assist with deliverable checks |
| ArcTreasury | Generate financial reports, detect anomalous spending |
| ArcSplit | Calculate revenue distribution under existing rules |
| ArcContribution | Aggregate code, documentation, and operational contributions |
| ArcCommons | Detect duplicate projects, recommend existing components |
| ArcDispute | Organize evidence, draft dispute summaries |

But one boundary must be clear: **AI must not have governance rights by default.**

Operations involving fund transfers, rule changes, member penalties, and major decisions must follow the DAO's authorization rules and retain human approval and audit. AI can suggest, organize, remind, prepare, and execute authorized operations, but it must not bypass governance because "it is smarter."

## 7. Which Ones First? Roadmap and Priorities

I would not build all 19 tools at once.

From commercial value and real usage frequency, priorities could be:

1. **ArcWork + ArcBounty**: solve development collaboration, task bounties, and contributor incentives; starting from open source projects is the easiest path to real usage.
2. **ArcSplit**: solve revenue distribution after multi-person collaboration for DAOs, open source projects, creator teams, independent applications, and service networks.
3. **ArcCommons**: build a shared component catalog and maintenance mechanism to reduce duplicate work and create shared open source assets.
4. **ArcProposal**: provide proposals, discussion, voting, execution, and audit as the governance entry point for DAOs.
5. **ArcDAO Agent**: let AI participate in operations, lower management costs, and help small organizations keep running.

The whole direction could be treated as an independent open source project group, tentatively called **OpenDAO Stack**. A possible phased roadmap:

| Phase | Products | Main goal |
| --- | --- | --- |
| Phase 1 | ArcDAO, ArcProposal | Establish the organization and governance foundation |
| Phase 2 | ArcWork, ArcBounty | Establish cross-organization collaboration and task incentives |
| Phase 3 | ArcTreasury, ArcSplit | Establish finance and revenue distribution |
| Phase 4 | ArcContribution, ArcReputation | Establish contribution and reputation |
| Phase 5 | ArcCommons, ArcFederation | Establish cross-DAO public assets and organizational networks |
| Phase 6 | ArcDAO Agent | Realize AI-native organizational operations |

In practice, I would keep the initial scope even smaller: first make DAO, proposal, task, bounty, acceptance, and payment work end to end. That tests whether anyone wants to use it, instead of starting with a large governance system.

## 8. Risks and Boundaries

DAO tools are not an answer to everything. They themselves need scrutiny.

- **Governance participation**: many proposals does not mean members will discuss and vote; low turnout can leave a few active people in effective control.
- **Token voting**: token holdings are not contributions. DAO tools should support contribution weights, multisig, delegation, and hybrid governance rather than defaulting to "more money, more votes."
- **Quantifying contribution**: commit counts, hours, and the volume of AI-generated code are not value; quality, impact, maintenance responsibility, and peer review must participate.
- **Incentive gaming**: reward mechanisms can be gamed by task farming, contribution farming, or short-term behavior; acceptance, spot checks, appeals, and reputation constraints are needed.
- **AI overreach**: AI reads organizational data and executes authorized operations; it must not bypass permissions, fund approvals, or dispute mechanisms.
- **Legitimacy of arbitration**: arbitration is not just majority vote; technical delivery, commercial contracts, and member behavior need different evidence standards, review mechanisms, and appeal processes.
- **Funds and security**: multisig, automatic payments, cross-chain assets, and automated revenue sharing require security audits, limits, and emergency pauses.
- **Tool fragmentation**: too many tools with inconsistent interfaces make configuration costly; standards, defaults, and composability matter.
- **Law and compliance**: the legal personality, tax, labor, securities, privacy, and fund-management rules for DAOs differ by jurisdiction; open tools do not remove legal responsibility.

**A DAO does not eliminate organizational problems. It puts them into a more transparent, verifiable, and participatory framework.**

## Conclusion: DAO Tools Are Infrastructure, Not an Accessory

AI solves production efficiency, open source solves technical sharing, DAOs solve organizational collaboration, economic mechanisms solve long-term incentives, and open networks solve application discovery and interconnection.

Only when these five come together can a new ecosystem distinct from the centralized internet emerge.

More importantly:

**DAO tools are not an accessory to a decentralized application ecosystem. They are its infrastructure.**

If these 19 tools can grow as independent, open source, composable, and interconnected applications, they can serve the ArcBlock ecosystem as well as global open source communities, independent developers, small software companies, and various collaborative organizations.

This also echoes the direction of ArcBlock's Open Application Network: applications are nodes, protocols are connections, and collaboration and distribution mechanisms determine whether an ecosystem can last.

---

**Follow-up**: Robert Mao challenged this article on X, and I responded in [AI Makes Developers Less Scarce — Governance More Scarce](/en/blog/ai-dao-governance/).

Related reading: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/), [Code Is No Longer the Moat — Ecosystems Are](/en/blog/code-is-not-the-moat/).
