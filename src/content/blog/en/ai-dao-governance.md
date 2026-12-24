---
title: 'AI Makes Developers Less Scarce — Governance More Scarce: A Reply to Robert Mao'
description: 'Robert Mao argued on X that with AI, one person plus an agent can build almost anything, so most DAOs may lose their purpose. This article responds: AI lowers the cost of production, not the cost of credible coordination. Open source gives verifiability and exit; governance decides who operates, sets rules, and shares value. DAO tooling should shift from crowdsourcing development to governing public assets.'
pubDate: '2026-12-21'
category: 'insight'
series: 'dao-tooling'
seriesOrder: 21
tags: ['DAO', 'AI Agent', 'Open Source', 'Governance', 'ArcBlock']
cover: '/images/covers/ai-dao-governance-en.jpg'
---

Earlier I published [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/), which discussed 19 DAO tools. After reading it, ArcBlock founder Robert Mao ([@mave99a](https://x.com/mave99a)) posted a very direct response on X:

![Robert Mao’s reply on X to The DAO Tooling Ecosystem (in Chinese)](/images/posts/ai-dao-governance/robert-comment.webp)

> “This DAO — I think most of it has already become meaningless in the AI era. With one person and an AI agent, any idea can be built directly. There is no need to use any incentive to recruit people or crowdfund. This is the huge change brought by the AI era. In the past, the most important thing in an ecosystem may have been ‘developers’; now they may have become the least important.”

I read this carefully. It is not a generic dismissal of DAOs. It captures a real change: **AI is reshaping the relations of software production.**

So this article first responds to the parts I agree with, and then explains why I think his conclusion skips a step.

## 1. Where I Agree With Robert

**If a DAO exists mainly to “recruit developers” and “crowdfund the launch,” AI will greatly reduce its value.**

A software project once needed product managers, designers, frontend and backend engineers, testers, and operations staff. It required assembling a team, assigning tasks, paying salaries or tokens. Much of the early DAO narrative was built around exactly this: use tokens to incentivize developers, use bounties to find contributors, use crowdfunding to raise development funds.

When AI can compress that work into “one person plus an agent,” the necessity of that model declines. That is a fact.

I also agree with Robert's point about developers, with one qualification:

**As scarce labor that writes code, the developer's importance is indeed declining. As maintainers, integrators, operators, and rule-makers, developers have not disappeared — their roles are being redistributed alongside those of users, service providers, and agents.**

So I do not think every DAO has meaning. On the contrary, I agree with an implication of Robert's argument: **most DAOs centered on token prices, fundraising, and recruiting developers really will lose meaning in the AI era.**

If the DAO tools in my previous article were only about moving “finding people” on-chain, they would also be replaced by AI.

## 2. Cheap Production Does Not Make Governance Unnecessary

But “one person plus an agent can build a product” and “an open ecosystem does not need rules” are two different questions.

**A product and an ecosystem are not the same thing.**

One person plus an agent can build a product. But for other users to use it, other developers to integrate it, other service providers to invest in it, and other agents to call it, they need to believe one thing together: **the rules will not be changed arbitrarily by one person.**

There are three kinds of costs that AI does not automatically remove:

| Costs AI lowers | Costs AI does not automatically lower |
| --- | --- |
| Writing code, tests, and documentation | Users' trust in rule stability |
| Generating interfaces, prototypes, and design | Confidence for multiple parties to invest resources |
| Breaking down tasks and generating reports | Operational responsibility, incident handling, and dispute resolution |
| Copying and forking a project | Legitimacy and predictability of rule changes |

AI lowers the cost of **execution**, not the cost of **legitimacy**.

A developer can quickly write an open protocol, but why would an external team put its customers, data, and revenue on it? If the protocol is controlled by one person, outside participants cannot be sure: will the rules change next time? Will the revenue share change? Will the interface be closed? That risk is not solved by writing code faster.

This is the leap in Robert's argument: **moving from “development becomes cheaper” to “governance becomes unnecessary” implicitly assumes that governance is only an incentive mechanism in the development process.** But governance is not just “asking people to write code.” It also answers: who has the authority to decide? Who bears operations and incident responsibility? How is revenue shared? Who resolves disputes?

## 3. Open Source Gives Exit; Governance Gives Voice

Open source matters, but I think its role needs to be described accurately.

**What open source provides first is verifiability and the ability to exit.**

Users can inspect the protocol, check the implementation, and verify records. Developers can build on it, fork it if necessary. Service providers can avoid lock-in to a single platform. This is the right of exit. It is especially important for decentralized applications where users entrust identity, assets, data, and long-term relationships.

But exit alone is not enough.

If every disagreement ends with everyone forking their own branch, open source becomes fragmentation rather than collaboration. **To cooperate, there must be a mechanism through which participants can express, discuss, decide, and bear the consequences.** That is the right to voice. It is governance.

So I would revise what I said before:

- Open source makes collaboration **possible**; governance determines whether it can **last**.
- Open source provides **verifiability and exit**; governance provides **rules, operations, distribution, and accountability**.
- Open source is not a sufficient condition for collaboration. It is only the infrastructure that makes collaboration possible.

Open source does not automatically bring collaboration. A project with open code but no governance can easily become “code is public, decisions are closed, value goes to a few.” Conversely, governance without open source is just a closed platform with a different organizational label.

## 4. Why Governance Matters More in the AI Agent Era

Robert's “one person plus an AI agent” is an important change, but AI agents will also become participants in the network.

If a third-party agent wants to call a service, it needs to know: are the service's rules stable? How are permissions delegated? How are pricing and revenue sharing calculated? Are calls auditable? If the controller can change the rules at any time, the agent and the service provider face platform risk.

This is the same trust problem human users face, except the counterparty has expanded from “people” to “agents.”

At the same time, AI can lower the cost of governance itself. It can:

- summarize discussions and extract points of dispute;
- break down tasks and match contributors;
- generate financial reports and detect anomalous spending;
- aggregate contributions and assist with audits;
- organize dispute evidence and produce summaries.

So I do not think future governance has to rely on large-scale voting. A more likely form is: **a small number of humans make value judgments and key decisions, AI handles execution, organization, and monitoring, and the rules are public and the records verifiable.**

But AI cannot automatically provide legitimacy. It can execute a decision, but it cannot answer on a community's behalf why that decision is right. **AI lowers the execution cost of governance; it does not automatically create the moral authority of governance.**

## 5. I Also Need to Revise a Few Things I Said

Robert's challenge made me rewrite several of my statements:

| What I said before | A more accurate statement |
| --- | --- |
| Open source is necessary for broad adoption | For decentralized applications where users entrust identity, assets, and data, open source is one of the foundations for lower verification and exit costs; adoption still depends on experience, network effects, and operations |
| Closed source creates many duplicate competitors | Closed source forces every team to rebuild the trust layer and public infrastructure; open source plus governance keeps improvements in a shared upstream |
| Open source will bring help, including operations and rule-making | Open source creates opportunities to participate; operations, rules, and distribution need governance mechanisms to realize them |
| Developers have become the least important | As scarce labor writing code, developers are less important; maintainers, integrators, operators, and governance participants are more important |

This is not shrinking the case for open source; it is describing it accurately.

**Open source is a competitive strategy and a trust strategy, but it is not a guarantee of collaboration.** Collaboration needs licenses and rules; it needs code and governance.

## 6. DAO Tooling Should Shift Its Center of Gravity

If we accept Robert's judgment, the priorities among the 19 tools in my previous article should also change.

**Relatively lower priority:**

- Some scenarios for [ArcBounty](/en/blog/arcbounty/), [ArcTeam](/en/blog/arcteam/), and [ArcGrant](/en/blog/arcgrant/) whose main purpose is “finding developers” and “building from scratch.”

**Relatively higher priority:**

- [ArcCommons](/en/blog/arccommons/): shared components, dependency relationships, and joint maintenance of open source assets;
- [ArcRules](/en/blog/arcrules/): rule versions, permission changes, and governance procedures;
- [ArcContribution](/en/blog/arccontribution/) and [ArcReputation](/en/blog/arcreputation/): who maintained the shared layer, who made key modules usable, who handled operational problems over the long term;
- [ArcTreasury](/en/blog/arctreasury/) and [ArcSplit](/en/blog/arcsplit/): funding for maintenance, security, audits, operations, and public goods;
- [ArcDispute](/en/blog/arcdispute/): dispute handling and appeals;
- [ArcDAO Agent](/en/blog/arcdao-agent/): AI-assisted governance, not AI replacing governance.

**Repositioned:**

ArcBounty, ArcTeam, and ArcGrant should not disappear, but they should serve **maintenance, security audits, documentation, translation, integration, and public goods** more than “building a new product from scratch.”

Because when writing code becomes cheap, what may become scarce is: **Who is willing to maintain it over the long term? Who bears operations and incidents? Who distributes revenue fairly? Who makes the rules trustworthy?**

These are exactly the questions DAO tooling should address in the AI era.

## 7. Boundaries: Not Every Application Needs a DAO

I am very willing to concede this: **not every application needs a DAO.**

One developer plus AI can build a great personal product. A small team can maintain a project entirely through a company, a foundation, or bilateral agreements. A DAO is only one form of governance, not the only answer.

If:

- there is no shared public asset that multiple parties need;
- there is no long-term investment from third parties;
- there are no rules and revenue splits that require joint decisions;
- there are no cross-organizational operations and disputes;

then a DAO may be unnecessary overhead.

I also do not think governance is better when it is heavier. **Good governance should be as light as possible, and AI should help make it lighter rather than add process.** The governance form of the future may not be called a DAO. It may be a foundation, a cooperative, a committee, protocol governance, or a hybrid of a few human decision-makers plus AI execution.

But whether it is called a DAO or not, the question does not disappear: **when an open project is no longer fully controlled by a single person or company, who decides the rules?**

## Conclusion: AI Gives Execution, Open Source Gives Exit, Governance Gives Trust

Robert said that in the past the most important thing in an ecosystem may have been developers, and now developers may have become the least important.

I agree with the first half, but would revise it to:

**Developers are no longer important as “scarce labor writing code”; credible governance has become more scarce.**

AI makes production cheaper, open source makes verification and exit cheaper. But for an open ecosystem to last, it still needs a mechanism through which multiple parties can decide together, bear responsibility together, and share value together.

- AI provides execution;
- open source provides exit;
- governance provides voice and accountability;
- missing any one of the three, they do not automatically become an ecosystem.

One person plus AI can start a product; but an open ecosystem ultimately needs **a rule that does not belong to any single person or company.**

That may be the real place of DAO tooling in the AI era: not “crowdsourcing development” and “fundraising tools,” but a **governance layer for open public assets**.

Thank you to Robert for the challenge. It made me narrow my claims, and it also made me more certain: what is truly scarce is not code, but credible governance.

---

Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/), [Code Is No Longer the Moat — Ecosystems Are](/en/blog/code-is-not-the-moat/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).
