---
title: 'ArcCare: A Decentralized Health and Home Care Network'
description: 'ArcCare is a concept for a decentralized health and home care network: hospitals, care providers, and independent caregivers run service nodes, and users authorize the minimum necessary records to be shared across organizations. DID and verifiable credentials support identity and license checks. This article covers privacy, consent, liability, and a cautious rollout.'
pubDate: '2026-12-20'
tags: ['ArcCare', 'Health Care', 'Privacy', 'DID']
cover: '/images/covers/arccare-en.jpg'
---

> **Note**: ArcCare is a product concept and target architecture, not a description of shipped functionality, and it cannot replace medical diagnosis, treatment, or emergency services. Data protection, protocols, economic parameters, and launch scope require professional and legal review before validation.

An older adult leaves the hospital and needs home rehabilitation. The hospital has discharge notes and medication instructions. The family coordinates schedules in a chat group. The visiting nurse cannot see the full information. The care agency asks for the same forms again. The information exists; it simply does not reach the right person at the right time under the right authorization.

## 1. The Hard Parts of Care Happen Between Organizations

Home care, rehabilitation, appointment accompaniment, elder care, and family health services share a common feature: the work is spread across homes, communities, and institutions, while a person's health is continuous. Families often act as the coordinator—booking, relaying medical history, reminding about medication, and keeping receipts—while information ends up in paper, chat logs, and separate systems.

Three problems compound:

- **Continuity.** Discharge, referral, and home visits lack timely handoffs. Institutions keep separate records, so repeated questioning and repeated tests are hard to avoid.
- **Trust.** How do you verify the qualifications of a caregiver or a care agency? Is a home aide's background reliable? How are quality and complaints handled?
- **Payment and protection.** Who pays for long-term care? How do insurance, families, and public programs connect? Who is liable when something goes wrong?

Older adults also face a digital divide: apps that require a smartphone, uploaded documents, and online payment can exclude the very people who need care most.

Internet hospitals, family doctor platforms, and care platforms already provide value, but they are usually closed systems. ArcCare does not propose another large platform that centralizes medical records. It asks a narrower question: **can different organizations exchange only the information that current care truly requires, with user authorization, while identity and qualifications remain verifiable?**

## 2. Why an Open Network Instead of Another Centralized Platform

Health data is highly sensitive. Centralizing records in a new platform creates an obvious single point of failure and imposes heavy compliance, data-governance, and security costs on institutions. In practice, institutions are often unwilling or unable to hand complete records to an outside platform.

Another direction is for hospitals, clinics, care institutions, and independent caregivers to each run service nodes and keep their own data, while the user authorizes a coordination layer that exchanges only what is needed. ArcCare's boundaries should therefore be clear:

- It is not an electronic medical record system and does not require institutions to migrate all their data.
- It is not a diagnostic tool and does not assess conditions, prescribe, or triage automatically.
- It is not a public ledger of medical data and does not put records on-chain.
- It is a network for discovering, authorizing, coordinating, and settling care services.

Population aging creates long-term care demand, and home care increasingly depends on professionals outside institutions. The direction has value, but it also carries stricter responsibility: **innovation in health cannot put speed ahead of safety.**

## 3. Product Structure: Care Nodes, Care Hubs, and a Consent Layer

| Component | Role | What it contains |
| --- | --- | --- |
| Care Node | Hospital, clinic, care institution, independent caregiver | Identity, services, qualifications, availability, care records, authorization |
| Care Hub | Discovery and matching | Service directory, location, language, insurance linkage, reviews, complaints |
| Consent layer | Patients and families | Consent, scope, duration, revocation, access logs |
| Payment and protection | Families, insurers, public programs | Service fees, insurance settlement, service protection |

A Care Node is operated by the organization or person providing the service. Hospitals and clinics keep treatment records; care institutions keep care plans, schedules, and visit logs; independent caregivers need an affiliation with an institution plus qualifications and insurance, and they work within a defined scope and supervision. A node should not hold information beyond its care responsibilities.

A Care Hub is a discovery layer organized by region, service type, language, or insurance system. It helps families find licensed nurses, rehabilitation therapists, care aides, or care institutions. **A Hub does not perform clinical triage.** It helps match non-emergency services that a physician or other professional has already identified, not decide who should receive which treatment.

The consent layer is ArcCare's core. The patient's wishes come first. Family members participate when the patient has authorized them or when they legally hold guardianship or agency authority. Consent should be specific to the service, the information, the purpose, the recipient, and the duration, and it should be revocable.

## 4. A Post-Discharge Home Rehabilitation Flow

Consider a patient discharged after surgery, with a rehabilitation plan already set by the physician:

