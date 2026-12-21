---
title: 'ArcRoyalty: Ongoing Revenue and Royalties for Open Source'
description: 'ArcRoyalty is a concept for open-source sustainability: when commercial applications use open-source components, voluntary commercial revenue-sharing agreements could support original maintainers, core contributors, derivative contributors, ecosystem promoters, and public infrastructure maintainers. This article makes clear that open-source licenses do not require royalties and examines the mechanism, composition, and risks.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcRoyalty', 'Open Source', 'Royalties']
cover: '/images/covers/arcroyalty-en.jpg'
---

> **Note**: ArcRoyalty is a product concept and target architecture, still at the idea stage and not yet released. The features, flows, and economic parameters described here are proposals that require validation; they do not represent an existing product. Specific protocols, economic parameters, and implementation approaches still need to be validated.

Open-source licenses answer "may I use this?" They do not answer "who pays for its long-term maintenance?" A widely used component may be supported by only two maintainers handling security fixes and compatibility, while commercial applications enjoy its stability. Imagine an open-source component used by one hundred commercial applications (an illustrative assumption, not a statistic): that says the component is useful, but it also magnifies the maintenance burden.

Donations and sponsorship matter, but they are often voluntary, fragmented, and unpredictable. ArcRoyalty explores a different path: **when a commercial application chooses to opt in, a clear, workable agreement channels part of its commercial revenue or support fee to maintainers and contributors over time.** Within the [DAO Tooling Ecosystem](/en/blog/dao-tooling/), it is about cash flow for open-source projects, not one-off bounties.

## 1. A License Grants Use, Not a Maintenance Budget

Maintenance is a long-term responsibility: dependency upgrades, security fixes, documentation, issue triage, releases, and community support never stop. A license permits commercial use; it does not generate a budget. Companies are often willing to pay, but they lack a clear service contract, a revenue-sharing rule, and a trustworthy settlement mechanism.

## 2. The Boundary Comes First

This is not a license-reform project. **An open-source license does not obligate users to pay royalties to the original author.** Licenses such as MIT, Apache, and GPL do not create a payment obligation merely because usage grows; ArcRoyalty should not be used to collect usage fees retroactively or to tie license compliance to participation in a revenue-sharing plan.

It can only rest on voluntary licensing, an explicit commercial agreement, or a service contract. A user who does not join the plan can still use the software under the original license. A participant follows the agreed scope, fees, reporting, and exit terms. Any specific share is a negotiated outcome, not a default obligation.

## 3. Who Should Get Paid

If revenue goes only to the founder, the problem of undervalued maintainers and forgotten contributors reappears. A sharing plan should at least address how these roles participate:

- **Original maintainers**: the people who started the project and keep maintaining it, though they are not necessarily the only ones who deserve support.
- **Core contributors**: people who consistently submit code, review changes, fix security issues, or maintain the release process.
- **Derivative project contributors**: authors of ports, adapters, documentation, integrations, and long-term compatibility work.
- **Ecosystem promoters**: people who provide training, migration help, translations, community answers, and integrations.
- **Public infrastructure maintainers**: mirrors, CI, test facilities, security scanning, and other shared layers that many projects depend on.

Roles are not titles. Contributions and responsibilities need public records and periodic review; the rules must handle contributors who leave, disappear, or disagree, and cannot simply reward the founders.

## 4. The Mechanism: An Opt-In Commercial Revenue-Sharing Agreement

ArcRoyalty does not change licenses. It provides an optional agreement framework and settlement process. A plan defines its scope, revenue base, payment method, allocation shares, contributor list, reporting cycle, and terms for changes and exit.

Payment could take the form of a revenue share, a fixed support fee, a support contract, or dual licensing, but both sides must choose voluntarily. For example, a commercial application might agree with maintainers on a 5,000 USDC annual support fee, distributed under public rules (an illustrative figure, not a quote or commitment). Settlement could use stablecoins, but currency choice, exchange-rate risk, tax, and compliance need separate review.

