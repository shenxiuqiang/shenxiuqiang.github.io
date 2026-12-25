---
title: "ArcShop's Hub Model: Making Trust a Service, Not a Smart Contract"
description: 'ArcShop does not need smart contracts to replace every platform function. Let multiple Hubs compete on local onboarding, discovery, escrow, and dispute resolution while merchants keep their own shops and buyers choose their entry point.'
pubDate: '2026-12-25'
category: 'product'
series: 'open-application-network'
seriesOrder: 17
tags: ['ArcShop', 'Hub', 'ABT', 'Escrow', 'Open Commerce Network']
cover: '/images/covers/arcshop-hub-trust-service-en.jpg'
---

> Note: ArcShop and the Hub, staking, and escrow mechanisms described here are still product concepts, not shipped features or an official ArcBlock roadmap. The fees and limits are design examples for discussion only.

If every merchant can run its own Shop and a smart contract can hold the payment, do we still need an e-commerce platform?

A traditional marketplace is much more than storefront software. It reviews merchants, distributes traffic, safeguards funds, resolves disputes, and absorbs the trust cost of a purchase. Some of these functions can be encoded in a contract. Others require someone to visit a physical shop, read evidence, or take responsibility for a judgment call. Decentralizing the software does not make these problems disappear.

My view is that ArcShop should not try to replace every platform function with smart contracts. It should unbundle the platform and let independent Hubs compete to provide those services. Merchants operate independently, Hubs carry local commercial responsibility, the transaction protocol stays open, money settles digitally, and credit and protection are underwritten by both economic mechanisms and real law. This is not a network without intermediaries. It is a network where no intermediary owns the whole market.

## 1. Two Transaction Modes, Both First-Class

ArcShop can offer two purchasing paths: buying directly from a Shop, or buying through a Hub. They should be treated as two formal modes with different responsibilities, not as a primitive fallback and a preferred route.

| | Through a Hub | Directly from a Shop |
| --- | --- | --- |
| Merchant operations | Independent Shop | Independent Shop |
| Merchant review | Hub due diligence and certification | The buyer's own assessment |
| Transaction protection | Hub rules and escrow | Merchant's own commitments |
| Disputes | Hub intervention under published rules | Negotiation between the parties or legal process |
| ABT staking | As required by the Hub | May be waived |
| Hub service fee | May be charged | None |
| Best fit | Unfamiliar merchants, higher-value goods | Known or local merchants, repeat customers |

The most important point in this table is that a Hub is not a merchant's new boss. The merchant still owns the shop, catalog, customer relationships, and order data. The Hub offers a credit and transaction service that the merchant may choose or decline.

A buyer choosing direct purchase should be told clearly that the transaction does not include the Hub's additional protection. That warning must not be a blanket disclaimer saying the buyer bears every risk, as if the merchant's contractual duties and liability for fraud had disappeared. Direct purchase removes the Hub's certification, escrow, and adjudication. It does not remove the merchant's delivery obligation or consumer rights that the law does not allow to be excluded.

This gives buyers a choice based on price, familiarity, and the level of protection a transaction needs. Decentralization should not turn every shopper into a lawyer. It should stop forcing everyone into one provider's trust services.

## 2. A Hub Needs an On-Chain Identity and a Real-World Operator

An anonymous Hub with a large ABT stake is still hard for an ordinary consumer to trust with an expensive purchase. A stake creates economic pressure, but it cannot replace an accountable legal person. If something goes wrong, who receives the complaint? Who pays the refund? Who handles existing orders after the service shuts down? A real operator has to answer.

A Hub therefore needs two identities. Its on-chain identity includes a DID, node registration, service terms, staking records, transaction history, and verifiable operating credentials. Its real-world identity includes a company or other lawful business entity, registered location, registration details, responsible person, contact address, complaint channel, and applicable operating licenses.

A shopper should be able to open a Hub's page and see who actually operates it, where it offers services, which merchants and product categories its credentials cover, what its protection rules say, and how a dispute is handled. Hubs in different countries can write different terms that fit local law. That is one reason I would not ask a Hub to become a global marketplace on day one. Starting with local commerce is often the easier way to make responsibility concrete.

A Hub's work goes well beyond displaying a logo. I would expect it to own at least five jobs:

- **Merchant onboarding:** verify the business, physical address, product origin, supply chain, and after-sales capability, including site visits for higher-risk or higher-value merchants.
- **Product and risk management:** use category, price, inventory, sales volume, and complaint history to define what a merchant may sell and at what scale.
- **Transaction protection:** operate order-level escrow and publish clear rules for refunds, release of funds, and disputes.
- **Ongoing supervision:** review credentials on a schedule, handle complaints, and restrict sales, suspend certification, or end the relationship when necessary.
- **Discovery and distribution:** aggregate products, provide search and recommendations, run marketing, and connect a local audience to independent shops.

