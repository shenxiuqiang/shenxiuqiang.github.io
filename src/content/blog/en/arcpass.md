---
title: 'ArcPass: A Decentralized Ticketing and Events Network'
description: 'ArcPass is a concept for a decentralized ticketing and events network in which organizers run their own event nodes, issue tickets as rule-bearing digital credentials, and manage participation records with DIDs, while Hubs aggregate events across platforms, resale, refunds, price caps, and revenue splits follow issuance rules, and AI agents discover events within user-authorized interests; this article covers the product structure, trust mechanisms, business model, and a phased roadmap.'
pubDate: '2026-12-20'
tags: ['ArcPass', 'DID Mesh', 'NFT', 'Ticketing']
cover: '/images/covers/arcpass-en.jpg'
---

> **Note**: ArcPass is currently a product concept. This article describes a target architecture, product logic, and phased validation plan; it does not present unbuilt features as existing capabilities. Specific protocols, economic parameters, and launch scope still need validation.

Ticketing is not especially friendly to organizers or audiences: commissions, fees, settlement cycles, and refund rules are set by platforms, scalpers and fake tickets keep reappearing, and the relationship between organizer and audience all but disappears once the event is over. ArcPass starts from a direct premise: **organizers should own their event nodes and audience relationships; a ticket should not be a QR code controlled by a platform, but a verifiable credential that carries admission rights, transfer rules, and membership benefits.**

Damai, Eventbrite, and Ticketmaster have shown how efficient the platform model is at payments, ticketing, validation, and customer service. ArcPass will not try to copy them head-on on day one. It starts with events that have flexible rules, close audience relationships, and the hardest time getting platform placement: independent music shows, exhibitions, training, and offline salons.

![ArcPass concept illustration: a music festival, a mobile ticket, transferable credentials, and an events network](/images/posts/arcpass/arcpass-concept.webp)

> Above: the ArcPass concept illustration, showing festival tickets, verifiable credentials, transfers, and event discovery.

## 1. The pain: the relationship ends when the ticket is sold

For organizers:

- Commissions, fees, and settlement cycles are opaque; cash flow follows the platform's timetable.
- Traffic and ranking rules are controlled by the platform; even your own channel and regulars must buy through it.
- Audience data and the ability to re-engage belong to someone else. When the event ends, the relationship ends.
- Supporting platforms must handle payments, issuance, validation, customer service, refunds, and disputes, so they tend to cover costs through uniform rules and high commissions. That mechanism makes sense for large commercial shows, but **not every event benefits from joining the same centralized system**.

For audiences:

- It is hard to get tickets, easy to overpay, and possible to buy counterfeits; transfers are cumbersome and refund deductions are unclear; participation records and membership benefits are scattered across platforms.
- Off-platform resale is risky: you can be scammed, or buy a ticket that has already been used or issued twice.

## 2. Why now, and why decentralization

AI has made it much faster to assemble an event page, ticketing, validation, and membership features; a small organizer no longer needs a large platform just to sell tickets. The second shift is the credential model: **NFTs give a ticket a unique identifier, allow transfer rules to be issued with it, and make ownership and state verifiable.**

But be clear: **an NFT does not by itself solve scalping, counterfeiting, or privacy.** If you only replace a QR code with a freely tradable image, scalpers get more excited. If attendee identities, contact details, or seat assignments are written into a public ledger, ticketing creates new privacy risks. ArcPass is about the rights model, not "turning tickets into collectibles": a credential should express who has the right to enter what session, when, and how, and under what conditions it can be transferred, refunded, and split.

The chain should carry only the necessary issuance commitments, ownership, state, and settlement; personal data, order details, and support records stay with the organizer or an authorized system.

## 3. Product structure: event nodes, credentials, Hubs, and users

### Event Node: the organizer's own event system

