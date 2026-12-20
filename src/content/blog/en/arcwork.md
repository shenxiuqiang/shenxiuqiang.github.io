---
title: 'ArcWork: A Decentralized Network for Freelancers and Professionals'
description: 'ArcWork is a concept for a decentralized freelance network: professionals own an independent DID plus verifiable credentials for skills, work history, portfolios, and reviews, while clients discover them through Talent Hubs and contract directly. AI agents can match talent from natural-language briefs. This article covers trust, contracts, payments, and rollout risks.'
pubDate: '2026-12-20'
tags: ['ArcWork', 'Freelance', 'AI Agent', 'DID']
cover: '/images/covers/arcwork-en.jpg'
---

> **Note**: ArcWork is a product concept and target architecture, not a description of shipped functionality. Credential standards, fee levels, settlement methods, and dispute rules still need validation.

A designer builds three years of client reviews on a platform. Move to another platform and the portfolio can be copied, but the reviews and the client relationships start from zero. A freelance career's core asset is trust—and today that asset mostly lives in a platform account.

## 1. A Freelancer's Professional Assets Are Split Across Platforms

Start with what platforms genuinely provide. Upwork, Fiverr, and Zhubajie bring demand, screening, escrow payments, and dispute handling. For many freelancers, platforms remain the main source of income. It would be dishonest to discuss the problems of the platform model as if those benefits did not exist.

The problem is that the platform also owns the relationship: search ranking, commissions, review rules, client communication, and repeat-purchase entry points are all under its control. Leave or switch platforms, and reputation barely travels. Change the rules, and a freelancer's acquisition and income suffer.

Clients face their own costs. Resumes and portfolios are hard to verify independently, reviews are hard to judge, comparing talent across platforms is tedious, and remote work brings contracts, payments, intellectual property, and confidentiality into the picture.

ArcWork starts from a different premise: **professionals own an independent DID and portable reputation, clients discover them through multiple Talent Hubs, and the two sides establish contracts and settlement directly.**

## 2. Competition Is Fierce. Differentiation Has to Be Real

This is a mature, crowded market. A new network that only promises "lower fees" will struggle: platforms offer not just traffic but screening, escrow, arbitration, and brand assurance. Demand discovery is the hardest part of a freelance marketplace to replace, and decentralization does not solve it automatically.

ArcWork's differentiation has to rest on four things:

1. **Trust infrastructure.** Skills, work history, portfolios, and reviews are verifiable and travel across platforms.
2. **Direct relationships.** Clients contract with professionals directly; Hubs provide discovery and services without owning the relationship.
3. **Distribution in the age of AI agents.** A professional's services can be found, compared, and called by different agents, rather than depending solely on one platform's search ranking.
4. **Transparent fees.** Charges map to specific services—referral, verification, escrow, contracts, or arbitration—not to inexplicable ranking costs.

These are goals, not proven conclusions. Decentralization does not automatically lower transaction costs; it may hand back to both sides the trust costs that a platform used to absorb. ArcWork has to demonstrate that, while keeping necessary protections, professionals get more authentic client relationships and clients find the right people more reliably.

## 3. Product Structure: Professional Nodes and Talent Hubs

| Component | Role |
| --- | --- |
| Professional Node | The freelancer's own identity, history, portfolio, service packages, availability, rates, and contract entry point |
| Talent Hub | Aggregates talent by domain, region, language, or enterprise need; provides search, matching, review, and traffic |
| Clients and agents | Publish needs, compare, contract, accept, and pay |
| Trust services | Credential verification, escrow, dispute resolution, insurance, and background checks |

A Professional Node is the professional's own operating node. It records a DID, skills and experience, portfolios and case studies, service scope and rates, availability, past projects, and client reviews, and exposes an agent-readable service description. Not everything has to be public; the professional decides what is visible and what is shared only on request. Portfolios and contract files can live in AFS or on the professional's own node, with only necessary credentials and verification anchors on-chain.

Talent Hubs are the discovery layer. They can be run by industry communities, professional bodies, corporate recruiters, or independent developers—for example, a Hub focused on brand design, cross-border e-commerce operations, or the Japanese market. A Hub may apply its own screening standards, but the same professional can appear in several Hubs. What Hubs compete on is discovery quality and trust services.

## 4. A Complete Project Flow

Picture a company that wants to launch a new website for the Japanese market within four weeks:

