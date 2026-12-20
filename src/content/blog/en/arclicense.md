---
title: 'ArcLicense: A Network for Licensing Digital Content and AI Data'
description: 'ArcLicense is a concept for a licensing network for digital content and AI data: creators publish works, rights metadata, and license terms from their own nodes, while buyers and agents acquire purpose-specific licenses. On-chain records cover license credentials, transactions, and revenue splits, not the content itself.'
pubDate: '2026-12-20'
tags: ['ArcLicense','AI Data','Licensing','NFT']
cover: '/images/covers/arclicense-en.jpg'
---

> **Note**: ArcLicense is currently a product concept. This article describes the target architecture and a phased validation plan; it does not present unbuilt capabilities as existing features. Specific protocols, economic parameters, and launch scope still need validation. ArcLicense does not put content on-chain, and it does not automatically solve copyright.

A Kyoto night photograph appearing on GLOFTER only means it has been seen. What the photographer actually has to answer is different: who may use it in a brand campaign, for how long, and in which territory; who may add it to a search index; who may train a model on it; and whether those uses are paid for, attributed, and permitted to be sublicensed. Stock platforms give a standard answer. But AI training, retrieval indexing, and per-use or training-scale billing create licensing needs that the standard answer does not cover.

## 1. Stock Platforms Proved the Licensing Market; Licensing Now Needs Finer Granularity

Getty Images, Shutterstock, and Adobe Stock have proved that creators will entrust work to professional platforms and that buyers will pay for clear licenses. They solve search, standardized contracts, payments, and infringement handling.

Yet for creators, the platform holds the catalog, pricing power, and customer relationships; it is hard to combine commercial display, AI retrieval, named-model training, term, and territory the way they want. For buyers, a standard license may answer “can this be used commercially?” but not “can it train a specific model, be indexed, and be audited?” AI companies need traceable data sources, brands need limited licenses, and agents need machine-readable terms. Creator networks such as GLOFTER already provide a base of supply.

ArcLicense is not another stock library. It turns “work plus license rules” into a service that multiple Hubs can discover and buyers can purchase by purpose. It starts with photography, then extends to video, music, design assets, datasets, and AI training licenses.

## 2. Boundaries: Content Does Not Go On-Chain, and Copyright Is Not Automatic

The boundaries need to be clear:

- **Content does not go on-chain.** Originals, high-resolution versions, full metadata, and training data stay on the creator's own node or storage service. On-chain records hold license credentials, transactions, revenue splits, and necessary status.
- **Copyright is not established automatically.** Ownership may involve co-authors, works made for hire, agencies, models, and venues. A chain timestamp can prove who made a claim and when; it cannot replace copyright registration or a court finding.
- **A license is not DRM.** A record can prove terms and transactions, but it cannot stop crawling, model training, or infringement by itself. Enforcement combines contracts, law, watermarking, monitoring, and dispute handling.
- **Not every license should be an NFT.** Licenses often carry non-transferability, model limits, and territorial restrictions; resale can directly conflict with them. A license can be expressed as a verifiable credential. If an NFT is used, it should be a credential or access right, with transfer rules that match the license.

On-chain data should be minimal: license ID, both parties' DIDs, purpose and scope digests, content fingerprints, status, and payment and split proofs. Full contracts, buyer identity, usage logs, training data, and model weights stay off-chain. Revocation generally applies only going forward; it cannot erase uses that already happened or make a model unlearn trained data. Terms must say so.

## 3. Product Structure: Creator Nodes, Hubs, a Registry, and Buyers

- **Creator Node**: the creator's independent node. It publishes works; records authors and co-rights holders, the authorization chain, originals, and edit history; selects license templates, permitted uses, prices, and billing; receives inquiries, issues licenses, and sets revocation and audit terms. Content storage and access control remain in the creator's hands. GLOFTER Studio can become one of the first creator nodes.
- **License Hub**: discovery and aggregation. It searches by subject, territory, use, model restrictions, and price; surfaces rights metadata, license options, and creator reputation. Photography communities, stock agencies, industry associations, or vertical operators can run one, but a Hub does not own the work and cannot grant rights on the creator's behalf.
- **License Registry**: license registration and verification. It records issuance, versions, status, revocation, payment, and revenue splits, using on-chain records and verifiable credentials where appropriate. It answers whether a license exists, what its terms are, and who issued it; it does not carry the content itself.
- **Buyers and agents**: brands, agencies, media companies, AI companies, and data teams search, compare, request quotes, and buy purpose-specific licenses. Agents operate within the user's authorization.

## 4. Fine-Grained Licenses Must Be Machine-Readable

The table below is an example of term design, not a price list:

