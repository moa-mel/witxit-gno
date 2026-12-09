# Witty

**Every sale becomes credit.**

Witty is a sales-recording and merchant financial-history prototype built on [Gno.land](https://docs.gno.land). It is designed for small businesses that make frequent cash and digital sales but lack the formal records lenders typically use to assess them.

> **Project status: hackathon MVP scaffold.**
> The frontend runs in demo mode with in-memory sample data. The Gno files describe the first on-chain business logic but have not yet been verified against a specific Gno.land toolchain version or deployed to testnet. The app does not process real payments, issue real loans, or automatically collect repayments.

---

## Contents

1. [The problem](#1-the-problem)
2. [How Witty works](#2-how-witty-works)
3. [User flow](#3-user-flow)
4. [System architecture](#4-system-architecture)
5. [Project status](#5-project-status)
6. [Run and test](#6-run-and-test)
7. [Security, privacy and trust](#7-security-privacy-and-trust)
8. [Roadmap](#8-roadmap)
9. [Links](#9-links)

---

## 1. The problem

Many small shops make sales every day but keep no structured, independently reviewable transaction history. Much of their business may be in cash, and notebooks or spreadsheets are hard for an outside lender to verify.

That creates a gap:

- A shop may have regular customers and steady daily sales.
- Some of those sales are cash, with no digital payment trail.
- The merchant has no reliable, portable record of their activity.
- A lender has little information to assess the business for working capital.

### The proposed solution

Witty lets a merchant record a sale, including a cash sale, against a customer's wallet address. The customer confirms the receipt from their own wallet. The sale and its confirmation are stored in a Gno.land realm, so over time the merchant builds a history of recorded and customer-confirmed sales.

That history is useful evidence of business activity. It is **not**, by itself, proof that goods were delivered, a guarantee of repayment, or an automatic loan approval.

---

## 2. How Witty works

1. **Merchant registration.** A merchant connects a wallet and registers a shop identity on the Witty realm.
2. **Record a sale.** The merchant enters the amount, currency, payment method (cash or digital), description and the customer's wallet address.
3. **Create a receipt.** Witty assigns a unique receipt ID and records the sale as awaiting confirmation.
4. **Customer co-signs.** The designated customer wallet calls the confirmation function. The contract checks that the caller matches the customer address saved on the receipt.
5. **Build a sales history.** Confirmed receipts feed merchant sales totals and activity metrics.
6. **Review the credit profile.** Witty shows transparent metrics: confirmed sales volume, number of confirmed receipts and confirmation rate.
7. **Working-capital workflow.** A lender can review the history and, if they choose to offer financing, record a loan agreement and later repayments.

### A note on cash sales

Recording a cash sale on-chain does not prove that cash changed hands. Customer co-signing adds a second-party attestation, but it is still an attestation. Witty describes receipts as **customer-confirmed**, never as independently verified proof of payment.

### Credit profile

The contract scaffold currently calculates:

- Total amount recorded by the merchant
- Total amount represented by confirmed receipts
- Number of confirmed receipts
- Number of unconfirmed receipts
- Receipt confirmation rate

These are transparent activity indicators, not a formal credit score or lending recommendation. A future scoring model should consider sales consistency over time, refunds and disputes, business tenure and repayment history, and must keep currencies separate so amounts in different currencies are never combined as if equivalent.

### Working capital and repayment

The lending contract is a **ledger scaffold**. It records a loan and its repayments but does not transfer funds, and it does not automatically deduct repayments from sales. A real product would need its lender, funding source, repayment rules, consumer protections and legal and compliance requirements designed and reviewed separately.

---

## 3. User flow

The diagram shows the full journey from wallet connection to loan repayment, including the two decision points: whether the customer wallet matches the receipt, and whether the lender approves financing.

```text
  ╭───────────────────────────────────╮
  │      Merchant connects wallet     │
  ╰───────────────────────────────────╯
                    │
                    ▼
  ┌───────────────────────────────────┐
  │           Register shop           │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │            Record sale            │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │    Enter amount, method, wallet   │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │       Witty creates receipt       │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │    Awaits customer confirmation   │
  └───────────────────────────────────┘
                    │
                    ▼
  ╔═══════════════════════════════════╗        ╭─────────────────────╮
  ║          Customer wallet          ║─ No ─▶ │ Reject confirmation │
  ║          matches receipt?         ║        ╰─────────────────────╯
  ╚═══════════════════════════════════╝
                    │  Yes
                    ▼
  ┌───────────────────────────────────┐
  │     Mark receipt as confirmed     │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │   Update merchant sales history   │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │     Calculate activity metrics    │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │     Share profile with lender     │
  └───────────────────────────────────┘
                    │
                    ▼
  ╔═══════════════════════════════════╗        ╭─────────────────────╮
  ║          Lender approves          ║─ No ─▶ │   No loan recorded  │
  ║             financing?            ║        ╰─────────────────────╯
  ╚═══════════════════════════════════╝
                    │  Yes
                    ▼
  ┌───────────────────────────────────┐
  │       Record loan agreement       │
  └───────────────────────────────────┘
                    │
                    ▼
  ┌───────────────────────────────────┐
  │         Record repayments         │
  └───────────────────────────────────┘
                    │
                    ▼
  ╭───────────────────────────────────╮
  │   Update balance and loan status  │
  ╰───────────────────────────────────╯

  ╔═╗ decision     ╭─╮ start, end or rejection     ┌─┐ step
```

*Double-line boxes are decisions, rounded boxes are start, end or rejection states, and square boxes are steps. The diagram is plain text, so it displays the same on any platform.*

---

## 4. System architecture

The system has two layers: a Next.js frontend and a Gno.land realm made of four modules. Solid arrows (`──▶`) are built today as a demo UI and contract scaffold. Dotted arrows (`┄┄▶`) are planned connections that are not yet implemented. Like the flowchart above, this diagram is plain text.

```text
┌─ Frontend: Next.js / TypeScript ─────────────────────────────────────────────────┐
│                                                                                  │
│                             ╭───────────────────────╮                            │
│                             │   Merchant dashboard  │                            │
│                             ╰───────────────────────╯                            │
│                                         │                                        │
│             ┌───────────────────────────┼───────────────────────────┐            │
│             ▼                           ▼                           ▼            │
│  ┌─────────────────────┐     ┌─────────────────────┐     ┌─────────────────────┐ │
│  │  Sales and receipts │     │  Credit profile UI  │     │  Working-capital UI │ │
│  └─────────────────────┘     └─────────────────────┘     └─────────────────────┘ │
│             ┆                           ┆                           ┆            │
└─────────────┆───────────────────────────┆───────────────────────────┆────────────┘
              ┆ transaction calls         ┆                           ┆
              ┆                           ┆                           ┆
              ▼                           ┆                           ┆
   ╭─────────────────────╮                ┆ realm queries             ┆
   │     Adena wallet    │                ┆                           ┆
   │      (planned)      │                ┆            realm queries  ┆
   ╰─────────────────────╯                ┆                           ┆
              ┆ signed tx                 ┆                           ┆
              ┆                           ┆                           ┆
┌─ Gno.land ──┆───────────────────────────┆───────────────────────────┆────────────┐
│             ┆                           ▼                           ┆            │
│             ┆               ╭───────────────────────╮               ┆            │
│             └┄┄┄┄┄┄┄┄┄┄┄┄┄┄▶│    Witty Gno realm    │◀┄┄┄┄┄┄┄┄┄┄┄┄┄┄┘            │
│                             ╰───────────────────────╯                            │
│                                         │                                        │
│         ┌────────────────────┬──────────┴─────────┬────────────────────┐         │
│         ▼                    ▼                    ▼                    ▼         │
│ ╭───────────────╮    ╭───────────────╮    ╭───────────────╮    ╭───────────────╮ │
│ │   Merchants   │    │     Sales     │    │     Credit    │    │    Lending    │ │
│ │ Shop registry │──▶ │  Receipt log  │──▶ │ Activity stats│──▶ │  Loan ledger  │ │
│ ╰───────────────╯    ╰───────────────╯    ╰───────────────╯    ╰───────────────╯ │
│                                                                                  │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘

  ──▶ built (demo UI, contract scaffold)     ┄┄▶ planned, not yet connected
```

Inside the realm, the arrows between modules show the dependency chain: sales require a registered merchant, credit metrics read confirmed sales, and lending reads the merchant's credit history.

### Component responsibilities

| Component | Responsibility | Status |
|---|---|---|
| Next.js frontend | Merchant-facing application and screens | Demo UI implemented |
| Merchant realm logic | Register and retrieve merchant records | Initial Gno scaffold |
| Sales realm logic | Record receipts and allow customer confirmation | Initial Gno scaffold |
| Credit realm logic | Calculate sales activity metrics | Initial Gno scaffold |
| Lending realm logic | Record loan and repayment entries | Initial Gno scaffold |
| Adena wallet | Sign user transactions | Planned, not connected |
| Gno.land testnet | Public deployment and transaction execution | Not yet deployed |

### Contract entry points

The Gno package lives in `contracts/realms/witty`.

| File | Main functions |
|---|---|
| `merchant.gno` | `RegisterMerchant`, `GetMerchant`, `IsMerchant`, `SetMerchantActive`, `MerchantCount` |
| `sales.gno` | `RecordSale`, `ConfirmSale`, `GetSale`, `GetMerchantSaleIDs`, `ConfirmedSalesTotal`, `ConfirmedSalesCount` |
| `credit.gno` | `GetCreditProfile` |
| `lending.gno` | `CreateLoan`, `RecordRepayment`, `GetLoan`, `GetMerchantLoanIDs` |

The contract code is an early scaffold. Check compatibility with the exact Gno version and package conventions you deploy with, then add tests and a security review before relying on it.

---

## 5. Project status

### Done

**Frontend**
- Next.js App Router application with TypeScript and Tailwind CSS
- Merchant overview dashboard with sample sales and summary metrics
- Record-sale modal (amount, description, customer wallet, cash or digital)
- Local demo receipt creation and demo confirmation
- Credit profile and working-capital pages
- Shared sidebar and top navigation, page metadata and not-found handling

**Gno contracts**
- Merchant registration and lookup
- Sales receipt structure, with validation and unique receipt-ID checks
- Customer confirmation that checks the caller against the receipt's customer address
- Aggregation of confirmed receipts per merchant
- Basic merchant activity profile
- Loan and repayment ledger with amount and caller checks

**Project setup**
- npm scripts and dependencies, TypeScript, Tailwind, PostCSS and ESLint configuration
- `.gitignore`, README and MIT license

### Not implemented yet

- Frontend-to-Gno queries and transactions
- Adena wallet connection and transaction signing
- Real customer confirmation from a second wallet
- Testnet deployment and a verified deployment address
- Automated tests for the Gno realm
- Real coin transfers, loan disbursement or automatic repayment
- Lender authentication, underwriting, dispute handling and production security

---

## 6. Run and test

### Requirements

- Node.js 20.9 or later and npm
- Go and the Gno development tools listed in the current Gno.land documentation
- A browser

### A. Run the frontend demo

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

### B. Try the dashboard

1. Open the dashboard and review the sample merchant metrics and recent sales.
2. Select **Record a sale**.
3. Enter a positive amount, a customer wallet address and a description, then choose Cash or Digital.
4. Submit. A new receipt appears at the top of the sales table with a pending status.
5. Select **Demo: confirm** on that receipt. Its status changes to Confirmed and the dashboard metrics recalculate.
6. Open **Credit profile** and **Working capital** to see the placeholder experiences.

**Demo limitation:** state is held in React memory, so a page refresh restores the sample data. The confirm button only simulates a status change. It does not authenticate a customer or submit a blockchain transaction.

### C. Check the Gno package

Install the toolchain by following the [official getting-started guide](https://docs.gno.land/builders/getting-started), then confirm the commands are available:

```bash
gno --help
gnodev --help
gnokey --help
```

From the contract directory, run the checks your toolchain supports:

```bash
cd contracts/realms/witty
gno fmt ./...
gno test ./...
```

Gno toolchain and standard-library APIs change over time. If a command or import is rejected, consult the documentation for your exact version and update the scaffold. A successful frontend run is not proof that the contracts compile or can be deployed.

### D. Contract test checklist

Once the realm compiles on your toolchain, add tests covering at least:

| Test | Expected result |
|---|---|
| Register merchant with valid details | Stored under the caller's address |
| Register the same merchant twice | Rejected |
| Record sale from an unregistered address | Rejected |
| Record sale with zero or negative amount | Rejected |
| Record sale with a duplicate receipt ID | Rejected |
| Confirm sale from the designated customer | Receipt becomes confirmed |
| Confirm sale from a different wallet | Rejected |
| Confirm an already confirmed receipt | Rejected |
| Read merchant profile | Totals and counts reflect confirmed and unconfirmed receipts |
| Record repayment above the remaining amount due | Rejected |
| Record repayment from a non-merchant address | Rejected |

### E. Testnet deployment

Deployment is not configured in this starter. Before deploying:

1. Choose a Gno namespace you are authorized to use. The current module path is a placeholder.
2. Compile and test the realm on the target toolchain.
3. Review access control, storage growth, receipt-ID uniqueness, integer bounds and currency handling.
4. Deploy following the current official Gno.land instructions.
5. Record the actual deployment path and transaction details in this README.
6. Connect the frontend to the deployed realm and test with separate merchant and customer wallets.

---

## 7. Security, privacy and trust

- **No personal data on-chain.** Do not store customer names, phone numbers, addresses, national ID numbers or similar information on a public blockchain. Use wallet addresses and opaque receipt identifiers. If off-chain personal data is ever introduced, collect only what is necessary and obtain consent.
- **Merchant entries are not proof.** A merchant's own record is not independent evidence of a sale. Customer co-signing is an additional attestation, not proof of delivery or cash exchange.
- **Confirmation access control.** The confirmation function must accept only the wallet address designated on the receipt.
- **Disputes and refunds.** Add dispute, cancellation and refund handling before treating receipts as lending evidence.
- **Currency and units.** Prevent currency mixing and define amount units clearly (for example, kobo rather than naira for NGN).
- **Lending is bookkeeping only.** The loan functions do not custody funds, transfer tokens or guarantee repayment.
- **Regulatory review.** A real lending deployment needs legal, regulatory, security and consumer-protection review in every jurisdiction where it operates.

---

## 8. Roadmap

- [x] Initial Next.js, TypeScript and Tailwind project
- [x] Merchant dashboard and demo sales workflow
- [x] Initial Gno realm source files for merchant, sales, credit and lending
- [ ] Compile and test contracts against the selected Gno.land toolchain
- [ ] Add comprehensive Gno tests
- [ ] Connect Adena wallet
- [ ] Connect frontend reads and writes to the Gno realm
- [ ] Implement customer-side receipt confirmation
- [ ] Deploy to Gno.land testnet
- [ ] Build the lender review and loan agreement workflow
- [ ] Add dispute and refund handling and a production security review

---

## 9. Links

- [Gno.land documentation](https://docs.gno.land)
- [Getting started](https://docs.gno.land/builders/getting-started)
- [Gno.land networks](https://docs.gno.land/resources/gnoland-networks/)
- [Gno.land faucet](https://faucet.gno.land)
- [Gno.land source repository](https://github.com/gnolang/gno)
- [Adena wallet](https://adena.app)

---

## License

Licensed under the MIT License. See [LICENSE](./LICENSE).