An event node is the operational unit an organizer deploys. It holds events and sessions, ticket tiers and inventory, issuance rules (transfer, refund, price cap, revenue split), validation and admission, refunds and support, and the audience relationship it manages under user authorization. The organizer signs issuance documents and validation rules with its DID and can publish the same event to its website, community, and multiple Hubs.

### Ticket / Pass: the carrier of admission, benefits, and rules

A Pass needs at least:

- an event and session identifier and a unique serial number;
- ticket tier, zone or seat, and benefits (admission, membership, workshops, and so on);
- issuance commitments: transferability, transfer count and time window, price cap, refund window, revenue split;
- fulfillment state: valid, transferred, used, refunded, revoked;
- the relationship between issuer and validator.

**No personal information on-chain.** Names, ID documents, and phone numbers belong to the organizer or an authorized service provider. At entry, the validator only needs to prove "this holder may enter." For events that require real-name registration, identity matching can happen at the validator and return only a minimal result to the credential state. Selective disclosure or zero-knowledge proofs could reduce disclosure further, but that remains a design direction to validate, not an existing capability.

### Hub: the open discovery layer for events

A Hub can be a general ticketing service, a city events guide, a music/theatre/exhibition/sports Hub, a training/education Hub, or a community Hub. It aggregates events, sessions, remaining inventory, and rules, and supports search, comparison, recommendation, and distribution. The same event can appear in several Hubs; **the organizer does not hand issuance rights or the audience relationship to the Hub**. A Hub must not alter the organizer's prices and rules when presenting the event; it only decides whether and how to distribute it.

### User DID: participation credentials and portable identity

Users hold tickets and participation credentials with a DID or a custodial wallet. After an event, the participation record can be kept as a portable credential: which shows, workshops, or competitions you attended, and which memberships you earned. These records are visible to organizers only with the user's authorization; they are not a public social feed.

## 4. A complete flow: an independent music festival

1. **Publish**: the organizer deploys an event node and sets sessions, tiers, issuance limits, transfer rules, the refund window, price caps, and revenue splits, signing these commitments with its DID.
2. **Distribute**: the organizer's website, community, and several Hubs display the event; the payment method is decided by the organizer and a compliant payment provider.
3. **Buy and issue**: a unique credential is issued in the "valid" state and bound to the user's DID; supply is constrained by the issuance cap.
4. **Transfer or resell**: the rules determine whether transfers are allowed, how many times, the price cap, and whether only official resale is permitted. On completion, the original credential is invalidated or transferred and the state is updated atomically, preventing one ticket from being sold twice.
5. **Refund**: within the window, the ticket is refunded under the stated fee, invalidated, and returned to inventory; after the window or after use, it is refused under the rules.
6. **Admission**: the validator verifies issuer, credential state, and holder control; redemption is a one-time state change. If connectivity is poor, a pre-signed offline credential can be used, provided revocation lists are synchronized.
7. **After the event**: participation credentials and entitlements are delivered. The organizer retains the ability to stay in touch with consent, and the user takes their event history with them.
8. **Disputes**: fake tickets, duplicate entry, refund failures, and resale disputes follow pre-agreed evidence rules; liability boundaries among organizer, ticketing service, and payment/insurance providers are agreed in advance.

## 5. How transfer, refund, price caps, and revenue splits execute

| Rule | How it is expressed at issuance | Execution and verification | Practical limit |
|---|---|---|---|
| Transfer | Allowed or not, count, time window, membership-only | State registry and credential transfer; old state invalidated | Private off-platform transfer cannot be fully prevented; purchase limits and entry checks reduce the payoff |
| Refund | Window, fee, non-refundable conditions | Mark refunded and release inventory; refund executed by organizer or payment provider | Organizer cash-flow and fulfillment risk remain; a bond or insurance is needed |
| Price cap | Resale ceiling and official resale whitelist | Official market lists under the rule and rejects violations | Off-platform trades cannot be constrained by protocol alone |
| Revenue split | Participant shares and settlement triggers | Settled at transaction time under public shares, possibly delayed until the event ends | Final responsibility and tax treatment must be clear |
| Duplicate prevention | Issuance cap and unique serials | Unique credentials and state machine; one-time redemption | The organizer's own system must not fail or issue off-chain codes twice |