| License type | Permitted | Explicitly excluded | Possible billing basis |
| --- | --- | --- | --- |
| Commercial display | Display on specified channels, in a specified territory, for a specified term | Redistribution, AI training, resale | One-time buyout, per term, or per campaign |
| AI retrieval | Build an index, return summaries or previews | Training, full-text library, high-resolution download | Per index term or call volume |
| Named-model training | A specific training task or version of a named model | Other models, distillation, sublicensing, continued training | Per training run, data volume, or model scale |
| Dataset license | Internal evaluation, research, or a specified environment | Redistribution, public release, training unauthorized models | Per dataset, term, or seat |
| Exclusive or derivative | Exclusive rights or derivatives within a defined scope | Copying or sublicensing beyond the scope | Negotiated by scope and term |

An executable license should at least include these fields: permitted use, model scope, territory, term, exclusivity, attribution, derivatives, sublicensing, revocation conditions, audit and reporting duties, and dispute resolution. **“AI retrieval is allowed” does not mean “AI training is allowed.”** Indexing and embeddings may also amount to reproduction and must be addressed separately. Billing per use or training scale requires download records, reporting, audits, and possibly third-party verification; a smart contract cannot know by itself how much data was used for training.

## 5. How a Licensing Deal Is Completed

Imagine a consumer brand whose content team needs a set of Kyoto night photographs for six months of social media and website display, while its data team wants to train an internal vision model on thirty of them.

1. The photographer publishes the works in GLOFTER Studio, keeping the originals in local or self-managed storage; signs rights metadata and sets defaults: commercial display optional, AI retrieval optional, AI training off by default.
2. The brand's agent searches the Hub for “Kyoto night, commercial display, six months, digital channels, training to be discussed separately,” filtering by license type, term, territory, price, and a complete rights chain.
3. The agent compares works, license terms, provenance, and creator reputation, then requests a quote from the photographer's agent.
4. The photographer decides separately on display and training; if both are approved, they quote terms for a named model, a single training run, and no sublicensing.
5. The license is issued as a verifiable credential, or a non-transferable NFT, binding the license ID, both DIDs, content fingerprint, purpose, term, status, and revenue split. The chain records only digests and credentials.
6. The buyer pays in fiat or another compliant method; the registry records payment and splits. Originals and training data are delivered through the creator's node or authorized AFS access; the content does not become a public on-chain object.
7. Display runs for the agreed term, and training is reported as agreed. Both sides retain audit and dispute rights; at expiry they renew under new terms or stop use.
8. If infringement, misappropriation, or breach occurs, the license record, provenance metadata, and transaction proofs can serve as evidence, but legal process, platform complaints, or arbitration are still required.

## 6. Rights, Provenance, and Enforcement

Commercial licensing starts with a rights chain. The photographer may not be the only rightsholder: there may be co-creators, a contracted agency, an employer, models, venues, or brands. Each license should state the licensor's source of authority and who gets paid; agencies, galleries, or brokers need verifiable mandates.

A DID proves who is operating; verifiable credentials prove mandates and qualifications. Neither proves that the work belongs to the licensor.

Provenance metadata is not truth either. EXIF data can be altered or stripped. A stronger approach is to publish signed metadata, an original-file fingerprint, and edit history, and to record rights claims separately. Provenance helps buyers judge a claim, but it does not replace contracts and evidence.

Enforcement is part of the product, not something a chain credential delivers automatically. Creators can require attribution and restrict resale and training; the network can offer watermarking, search and monitoring, reporting channels, license-status lookups, and remedies. Revocation must be agreed in advance for copies already distributed, models already trained, and derivatives already created. Sublicensing and derivative rights must be explicit; otherwise they should be prohibited by default. Misuse and infringement still depend on notices, takedowns, litigation, and insurance. ArcLicense provides clearer evidence and records.

## 7. AI Training and Data: Product Choices in a Legal Gray Zone

Laws differ widely on AI training, text-and-data-mining exceptions, fair use, personality rights, and data protection. A license cannot replace legal judgment. ArcLicense can make purpose, model scope, term, territory, sublicensing, and audit duties clear so compliant parties have a documented basis; it cannot guarantee that a particular training use is lawful.

Data privacy is another hard constraint. Photographs may contain identifiable faces, license plates, or private spaces; datasets may contain personal data, trade secrets, or third-party content. Anonymization, de-identification, and synthetic data reduce risk but do not guarantee non-reidentification, and a platform cannot license data it does not own. Personal-data licensing needs consent or another lawful basis, minimization, security measures, and cross-border transfer arrangements.

One product choice worth defending: **AI training is off by default, and creators explicitly opt in.** That is more trust-consistent than opening access first and asking creators to opt out. Dataset licenses should also require disclosure of synthetic content, source labeling, limits on re-identification, and rules for retaining or deleting data after training.

## 8. GLOFTER and Agents: Build Supply First, Then Expand the Network

GLOFTER's Studio and Hub give ArcLicense a natural starting point: Studio can become a creator node, and Hub can become a licensing discovery layer. Photographers already manage works and services; the next step is to give some of those works rights declarations and license rules. The Photographer Agent concept from GLOFTER could handle routine licensing inquiries, but only within the terms and limits the photographer sets.