1. **The care need is defined.** The hospital provides discharge notes and rehabilitation advice; the family looks for a qualified home rehabilitation service through a Hub.
2. **Candidates are found and checked.** The Hub filters by location, qualifications, availability, and cost; the family verifies the caregiver's identity, license, training records, and insurance.
3. **Consent is granted.** The patient or family selects the recipient and explicitly permits access to the discharge summary, rehabilitation plan, allergies, and necessary medication information, with purpose, duration, and revocation terms.
4. **Sharing is minimized.** The hospital gives the selected caregiver only the fragments relevant to this episode, not the full record. Access to one record does not grant access to other institutions.
5. **Care is delivered at home.** The caregiver records services and observed changes, and the family confirms the visit. If something is abnormal, the caregiver follows an escalation path to a physician, hospital, or local emergency service.
6. **A summary flows back.** With patient authorization, the caregiver sends a periodic summary to the hospital; at follow-up, the physician sees the necessary recovery information, not every detail of the home visits.
7. **Payment and feedback close the loop.** Fees are settled per visit or per care package; insurance or long-term care programs follow their applicable rules. Families can submit feedback and complaints.

ArcCare does not diagnose and does not promise better clinical outcomes. It tries to make care handoffs more timely. **In any emergency, call local emergency services first**; do not rely on a network platform or an agent.

## 5. Privacy and Consent: Medical Data Must Not Go On-Chain

Health data falls into three broad classes: identity and qualifications (DID, licenses, training and insurance credentials), service and billing data (appointments, schedules, fees, claims), and clinical and care records (diagnoses, medication, tests, care observations). The first two still require access control; the third is highly sensitive and should be exchanged only with explicit consent, in the minimum necessary scope, in a controlled environment.

A DID proves who controls an identity. A verifiable credential proves who issued a qualification. Neither makes medical data safe to publish. **Diagnoses, medical records, and care notes should not be written to a public blockchain; even hashes or encrypted records can create linkage risks and are usually unnecessary.** On-chain records should be limited to consent credential status, revocation information, and necessary settlement proofs—not the content.

Consent should at least cover: the specific data classes, recipients, and purposes; duration and revocation methods; verification of a family member's agency or guardianship; a log of every access; encryption in transit and at rest with key management; and compliance with local privacy, medical-record, data-localization, and cross-border rules. Patients may not understand jargon or may feel pressured to agree, so plain language, accessible interfaces, and independent support are essential. **Privacy is not just a technical property; it also requires process, training, and accountability.**

## 6. Identity, Licenses, and Care Quality

Care qualifications cannot be vague. Licenses for nurses, physicians, and rehabilitation therapists should be issued and maintained by authoritative bodies, can expire or be revoked, and need periodic re-verification. An institution's license, insurance, complaints, and inspection results should be checkable. A caregiver's background check requires consent and must follow local law. Any third-party verification should be labeled with its issuer; self-reported claims must not look verified.

Care quality is hard to standardize. Care plans, visits, service content, medication reminders, referrals, and complaints can be recorded, but those records are not proof of quality. Ratings should not reduce complex care to a star score: dementia care, palliative care, and post-surgical rehabilitation have different expectations and dimensions. Better approaches include clear scope and escalation paths, reporting of adverse events, independent sampling and professional supervision, and attention to caregivers' working conditions.

**Credential checks reduce the risk of a false identity; they do not guarantee good care.** Quality depends on institutional governance, professional supervision, and insurance. Technology can provide evidence and transparency, nothing more.

## 7. Liability, Insurance, and Regulation

ArcCare cannot become a medical provider itself, and it cannot bypass the responsibilities of hospitals, licensed professionals, or care institutions. Agreements must state who does what: clinical decisions remain with licensed physicians and nurses; care institutions are responsible for the staff they dispatch, scheduling, training, and supervision; the network or Hub handles discovery, authorization, records, and coordination without replacing professional judgment; service agreements should cover liability, escalation, complaints, incident reporting, and compensation.

Insurance can share risk, but it cannot eliminate it. Professional liability, institutional liability, caregiver accident, and cyber insurance have different coverage, limits, and claims processes that must be confirmed in each market. After an incident, the order is care first, report second, review third—and platform workflows must not delay it.

Regulatory differences demand serious attention. Licensure, home care, appointment accompaniment, telehealth, data protection, advertising, and cross-border data flows have different rules in different places. Before entering a jurisdiction, ArcCare should have local legal and medical professionals define the permitted service scope. **Expanding to another region is not copying code; it is redoing compliance.** A platform can provide clear boundaries, verifiable credentials, audit logs, complaint channels, and insurance links, while prohibiting misleading claims that it can replace a physician.

## 8. Where AI Agents Help, and Where They Must Not

AI agents can handle administrative work in care: scheduling, translation, reminders, summarizing records, helping families understand discharge materials, matching providers, generating progress summaries, and offering voice interfaces for older adults who find phones difficult.

In a medical context, the boundaries must be stricter: no diagnosis, no prescribing, no automatic triage, and no deciding whether emergency care is needed. Summaries and explanations should cite sources, and important content should be confirmed by a physician, nurse, or family member. Emergencies must go through local emergency services, not wait for an agent. Agents should access only the data required for the current task and leave immutable authorization and access logs. They should not replace professional judgment or subject older adults to unnecessary continuous monitoring.

Agents can help coordinate between organizations, for example by organizing a home care summary for the hospital with patient authorization. But automated agent-to-agent exchange must not bypass consent or cross an institution's authorization boundary. Technology can reduce administrative burden only if it does not create new privacy and safety risks.