A Hub's value is therefore not just traffic. It converts what is known about an unfamiliar merchant into tradable confidence that a buyer can act on. That is the basis for a service fee: the fee should correspond to the work and risk the Hub actually accepts, not to a right to control the merchant.

Certification should be equally specific. It needs an issuer, a scope, an expiry date, and conditions. It is not an absolute score that follows a merchant everywhere. One Shop may join several Hubs: it might be certified for high-value camera equipment in a photography Hub and only for low-value accessories in a general marketplace. Whether Hubs recognize each other's credentials should come from explicit agreements and commercial judgment. Credentials can be portable and comparable, but only when their issuer and limits travel with them.

This extends the independent Shop and aggregating Hub model in [ArcShop](/en/blog/arcshop/): a network needs discovery, but discovery also needs someone accountable once a transaction begins. For the wider node, Hub, and open collaboration model, see [Open Application Network](/en/blog/open-application-network/).

## 3. ABT Staking Should Follow Risk, Not Pretend to Be Insurance

Requiring merchants to stake ABT is a reasonable start. It makes participation public, creates a cost for bad behavior, and leaves a verifiable record. But the amount cannot be arbitrary, and it should not simply be a percentage of listed inventory value. Merchants control their own listings. Listed stock is not realized sales, and its total value is not the loss a buyer would actually suffer.

A better anchor is the merchant's maximum outstanding transaction exposure: at any moment, the amount paid by buyers for orders that have not yet been delivered and accepted. That figure should be adjusted for the price and category of individual goods, recent sales, refund and dispute rates, verified fraud history, logistics and after-sales risk, years in business, and how much of the remaining loss existing escrow already covers.

The requirement is a dynamic credit line, not a deposit paid once and forgotten. It needs a minimum stake, a ceiling, and top-up rules. ABT's price is volatile, and its liquidity may be worst exactly when a dispute or default occurs. A single ABT cannot be valued at a fixed price for every risk calculation. The more exposure there is and the harder ABT would be to convert into usable funds at short notice, the more conservative the discount should be.

More importantly, the stake that lets a merchant participate in the network is not the same money that pays a victim. I would separate the two. ABT registration and credit staking can establish public participation, resist spam, and create consequences for breach. A transaction protection reserve should instead hold assets in the settlement currency of the orders, or another legally valid protection arrangement, available to cover refunds, compensation, and chargebacks.

If a Hub can slash a merchant's stake, the rule must say in advance what breach triggers it, who may initiate the process, what evidence is required, how much may be taken, where the money goes, and how the merchant can appeal. When one Shop belongs to several Hubs, the same stake must not be counted as protection by each Hub at once. Otherwise every Hub's books may look well funded while only one pile of money exists when claims arrive.

A merchant's ABT stake alone is not a promise of full reimbursement to consumers. Buyers need to see the coverage, limit, and trigger for a claim, not a number disconnected from the reserve actually able to pay it. Nor should a Hub earn its living by confiscating stakes. That would turn a service provider into a party waiting for merchants to fail, with the wrong incentives built in.

## 4. Escrow, Settlement, and Disputes: Agree Who Can Move Money, and When

A designated account for buyer funds is an escrow arrangement. After payment, the money belongs to an order-specific escrow, not to the merchant's general wallet. The happy path is straightforward: the buyer confirms the product, amount, currency, and rules; the merchant ships; the buyer receives and inspects the goods; and once both sides confirm, or an undisputed condition is met, the escrow pays the merchant and the Hub's fee.

The rules also need to cover the case where nobody clicks "confirm." A shipping deadline, an inspection window after delivery, and an automatic settlement date can stop a buyer from holding a merchant's money indefinitely. Automatic settlement resolves a stalled process. It does not wipe out return, exchange, or warranty rights that the law still provides.

If a dispute is opened, the order enters a dispute state and normal release stops. The Hub decides using the order snapshot, shipping evidence, photographs, inspection reports, and statements from both parties. Within the authority agreed in advance, it may issue a full refund, release the full payment, order a partial refund, require a return before refunding, or draw on the protection reserve when its conditions are met. That authority must be limited to a specific order, a specific amount, and specific rules. A Hub must not be able to describe itself as an arbitrator while moving every user's funds wherever it wants. Serious disputes also need independent review, appeal, and access to ordinary legal remedies.

Settlement and dispute decisions can follow separate paths; not every order has to be manually signed by the Hub. The implementation may be a smart contract, or multisignature and role-based permissions around one. The choice depends on the on-chain capabilities ArcBlock actually supports, audit cost, and the settlement asset. I would not start with a story about full automation and then bend reality to fit it.

There is also a limit to what the chain can tell us. It can show where the money is, who signed, and whether a rule was executed according to procedure. It cannot tell whether a camera was refurbished, whether a jacket has a defect, or whether the parcel contained the product at all. Those facts need logistics records, inspection, statements, and human judgment.