A buyer agent's value is connecting search, filtering, quoting, and license comparison: filter by purpose, identify model and term restrictions, check provenance and sublicensing terms, produce comparable offers, and complete purchases within authorization. High-value, exclusive, or training licenses still need human confirmation. An agent should not grant rights on a creator's behalf or accept legal liability for a buyer.

## 9. Business Model and Revenue

License fees remain the core revenue. Creators collect commercial display, retrieval, training, and dataset license fees directly and can see each license and its split; agencies and co-rights holders share under prior agreements; Hubs charge for discovery, curation, certification, and marketing; the registry and infrastructure providers charge for issuance, storage, audit, and monitoring; agent providers sell licensing assistants.

NFTs and tokens should not replace contracts and payment compliance. License credentials can be non-transferable NFTs or verifiable credentials; ABT can be explored for ecosystem incentives or settlement, but fiat, invoicing, tax, foreign exchange, and sanctions compliance remain central. This article sets no rates or prices; those parameters need validation through real transactions. **Make the licensing flow work before discussing tokens.**

## 10. ArcBlock Technology Mapping

| Need | Possible technology |
| --- | --- |
| Identities for creators, agents, buyers, and Hubs | DID, DID Document |
| Rights declarations, agency authority, model and venue releases | Verifiable credentials and issuance mechanisms |
| Secure connections between nodes | DID Mesh |
| Controlled access to works and data | AFS, Provider permissions, and access modes |
| Creator and buyer interfaces | AUP / Web Device |
| Running Studio, Hubs, and licensing services | ARC / Blocklet |
| License credentials and node registration | NFT Factory |
| Verification of licenses, payments, and splits | ArcBlock Chain / verifiable records |
| Exploration of incentives or settlement | ABT |
| Buyer-agent search, quoting, and purchase | Agent Access / MCP |

DID Mesh is not a web-wide search engine, and AFS does not promise a global index across Providers. Discovering content still needs Hubs, directories, and curation. This mapping is a proposal, not a commitment about current product features.

## 11. A Phased MVP Starting With One Photograph

1. **Phase 1: GLOFTER photography display licenses.** Only commercial display licenses, an explicit no-AI-training flag, standard terms, manual rights-chain review, fiat payments, and license-credential registration. Test whether creators will publish terms and buyers will pay for clarity.
2. **Phase 2: AI retrieval and agent quoting.** Support retrieval and indexing licenses, provenance metadata, agent search and quoting, usage reports, and revenue splits; add multiple Hubs.
3. **Phase 3: named-model training and dataset licenses.** Open limited training licenses after legal templates, privacy assessments, audit, and insurance mechanisms are ready; do not offer “all-purpose AI licensing.”
4. **Phase 4: more content types and cross-border use.** Extend to video, music, design assets, and datasets, and connect more Hubs and service providers.

Start from GLOFTER's photography supply and a clear buyer segment, not every content type at once. Metrics should include license conversion, time from search to close, repeat licensing, creator revenue, dispute and revocation rates, and completion of usage reports, not the number of NFTs.

## 12. Risks and Boundaries

- **Incomplete rights chains.** Co-authors, agencies, employers, models, and venues may hold overlapping rights; complaints, takedowns, disputes, and insurance are needed.
- **Monitoring and enforcement costs.** Watermarking, similarity search, and manual audits reduce risk but cannot prove that every use is compliant.
- **Law and ethics.** The legality of AI training varies by jurisdiction, and licensing cannot replace legal advice. Training off by default and disclosure of synthetic content are product choices that reduce disputes.
- **Privacy and re-identification.** Anonymization can fail, and personal data or trade secrets can hide inside datasets. Due diligence is needed before licensing.
- **Limits of revocation.** Trained models cannot be rolled back and distributed copies are hard to recover. Terms must distinguish future use, model versions, and deletion duties.
- **Forgery and fraud.** Fake creators, agencies, licenses, and payment phishing all exist. A DID proves control of an identity, not the truth of a rights claim.
- **NFT and token speculation.** Transferable credentials can bypass license limits, and token prices cannot replace creator income and compliance.
- **Node availability.** Storing content on a creator's node creates availability risk; licenses need escrow, backup, or service-level terms. A single Hub could also become a new gatekeeper.

## Conclusion

ArcLicense wants to test a simple proposition: when license terms are machine-readable, content does not have to leave the creator, and transactions and splits can be verified, can photographers, musicians, designers, and data holders earn more directly from licensing, and can brands and AI companies obtain traceable, lawful sources more easily?

It will not solve copyright automatically or make misappropriation disappear. What it can do is make clear who allows what use under which conditions, and provide discovery, transactions, and records for that permission. **License the Use. Keep the Work.**

---

This article is part of the ArcBlock Open Application Network series. Related reading: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).