1. **The need is expressed.** The client tells an agent the target market, budget range, deadline, required content, and the need for copy in three languages plus front-end delivery.
2. **The brief is structured.** The agent turns the request into deliverables, acceptance criteria, milestones, and constraints for the client to confirm.
3. **Candidates are found across Hubs.** The agent searches for design, localization, front-end, and project management talent, filtering out unavailable or language-mismatched candidates.
4. **Candidates are verified and compared.** It resolves DIDs, examines portfolio provenance, skill credentials, past projects, and client reviews, and compares quotes, delivery timelines, and working models.
5. **Communication and proposals follow.** Shortlisted candidates submit a plan and milestone pricing. The client can ask follow-up questions without sending the full brief to everyone.
6. **The contract is signed.** Both sides confirm scope, acceptance criteria, revision limits, IP ownership, confidentiality, termination terms, and payment milestones.
7. **Work is funded and delivered.** Funds enter escrow by milestone; deliverables and documents are exchanged in the project space, with progress and changes recorded.
8. **Acceptance and settlement close the project.** The client accepts against the agreed criteria and releases each milestone; both sides confirm the project record, producing a review bound to that project.

Hubs provide discovery and agents help organize and compare, but the contracting parties are the client and the professional. Escrow, insurance, or arbitration are options the parties choose; they can reduce risk, but they should not become a reason for a platform to control the relationship.

## 5. Verifiable History, Portfolios, and Reviews

A DID answers "who controls this identity," not "is this person reliable." ArcWork's trust needs at least four layers:

- **Identity.** DIDs for individuals, studios, or companies, plus any delegated relationships.
- **Credentials.** Skill and experience credentials issued by schools, former employers, industry associations, clients, or training providers, with a clear distinction between self-reported and third-party verified claims.
- **Portfolios and experience.** Provenance signatures and timestamps on portfolio items, case studies linked to real projects, and work records confirmed by clients. Projects under NDA can be represented by a verifiable summary or a reference rather than public content.
- **Reviews.** Reviews only after a real project or order is complete, tied to the project record, with controls against fake orders, reciprocal reviews, and malicious ratings. Clients need reputation too; otherwise freelancers face nonpayment and unreasonable changes.

The review system must acknowledge its limits: positive reviews can be cultivated, negative reviews can be emotional, and the quality of creative or advisory work is hard to capture in a score. ArcWork should not become a larger rating board. It should attach project context, acceptance records, and explainable evidence to each review. Reputation can travel across platforms, but the individual should be able to choose the scope, duration, and purpose of disclosure rather than turning their entire work history into a permanent public file.

## 6. Contracts, Payments, and Disputes

ArcWork can provide structured contract templates covering scope, milestones, acceptance criteria, revision limits, IP ownership, confidentiality, termination, and breach. Parts that can be tracked automatically can be handled by software; parts that require judgment go to the parties and arbitration. Agents may review terms and flag risks, but without explicit authority they cannot make legal commitments for a person.

Milestone escrow is a common way to reduce fraud, but it has limits: clients can nitpick acceptance, and freelancers can deliver something that does not match. Clear acceptance deadlines, refund rules, and release rules are therefore necessary. Cross-border payments also require currency conversion, invoicing, tax, and sanctions screening. Stablecoins or ABT may be used in some settings, but only within local law; on-chain payment is not a shortcut around compliance.

Commissions are not inherently wrong. The question is whether they pay for real services and are transparent and comparable. Hubs can charge referral fees, subscriptions, or success fees. But in a network where identity and reputation are portable, fees must keep proving their value; once trust is established, the two sides may naturally work directly. That is not a loophole—it is competitive pressure. A Hub earns the right to charge by providing escrow, contracts, support, insurance, or ongoing client acquisition.

Disputes cannot be left entirely to smart contracts. Many project disputes are subjective and need evidence, professional judgment, and confidentiality. A layered design could include automatic refund rules, third-party expert review, confidential or public rulings, and consequences for bad-faith behavior. Outcomes should be linked to project records, but the full details of every dispute should not be permanently public.

## 7. AI Agents: A New Entry Point and a New Risk

Demand discovery is the core capability of a freelance platform. If agents become the main way users express needs and compare services, the search box matters less, and whether a professional's node can be understood and called by agents becomes the new distribution problem.

Agents can:

- turn natural-language needs into a structured brief;
- search across Hubs, shortlist candidates, and explain the basis for selection;
- read verifiable credentials, portfolios, and past projects;
- compare quotes, availability, and contract terms, and flag risks;
- track milestones, organize deliverables, and propose an acceptance checklist.

The limits are clear. Agents struggle to judge a design's cultural fit, an advisor's judgment, or the long-term maintainability of code. They can be misled by a polished portfolio and can miss unfavorable contract terms. High-stakes projects therefore need human review, and agents cannot sign contracts or release payments without limits. Watch for algorithmic bias too: if an agent only recommends people who look like the last successful project, new and cross-regional talent gets systematically ignored. Query conditions, ranking logic, and recommendation reasons should be explainable and adjustable.

