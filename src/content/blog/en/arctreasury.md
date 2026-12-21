---
title: 'ArcTreasury: DAO Treasury Management'
description: 'ArcTreasury is a concept for DAO treasury management: multi-chain assets held in multisig wallets, with income and expense records, budgets, spend requests, approval flows, automated payments, and readable financial reports under explicit reserve and risk rules. The question is not where the money sits, but who may spend it, on what, with whose approval, and whether it can be reconciled afterward.'
pubDate: '2026-12-21'
tags: ['DAO', 'ArcTreasury', 'Treasury', 'Multisig']
cover: '/images/covers/arctreasury-en.jpg'
---

> **Note**: ArcTreasury is a product concept and target architecture, still at the idea stage and not yet released. The features, economic parameters, and implementation described here are goals, not existing functionality; multisig schemes, compliance paths, and launch scope still need validation.

A DAO finishes a phase of work and receives a 20,000 USDC milestone payment. The money lands in someone's address, or in a multisig wallet. Then the questions start: who is paying the server bill this month? Was the design outsourcing invoice approved last week? How much reserve is left, and how many months will it last? Nobody can answer immediately.

Three months later the books no longer reconcile. Who approved what, and why, and where is the contract, and was this already paid — everything requires digging through chat history. The problem is not bookkeeping. It is that **the authorization process around money left no structure.**

## 1. A Multisig Is Not Treasury Management

A multisig solves the problem that no single person should be able to move funds. That is necessary infrastructure, but far from sufficient. It does not answer: which budget does this expense belong to? Is the amount inside an already-approved envelope? Who requested, reviewed, and approved it? Is it a duplicate of something paid last month? At the current burn rate, how long can the reserve last?

Handing those questions to "someone mentions it in chat and the signers sign" saves trouble in the short run and produces financial chaos in the long run. **A multisig is a safe, not a finance function.**

Treasury management has to deliver transparency, traceability, and authorization: complete and readable records, every payment tied back to a budget, request, and approval, and permissions explicitly assigned and limited.

## 2. The ArcTreasury Structure

ArcTreasury is a chain of connected parts: purpose-isolated fund accounts, multisig and signing policy, periodic budgets, spend requests, approval flows, payment execution, and financial reporting. Together they cover the path from "where the money sits" to "how it is spent, who approved it, and how we prove it."

## 3. Core Features

1. **Accounts isolated by purpose.** Operations, rewards, marketing, and reserve are managed separately, so there is no single pool that anything can be spent from; an overrun is visible immediately.
2. **A multi-chain view with multisig.** Stablecoins, major assets, and cross-chain positions are aggregated and labeled by chain, address, liquidity, and custody; multiple multisigs or signer combinations are supported with limits, thresholds, and emergency procedures. Cross-chain assets must distinguish "on the books" from "available now."
3. **Income and expense records with reconciliation.** Every inflow and outflow links to its source, budget, request, and approval; contracts, invoices, and delivery proof can be attached; duplicate or anomalous payments are flagged.
4. **Budget management.** Category budgets, caps, and owners for a quarter or a year, with used, remaining, and overrun shown live. Budget changes go through a change log rather than silently editing a number.
5. **Spend requests and approval flows.** A fast path for small in-budget amounts and tiered approval for larger ones; requester, reviewer, and approver are separated; over-budget or off-budget spending enters a stricter process.
6. **Automated payments.** Recurring stipends, milestone releases, or condition-triggered transfers (for example, allocating a share when revenue arrives) can run by rule — but every rule must map to an approved budget and cap and must be pausable.
7. **Reporting and reserves.** Monthly and quarterly reports are generated: income sources, spending mix, budget execution, unpaid commitments, reserve balance, and runway; risk is managed alongside, including asset mix, concentration, counterparty risk, and spending caps.

## 4. Example: How 20,000 USDC Enters an Allocation Table

Suppose a DAO receives 20,000 USDC in revenue (the proportions and amounts below are illustrative only; the actual rules must be set by the DAO itself, and nothing here is a promise of returns or distribution):

| Purpose | Allocation | Amount (illustrative) |
| --- | --- | --- |
| Core development | 30% | 6,000 USDC |
| Operations and maintenance | 20% | 4,000 USDC |
| Contributor rewards | 20% | 4,000 USDC |
| Hub promotion | 15% | 3,000 USDC |
| Reserve | 15% | 3,000 USDC |