### AI Can Help, but Cannot Sign for People

AI could map dependency graphs, connect products that use a component to its maintainers, organize contribution records and contract summaries, and flag missing reports or anomalies. But legal obligations, attribution, and signatures must be confirmed by humans. Automatically scanning dependencies is not the same as automatically collecting royalties, and false positives could harm legitimate open-source use.

## 5. An Illustrative Flow

Imagine the maintainers of an open-source component library launch a voluntary plan (an illustrative flow, not a real project):

1. They register the project, license, versions, and dependencies in ArcCommons and publish the plan: scope, contributor list, allocation rules, reporting, and exit terms.
2. A commercial application voluntarily signs, agreeing on a support fee or revenue share and confirming that non-signatories remain under the original license.
3. The application reports attributable usage and pays on a regular cycle.
4. ArcRoyalty calculates the amounts, and ArcSplit distributes them to contributors.
5. Disputes follow the agreement or a dispute process. If the application exits, future payments stop, but the original license still applies.

## 6. How It Composes with ArcSplit, ArcCommons, and ArcContribution

- [ArcCommons](/en/blog/arccommons/) registers licenses, versions, dependencies, and public-asset information, which is the basis for identifying which products use which components.
- [ArcSplit](/en/blog/arcsplit/) distributes agreed revenue to contributors under the rules, but it does not decide who counts as a contributor.
- [ArcContribution](/en/blog/arccontribution/) records contribution history, quality, and maintenance responsibility to inform the list and shares, but automatic scoring should not replace negotiation.

Keeping these separate prevents licenses, contribution evaluation, and revenue sharing from collapsing into an uncontestable black box.

## 7. The Reason to Pay Must Be Real

For maintainers, recurring revenue supports maintenance time and makes security fixes less dependent on goodwill. For commercial applications, payment buys support, compatibility, responsiveness, clarity on compliance, and reduced risk. If the only pressure is moral, voluntary programs will struggle to scale. **Give payers real value before talking about the scale of sharing.**

ArcRoyalty does not argue that every open-source project should commercialize. Some fit donations, some fit commercial support, and some should be maintained by a company's own team. ArcRoyalty is a tool for people who choose a commercial relationship. Whether a platform would charge for plan administration or settlement, how it would charge, and who would bear the cost all need experimentation and legal review.

## 8. Risks and Boundaries

- **Legal and compliance**: licensing, contracts, tax, cross-border payments, stablecoins, and sanctions must be assessed by jurisdiction. OSI-approved open-source licenses cannot be turned into mandatory fees, and voluntary agreements cannot be packaged as license conditions.
- **Attribution and double counting**: dependencies, versions, derivative projects, and revenue bases can all be disputed. There must be room to explain, review, and exit.
- **No "free rider" stigma**: commercial users who do not join the plan are exercising the rights the license grants them. They should not be portrayed as unethical.
- **Governance imbalance**: lead maintainers may control the list and the shares. Contributor turnover, maintainers going inactive, and settlement of historical contributions need pre-agreed rules.
- **Reporting and privacy**: commercial revenue and usage data can be sensitive. Verification should not become blanket surveillance of customers.
- **Administrative cost**: when amounts are small, signing, reporting, and distribution can cost more than they bring in.

## 9. Start with One Component and One Plan

An MVP could start with a component that has a clear commercial support relationship, using a manually verified contributor list and a simple agreement to run signing, reporting, settlement, distribution, and disputes. There is no need to rush into automated dependency scanning or on-chain enforcement.

Test first: do commercial users join voluntarily, and can they explain the value? Are reports and payments on time? Do contributors accept the allocation rules? Are administrative costs manageable? Can non-participants still use the software freely? If there are no willing payers, or if the rules only work through legal threats, the model does not stand.

ArcRoyalty is not a tax on open source. It is a test of whether **voluntary, transparent, workable agreements can give maintainers ongoing support when commercial applications genuinely benefit from their work, without changing the freedom open source gives everyone.**

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