Regulatory limits cannot be skipped either. Deciding not to target mainland China does not make digital-asset escrow regulation-free. A Hub that controls customer assets, executes refunds, or settles on a merchant's behalf may trigger virtual-asset service, money transmission, anti-money-laundering, and consumer-protection obligations in some jurisdictions. A smart contract holding the funds does not settle the question; control and actual operations do. Before launch, choose a first target market and verify local requirements, the settlement asset, and payment partnerships. Before taking real money, conduct contract audits and test the exception paths.

## 5. Who Holds the Hub Accountable?

Suppose the buyer trusts the Hub, the merchant is certified, and then the Hub rules maliciously, takes the escrow, or simply disappears. If there is no answer to that question, the protection I have described has only replaced a large platform with a smaller one.

Six constraints help. Give every order separate funds and state records, so escrow cannot be used as working capital. Limit the Hub to orders in dispute and to amounts agreed in advance. Lock fees, protection terms, decision rights, and the rule version before the transaction, so they cannot be changed unilaterally afterward. Let either party seek independent review from another qualified provider under the protocol. Define a continuity path so existing orders can still be refunded, settled, and disputed if the Hub shuts down. And make the Hub itself carry performance obligations, with adequate guarantees, public operating information, and verifiable dispute records.

Some safeguards are technical, such as order isolation and permission limits. Some are commercial, such as backup providers and exit plans. Others are legal and regulatory. A state machine can record who may do what, but it cannot conjure a trustworthy operator. Reputation must reflect whether a Hub actually answers complaints, honors decisions, and absorbs losses, not only how many tokens it has locked.

This complements the dispute-design questions in [ArcDispute](/en/blog/arcdispute/): evidence, expertise, and appeal are one part. Here we also need to know who can freeze funds, who can execute a refund, and who takes over unfinished orders if the Hub itself vanishes.

## 6. One Shop, Many Hubs: Where Does the Money Come From?

In the first phase, I would let a Hub provide both certification and transaction protection, so the chain of responsibility can be tested end to end. Specialized services such as inspection, logistics, verification, and mediation can open to third parties later. A Shop may join several Hubs with different certification levels, sales limits, and coverage. A buyer may also bypass the Hub and go straight to the Shop.

Hub revenue should map to the work: initial and annual review fees for onboarding; a percentage of completed transactions for discovery, matching, and settlement; protection fees priced by coverage and product risk; clearly labeled advertising and promotion; and paid professional services or merchant tools for inspection, logistics, verification, mediation, and operations.

For example, on a 1,000 USDC order with an agreed 2% Hub fee, a clean settlement pays the merchant 980 USDC and the Hub 20 USDC, before on-chain and other costs. This is only a way to show the structure, not a recommended rate. What matters is that the fee matches the obligation: a transaction service fee should come with defined response, decision, and dispute duties; a protection fee should disclose what is covered and what pays for it.

## 7. What Should the MVP Actually Validate?

The first release does not need a network-wide credit system. A more useful goal is to prove that one protected transaction can complete its full life cycle:

1. An independent Shop can be deployed and can manage its own catalog, orders, and wallet.
2. A Hub can register as a legal entity, review merchants manually, and issue credentials with a scope and sales limit.
3. ABT staking has public rules for registration, credit limits, exit, locks during disputes, and slashing.
4. One evaluated settlement asset supports payment, shipping, acceptance, refund, and settlement.
5. A dispute workbench lets both sides submit evidence while a Hub decides and records the outcome and any appeal.
6. Direct purchase states plainly which Hub protections it does not include.
7. An open protocol defines interfaces for orders, credentials, staking, protection, and disputes, so someone else can operate a Hub independently.

Before real money changes hands, the important tests are the failure paths: the merchant disappears, the Hub goes offline, a buyer files a malicious complaint, ABT falls sharply, an order expires with no response. Only when those cases still show where the money is, who may act, and where to appeal does the model hold.

The next design artifact I would prioritize is an ArcShop Trade Protocol. It need not start with a grand economic model. It should define the permissions and state machine across Shops, Hubs, ABT stakes, order escrow, credentials, and disputes: which event moves an order to its next state, who can trigger it, which steps need both parties, which funds are locked during a dispute, and who takes over if a Hub exits.

## 8. Keep Centralized Services. End the Network's Single-Platform Lock-In.

The point is not to make every intermediary disappear. A Hub can be a centrally operated company that does serious local review, customer service, and after-sales work. The problem is not centralization by itself. It is whether one Hub can lock the whole commercial network.

Merchants should own their shops, products, customer relationships, and order data. Buyers should be able to choose a Hub or buy directly. A merchant should be able to join several markets at once. In one sentence: merchants own their storefronts, Hubs run their own markets, users choose their entry point, and an open protocol connects everyone.

ArcShop should not be judged by how many platform rules it can encode in smart contracts, or by how much ABT a merchant has staked. The test is whether an unfamiliar buyer can obtain protection that is clear, comparable, appealable, and actually payable without having to trust any single platform. Centralized services can stay. What should disappear is one platform's control over the entire commercial network.