Rules do not become fair just because a smart contract hard-codes them. **Enforcement depends on where state is registered, who validates, and who can handle exceptions.** For small events, a rules engine on the node with only ownership and key states on-chain is enough; a more open public registry and settlement protocol is needed only when the secondary market must execute across platforms and institutions. Exceptions must be written down too: what happens if the organizer cancels, the venue changes, or force majeure occurs?

## 6. Trust, security, and privacy

Trust in ticketing cannot rest on "is this image an NFT?"

- **Uniqueness is not authentication.** Screenshots can be forged, but credential state and holder control cannot. Entry must verify issuer, credential state, and holder control together, not just a QR code.
- **Duplicate issuance**: issuance caps, unique serials, atomic transfers, and one-time redemption are more reliable than after-the-fact reconciliation. But organizer overselling can still produce "the chain says yes, the door says no."
- **Scalping**: purchase limits, transfer limits, delayed transfers, price caps, official resale queues, real-name or membership binding, and entry checks together reduce scalper margins. Every measure has side effects: real names reduce privacy and convenience, while strict transfer limits can harm legitimate gifting.
- **Funds and refunds**: organizers can cancel or fail to deliver. Ticket escrow, refund guarantees, and event-cancellation insurance must be designed with payment and insurance providers. "Funds received" on-chain does not create the ability to refund.
- **Privacy**: participation records can be highly sensitive (medical, religious, political, or events involving minors). A public chain stores no personal data and does not publish participation records by default; audience data enters the organizer's systems only with consent, following data minimization.
- **Keys and recovery**: ordinary audiences should not lose tickets because they lost a seed phrase. Custodial wallets, social recovery, and organizer-assisted recovery are important product capabilities, though the boundary with self-custody must be explicit.

## 7. AI agents: discovery by authorization, not replacing the organizer

Today event discovery depends on platform recommendations. In the future, a user could say:

> "Next weekend in Hangzhou, find a photography workshop under three hours, budget 500 yuan, refundable, preferably by credit card."

Agent queries across Hubs for concerts, festivals, exhibitions, sports events, training, or offline salons within user authorization, compares dates, remaining tickets, price, transfer and refund rules, location, and accessibility, then presents options; the user confirms before purchase. It can also send alerts based on interests the user explicitly stated instead of platform profiling.

Boundaries must hold at the same time: interest authorization is visible and revocable; agents must not bypass purchase limits or mass-register identities to grab tickets; agents must not hand over calendars, location, or social relationships by default; organizers must not use "smart recommendations" for unauthorized profiling. **The agent is the user's representative, not a more efficient traffic channel for the platform.**

## 8. Business model and participant returns

- **Organizers**: ticket, membership, and ancillary revenue, plus an audience relationship they can keep. Organizers may pay for control over rules and data, but not necessarily accept high commissions.
- **Hubs**: distribution commissions, promotion, event discovery and recommendation, membership services, and data insights within authorization; fees and splits are public.
- **Issuance and services**: ticketing, validation, support, refunds, and payments charge explicit fees. **This is not a zero-fee market**; fees, rules, and responsibilities are simply more transparent.
- **Secondary market**: when rules allow, resale service fees and shares for the original holder and organizer settle per the issuance commitments. This can replace some scalper intermediation and also create new speculative incentives, so limits are needed.
- **NFT Factory registration**: registers a participation credential for the organizer's event node and records the issuer and rule commitments; tickets themselves can be verifiable credentials or NFTs. NFTs should not become a "buy a ticket, get a collectible" marketing gimmick.
- **Optional staking and ABT**: organizers may voluntarily stake funds as a fulfillment or refund guarantee, and the network can explore settlement and incentives with ABT. This touches financial regulation and must not come before real ticketing demand.

