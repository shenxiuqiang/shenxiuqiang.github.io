---
title: 'ArcTeam: Forming Temporary Teams and Collaborating on Talent'
description: 'ArcTeam is a concept for forming temporary teams in DAOs and open-source projects: members present their skills, past contributions, and availability through DIDs and verifiable credentials; projects match them to a brief and assemble a team with tasks, milestones, and revenue terms agreed up front. It is not a job board, but a way to make cross-organization, cross-region project collaboration accountable.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcTeam', 'Talent', 'Collaboration']
cover: '/images/covers/arcteam-en.jpg'
---

> **Note**: ArcTeam is a product concept and target architecture, still at the idea stage and not yet released. The features, economic parameters, and implementation described here are goals, not existing functionality; the protocols, matching mechanisms, and launch scope still need validation.

A DAO decides to build a decentralized photography app. The brief is clear: a React/Next.js developer, a product manager who understands photography, a UI designer, an AI image-processing engineer, and someone for community operations. The budget is approved. Then everyone gets stuck — **no one in the circle fits, and among the strangers who might, nobody knows whom to trust.**

The brief goes out to a few group chats and draws a dozen "happy to take a look." Two weeks later the project has not moved. The problem is not a shortage of talent. The DAO lacks a tool that answers three questions: who can do this, how well, and when are they free?

## 1. Job Boards Were Not Built for DAO Hiring

Traditional recruitment platforms are designed around full-time positions: one résumé for one job, with default assumptions about company background, hierarchy, and salary bands. DAO work breaks nearly every one of those assumptions.

- **Identity is not anchored to an employer.** A contributor may belong to three DAOs at once, with no employer — only a series of collaborations.
- **Trust does not travel.** Reviews on a platform belong to the platform; move to another organization and the record of past contributions stays behind.
- **Time is fragmented.** A developer may put in 10 hours a week, then 30 the next. Recruitment systems have no field for that.
- **The deal and the settlement look different.** Six weeks, five roles, funds released by milestone: that is neither an employment contract nor a simple outsourcing order. Payment may be in stablecoins, fiat, or points, and the rules have to be written before work starts.

Three things therefore have to be handled separately: **discovery**, **verification**, and **agreement**. Job boards mix them into one. Temporary collaboration needs each to be replaceable on its own.

## 2. ArcTeam's Structure: Profile, Brief, Team Room

| Component | Role | Contents |
| --- | --- | --- |
| Talent Profile | The member's own skills and availability record | DID, skills, credentials, past contributions, portfolio, availability, collaboration preferences |
| Match Request | The project owner's brief | Roles, skills, duration, time zones, budget, deliverables, acceptance |
| Team Room | The temporary team's workspace | Roles, tasks, milestones, revenue terms, closing record |

None of the three has to be tied to a central platform; a team can form across organizations and regions, coordinating by time zone and availability. When the work ends, the room is archived and the contribution record returns to the member's profile.

## 3. Core Features

1. **Skill profiles and verifiable credentials.** Members list skills, languages, time zones, availability, and past projects. Skills can be self-reported or credentialed by a school, former employer, client, or project lead. **Self-reports and third-party verification must be labeled separately**; otherwise credentials become just another form of self-promotion.
2. **A structured brief.** Instead of a job ad, the project owner lists deliverables, the time window, how many roles, a budget range, and how the team will work. The more specific the brief, the less matching turns into "whose portfolio looks prettiest."
3. **Explainable matching.** The system presents candidates with reasons: which skill matches, which past contribution is similar, which window is free. Ranking can be adjusted by hand and shows "why this person." A black-box ranking decides who gets income opportunities; DAOs should not accept that.
4. **Team formation.** Members enter the Team Room and settle roles, owners, communication norms, and decision rules. Roles should be few and clear, so that everyone participates but someone is accountable.
5. **Task assignment and milestones.** Tasks carry deliverables and acceptance criteria; milestones carry dates and trigger conditions. That turns "it's basically done" into something discussable.
6. **Revenue terms before work starts.** The team confirms splits, payment points, change procedures, and exit and handover terms, and hands settlement to a tool such as ArcSplit. **Work that never made it into the terms is what turns into a dispute at closing.**
7. **Portable contribution records.** When the project ends, a record confirmed by both sides returns to the member's profile for the next match. This is the most fundamental difference from a job board.