The table itself is not treasury management. ArcTreasury has to answer: how the 20,000 USDC is identified and routed into five accounts; how each subsequent expense maps to those categories; whether the reserve share is genuinely protected from day-to-day spending; and how all of this is proved at month end.

## 5. How One Spend Request Travels

1. **Recognize income and confirm the allocation.** The incoming transfer is linked to the payer, contract, or milestone; funds are routed into purpose accounts under pre-approved rules, and the rules can call [ArcSplit](/en/blog/arcsplit/) to compute shares.
2. **Submit the request.** The requester fills in purpose, amount, payee, budget, and supporting documents such as a server bill or outsourcing delivery record.
3. **Tiered approval.** Small in-budget amounts use the fast path; over-budget, large, or new-payee requests require more signers.
4. **Execute payment.** Payment runs manually, on schedule, or triggered by a milestone; the result and transaction hash return to the system.
5. **Update records and reports.** Budget balances, expense records, and reports update accordingly; anomalies such as duplicate payments, budget drift, or changed payees trigger alerts.
6. **Review on a cycle.** Budget execution and reserve changes are reviewed, and [ArcProposal](/en/blog/arcproposal/) decides whether to adjust the next period's budget.

## 6. How It Composes With Other Tools

- With [ArcSplit](/en/blog/arcsplit/): ArcSplit decides how revenue is shared by rule; ArcTreasury holds the funds and handles authorization and execution. Keeping them separate lets the rules be audited independently.
- With [ArcProposal](/en/blog/arcproposal/): large spending, budget adjustments, and signer changes are authorized by proposal and vote, then executed by the treasury system.
- With [ArcGrant](/en/blog/arcgrant/): a grant program's pool, disbursement schedule, and acceptance payments can sit under the treasury's grant account.

## 7. What AI Can Do

AI suits repetitive, checkable finance work: categorizing incoming payments and invoices; summarizing spend requests; forecasting runway; flagging anomalies such as a category over budget several periods running, a payee paid twice in a short window, or an amount inconsistent with the contract; drafting the monthly report.

But AI cannot become the approver. **Signing, disbursement, and permission changes must be executed by human signers under the rules**; an AI-generated report is a draft, not an audit opinion. Marking uncertainty is more valuable here than producing a tidy conclusion.

## 8. Business Model and Value

Basic accounts, records, and reports can be free, with fees for managed volume, automated payment runs, or advanced reporting; multisig custody, compliance review, outsourced finance, and audit support can be separate services. For a small DAO the value is not having to hire a finance person; for a growing project it is being able to show contributors and investors where the money went.

Fees must correspond to a service actually provided, not an unexplained percentage taken from every payment. That would be indistinguishable from the intermediary model DAOs want to avoid.

## 9. Risks and Limits

- **Transparency is not total disclosure.** Publishing a wallet address does not make the books readable; publishing every individual payout may violate privacy. Access has to be layered: who sees totals, who sees details, who sees identities.
- **Signer collusion and lost keys.** A multisig reduces single-point risk but does not prevent signers from acting together in bad faith or keys becoming unrecoverable; rotation, backup, and emergency plans are required.
- **Automation and cross-chain risk.** Condition-triggered payments depend on whether the data source is trustworthy, and bridges, exchanges, and custodians carry risks outside the tool's control; caps, pause switches, and contingency plans are essential.
- **Volatility and liquidity.** Stablecoins are not risk-free, asset prices move, and locked or staked funds may not be available when payment is due.
- **Legal, tax, and accounting.** Who is the payee, whether a payment constitutes wages or income, whether invoices and withholding apply — rules differ by jurisdiction, and the tool cannot substitute for professional advice.
- **Illustrations are not commitments.** The allocation table and amounts here are explanatory only. Any distribution rule must be decided and published by the DAO itself.

## 10. A Minimal Viable Start

Do not build multi-chain support, automated payments, and complex signing policies first. The MVP needs just one multisig, one main account with a clear purpose, one monthly budget table, one request-review-approve-pay flow, and a monthly record.

Run three to five real spending scenarios for a month: servers, design outsourcing, community rewards, a reserve transfer. The questions are modest: are requests clearer? Is approval faster and better grounded? Can a report be understood? If a team cannot sustain even this, more automation will only amplify the chaos.

ArcTreasury's value is not turning a DAO into a company. It is making the use of funds understandable, authorized, and reconcilable. **How money is spent should be as clear as where it went.**

---

This article is part of the DAO Tooling Ecosystem series. Related reading: [The DAO Tooling Ecosystem: From Solo DApps to Open Collaboration](/en/blog/dao-tooling/).