## 9. How ArcBlock maps to ArcPass

| Need | Technology |
|---|---|
| Organizer, attendee, venue, and validator identities | DID and DID Document |
| Participation credentials, membership benefits, verification results | Verifiable credentials / NFT |
| Authenticated connections and resource access between nodes | DID-TLS / DID Mesh, AFS |
| Event node and Hub deployment and event resources | ARC / Blocklet, AFS |
| Node registration and issuance rules | NFT Factory |
| Settlement, revenue splits, staking, agent calls | ABT (exploratory), MCP / Agent Access |
| Ticket ownership and redemption state | ArcBlock Chain and node registries, depending on the scenario |

DID Mesh solves connection and authentication between known DIDs, not "find any event on the internet"; event discovery still needs Hubs. The chain should store only necessary state — not seat maps, attendee lists, or chat logs.

## 10. A phased MVP

- **Phase 1**: one city and small events — exhibitions, training, and offline salons with 50–500 attendees. Organizers run their own event nodes through issuance, validation, refunds, transfers, and basic support; buyers can choose a custodial wallet.
- **Phase 2**: a second Hub and controlled resale (price caps, counts, time windows), testing rule enforcement, revenue splits, and dispute handling; introduce membership passes and participation credentials.
- **Phase 3**: open protocols and SDKs so third-party Hubs, venue validators, and ticketing providers can connect; pilot real-name verification and privacy disclosure in different jurisdictions.
- **Phase 4**: agents discover across Hubs and purchase within authorization; explore event-cancellation insurance and cross-event membership benefits.

Metrics: sale conversion, refund processing time, refund dispute rate, fake-ticket and duplicate-entry incidents, controlled-resale share and premium, repeat participation, organizer retention, and settlement time. **If off-platform scalping still pays better than running events, the rules have not solved the problem; if audiences come mainly to speculate, the product has drifted from its purpose.**

## 11. Risks and boundaries

- **Scalping will not disappear**: price caps and real names reduce arbitrage and can also hurt genuine transfers; rules must be configured by event type, not one-size-fits-all. Off-platform private transactions and offline credential handovers remain and cannot be fully covered by protocol; the goal should be risk reduction and an official alternative.
- **Organizer fulfillment and payments**: cancellation, postponement, overselling, and refund failures can all happen. Without escrow, insurance, and liability rules, decentralization simply shifts risk to the audience.
- **Privacy and compliance**: real-name ticketing and entry requirements, consumer protection, resale and anti-scalping laws, tax and invoicing, payment and funds regulation, data protection, and protection of minors vary widely.
- **Financialization**: if resale, staking, and incentives make tickets look like investments, regulators and users will follow the money. Ticketing's first purpose is admission and participation, not trading.
- **Technical availability**: venue connectivity, older users, key recovery, and support response can all cause entry failures that damage the organizer's brand.
- **Governance**: who sets minimum transfer rules, handles disputes, admits Hubs, and sets fees? There must be transparent governance and an appeals process, plus manual fallback when platform components fail.

## Conclusion

The question ArcPass wants to answer is not "can an NFT be a ticket?" but: **if organizers own their event nodes, tickets carry clear rules and benefits, transfers, refunds, and revenue splits execute as promised at issuance, audiences carry participation records with DIDs, and organizers can reach their audiences without depending on a single platform, can ticketing move from "the platform allocates traffic" to "the organizer manages the relationship"?**

Users should not need to understand NFTs or blockchains. They should experience tickets that are real, refundable, transferable on clear terms, and not casually marked up. Organizers should experience rules they can configure, audiences they can keep, and settlements they can understand.

**Your Event. Your Audience. Your Rules.**

---

This article is part of the ArcBlock Open Application Network series. Related reading: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).