## 4. A Six-Week Project, End to End

Imagine a decentralized photography app needs a temporary team for six weeks (the figures below are illustrative only).

1. **Publish the brief.** The owner lists five roles, weekly hours expected, deliverables, and an illustrative budget.
2. **Generate candidates.** ArcTeam filters by skill, time zone, and availability, marking whether credentials are third-party verified; the owner can also invite people directly.
3. **Confirm and assemble.** A short message exchange or call confirms intent. The team enters the Team Room and settles the split of work, the decision maker, and the sync rhythm.
4. **Write the terms.** Milestones, acceptance criteria, and splits are confirmed (illustrative: development 35%, design 15%, content 20%, product and community 15%, reserve 15%) and connected to ArcSplit.
5. **Collaborate and deliver.** Tasks, files, and changes stay in the Team Room. Milestones are accepted and settled; objections go through the agreed review process.
6. **Close and credential.** Both sides confirm the contributions, members receive portable records, and the Team Room is archived.

## 5. How It Composes With Other DAO Tools

- Distinct from [ArcWork](/en/blog/arcwork/): ArcWork serves long-term professional-service relationships; ArcTeam serves short-term, multi-role project teams. The same person can take projects for years and also join a temporary team when needed.
- Paired with [ArcIdentity](/en/blog/arcidentity/): identity, membership, and credentials come from ArcIdentity; ArcTeam uses them for matching and verification.
- Paired with [ArcBounty](/en/blog/arcbounty/): a task one person can finish alone fits a bounty; work that needs several people under a deadline fits a temporary team.

ArcTeam therefore does not need to rebuild identity, a task market, or a settlement system. It only has to put the right people, the right dates, and clear terms in one place.

## 6. What AI Should and Should Not Do Here

AI fits the work before structure exists: turning a conversational request into roles, skills, time, and budget; producing a shortlist and explaining it when candidates are numerous; reminding the team of milestones and checking for scheduling conflicts.

AI should not make decisions for people. Reliability, communication habits, and cultural fit still need human judgment, and AI should not sign contracts, change prices, or approve payments on its own. Algorithms can also amplify bias: if they keep recommending the kind of person from past successful cases, newcomers, non-native speakers, and contributors from smaller regions will be systematically overlooked. **Matching reasons must be visible, and ranking rules must be adjustable.**

## 7. Why It Matters

For project owners, the value is time saved on "we can't find anyone" and less risk of a bad collaboration. For members, past contributions become visible and portable. For a DAO, a temporary team leaves a record when it ends instead of a relationship that resets.

The business model can be plain: project owners pay per successfully formed team; basic profiles are free; credential verification, advanced Team Room features, and dispute assistance can be paid. Early on, **resist the urge to add token incentives** — if people show up only for the reward, the talent-matching problem has not been solved.

## 8. Risks and Limits

- **Credential inflation.** A credential anyone can issue means nothing. Issuers must be distinguished, issuance grounds recorded, and lookups and revocation supported.
- **Availability spoils quickly.** "Free next week" goes stale; profiles need active updates and confirmation before matching.
- **Employment classification and contracts.** A temporary team may be treated as employment. Contract, tax, and labor-protection rules differ by jurisdiction.
- **Invisible work.** Requirements discussions, code review, and cross-time-zone coordination rarely appear as tasks, yet they are real effort and should be captured in tasks or terms.
- **Internal disputes.** Who did the core design, who slowed the work down? These need evidence records and an appeals process, not a unilateral call by the project owner.
- **Privacy.** A skills profile can reveal work and income information; candidates should choose what is public and to whom.

## 9. A Minimal Viable Start

Do not begin by building a "global talent network." A more realistic MVP: pick one domain, such as photography or AI applications, invite twenty real members to create profiles, connect three to five real projects, and **match people manually**.

The first phase consists of profiles, briefs, and Team Rooms, plus a two-sided closing record; no complex matching or cross-chain payments yet. The questions to validate are specific: will project owners entrust real budget to a temporary team? Will members contribute without an employment relationship? Do the agreed terms reduce disputes at closing? If the answers are yes, add explainable matching and cross-organization credentials.

ArcTeam is not trying to fix "recruiting." It wants a DAO to need people without relying on personal networks and luck. **Get the right people found, make the collaboration explicit, and let the contribution remain.**

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