AI is also pushing down the price of translation, basic design, and simple development. ArcWork should not position itself as a cheaper labor market. It should support complex work that requires judgment, accountability, and collaboration, and new categories such as AI automation itself.

## 8. Business Model and Participant Returns

- **Professionals:** a free or low-cost personal node, with optional paid tools for project management, contracts, and payments.
- **Hubs:** referral fees, subscriptions, enterprise talent pools, screening and matching, and clearly labeled promotion.
- **Trust services:** credential verification, background checks, escrow, insurance, arbitration, and compliance.
- **Enterprises and agents:** sourcing, outsourcing, project management, and outcome verification.
- **Infrastructure:** node hosting, storage, identity, and payment integration.

NFT Factory can represent participation for professionals or nodes, but transferability and speculation need careful design. ABT can support incentives or staking only once real project activity exists. If users come only for rewards, the network has not solved the freelancer's actual client problem.

## 9. Mapping to ArcBlock Technology

| Need | Relevant capability |
| --- | --- |
| Identity of professionals, clients, and Hubs | DID, DID Document |
| Skill, experience, and review credentials | Verifiable credentials and records signed by both parties |
| Portfolios and contract files | AFS (encrypted storage, permissioned access) |
| Node connections and authorization | DID Mesh, DID-TLS |
| Service descriptions and agent calls | AUP, MCP, Agent Access |
| Participation records | NFT Factory |
| Settlement, staking, and incentive experiments | ABT and on-chain credentials |
| Platform, node, and reputation rules | Open protocols and governance |

Keep the distinctions clear: a DID is not a skill rating, a verifiable credential is not the diploma itself, and an on-chain record is not the whole contract. Private chats, unpublished work, and client information should stay on nodes or in encrypted storage. On-chain records are suited to identity, credential status, authorization, and necessary settlement proofs.

## 10. A Phased MVP

- **Phase 1: a small two-sided test in one domain.** Choose a trust-sensitive niche such as cross-border brand localization, AI automation implementation, or a specific industry's development outsourcing. Recruit both sides manually and test whether clients will contract directly outside a platform and whether professionals will bring their own clients.
- **Phase 2: portable reputation.** Launch credentials, project-bound reviews, contracts, and milestone escrow. Add a second Hub and test whether reputation and portfolios work across Hubs.
- **Phase 3: open protocols and self-service nodes.** Let third parties create nodes and Hubs, expose agent interfaces, and support cross-platform verification and selective disclosure.
- **Phase 4: agent-driven demand discovery.** Let agents explain, compare, and compose services, and test whether this produces incremental demand beyond the old platforms.

Metrics should include paid projects, repeat purchases, dispute rate, fraud rate, professionals' retained income, client acquisition cost, and agent-matching conversion. **If clients still only find people on their old platforms, ArcWork's value has not been validated, no matter how registrations grow.**

## 11. Cold Start and Risks

- **Cold start.** Supply is relatively easy to recruit; demand is the real bottleneck. Early on, rely on existing client relationships or a specific community, not on the hope that an open network will bring traffic by itself.
- **Competition.** Upwork, Fiverr, and Zhubajie have scale and brand. ArcWork has to prove itself first in a specific domain, language market, or agent distribution channel.
- **Fake reviews and credentials.** Fake orders, identity fraud, account sales, and reciprocal review rings will appear. Real-transaction verification, sampling, revocation, and fraud monitoring are required.
- **IP and confidentiality.** Public portfolios may violate NDAs or expose client information; private portfolios, access control, and authorization records are needed.
- **Payments and cross-border trade.** Chargebacks, late payment, currency, tax, source of funds, and sanctions screening all need compliant solutions.
- **Employment and tax classification.** The legal status of freelancer-client relationships varies by jurisdiction and cannot be ignored.
- **Privacy and permanent reputation.** Portable reputation must not become a permanent file or an abused score; expiry, appeals, deletion, and selective proofs should be supported.
- **Agent risks.** Recommendation bias, erroneous summaries, authority to sign, and data leakage all need explicit authorization and auditing.

## Conclusion: Reputation Belongs to the People Doing the Work

ArcWork is not trying to deny the value of platforms. It asks a concrete question: **if professionals own their identity and portable reputation, clients can discover them through multiple Hubs, both sides contract and settle directly, and agents can assist within authorized limits, will freelance relationships be more stable than an account plus a rating plus platform search?**

Competition will be fierce, and demand will not arrive just because protocols are open. For this direction to work, the premise is not a slightly smaller commission. It is that clients find more trustworthy people and professionals keep the relationships they have built. **Your Work. Your Reputation. Your Relationships.**

---

This article is part of the ArcBlock Open Application Network series. Related reading: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).