## 9. Business Model and Payments

ArcCare's revenue should be built on real services, not data monetization: families pay per visit, per package, or per period; institutions pay for scheduling, authorization, records, and collaboration tools; Hubs charge explicit referral, review, or matching fees; verification, insurance, settlement, and complaint handling can be separate services; where eligibility exists, integration with insurance or long-term care programs follows local rules.

Payments should favor established fiat currency and local methods. ABT or other on-chain mechanisms may support specific settlement or participation incentives, but they must not be tied to health data, and token speculation must not become the growth engine. For families, transparent fees, clear refunds, and checkable insurance matter more than whether payment is "on-chain."

## 10. Mapping to ArcBlock Technology

| Need | Relevant capability |
| --- | --- |
| Identity of patients, families, institutions, caregivers | DID, DID Document |
| License, training, and insurance credentials | Verifiable credentials with authoritative issuers |
| Controlled connections between organizations and people | DID Mesh, DID-TLS |
| Service descriptions and institution discovery | AUP, Care Hubs |
| Care documents and consent records | AFS (encryption, permissioned access; key management must be validated) |
| Agent interaction | Agent Access, MCP (strictly limited to non-clinical tasks) |
| Organizational participation | NFT Factory (use cautiously; no sensitive data) |
| Settlement and audit proofs | On-chain credentials, optional ABT |

DID, AFS, and verifiable credentials provide tools for identity, authorization, and evidence, but they are not a compliance certification and cannot guarantee medical safety. Data governance, legal review, insurance, and institutional partnerships remain prerequisites. Any technical design should first answer: who needs to see what, under which circumstances, with whose consent, for how long, and how can it be revoked?

## 11. A Phased MVP

- **Phase 0: scope and compliance assessment.** Work with licensed institutions, legal counsel, and privacy experts to define the non-clinical boundary, complete a privacy impact assessment, insurance, and emergency procedures. Do not include diagnosis or emergency care in the product.
- **Phase 1: one city, one service.** Choose one of post-discharge non-clinical home support, appointment accompaniment, or rehabilitation assistance. Onboard a small number of vetted institutions and caregivers and prove identity checks, booking, consent, service records, family confirmation, and payment. Do not exchange full records yet.
- **Phase 2: minimal cross-institution sharing.** With explicit consent and audit, pilot selective exchange of discharge summaries, rehabilitation plans, and care summaries. Add a second Hub to test interoperability.
- **Phase 3: open protocols and third-party Hubs.** Connect to institutional systems, regional platforms, and standards bodies; open interfaces and audit mechanisms.
- **Phase 4: agent assistance.** Introduce scheduling, summary, translation, and matching agents within strict boundaries. Clinical judgment remains with professionals.

Metrics should include care completion, consent completion, complaint and adverse-event response time, anomalous access, and quality sampling. **If privacy incidents cannot be controlled, liability cannot be assigned, or regulatory uncertainty remains, expansion should stop.** This field has no room for "ship first and patch later."

## 12. Risks and Boundaries

- **Privacy and data breaches.** Leaked health records have severe consequences; encryption, least privilege, audit, and incident response are required.
- **Consent quality and family conflict.** Patients may not understand, may be pressured, or may lose cognitive capacity. When families disagree, patient wishes and legal agency rules take priority; accessible communication and independent support are needed.
- **Scope and qualifications.** Caregivers may cross into medical acts; credentials may be forged, expired, or borrowed. Define scope, train, supervise, and verify through authoritative issuers and sampling.
- **Emergencies, liability, and insurance.** A network cannot replace emergency services; when liability, coverage, or claims are unclear, users bear the greatest risk.
- **Regulatory differences.** Licensing, privacy, and telehealth rules vary by jurisdiction; copying a model is not copying compliance.
- **Digital divide and supply costs.** Older and lower-income households may not use a new entry point, and caregiver shortages and limited ability to pay persist. Offline and human channels are needed; technology cannot solve supply alone.
- **Interoperability.** Institutional systems, standards, and data dictionaries differ; integration costs cannot be underestimated.

## Conclusion: Get One Care Handoff Right First

ArcCare is not an attempt to rebuild medicine on a blockchain. It is a cautious attempt to close a specific gap: **with patient authorization, necessary care information can move safely between institutions and professionals, qualifications can be verified, and families no longer have to act as the human integration layer between systems.**

That requires a great deal of non-technical work: compliance review, institutional partnerships, professional supervision, insurance, and emergency procedures. If those foundations hold, an open network can help fragmented care services coordinate more continuously and accountably. If they do not, even an elegant technical architecture has no business entering real medical settings.

**Care is not a traffic business. Safety and trust come before network scale.**

---

This article is part of the ArcBlock Open Application Network series. Related reading: [The ArcBlock Ecosystem: From Applications to an Open Business Internet](/en/blog/arcblock-ecosystem/), [Open Application Network: Making Applications Discoverable, Connected, and Composable](/en/blog/open-application-network/).
