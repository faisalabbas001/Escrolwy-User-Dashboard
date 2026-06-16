# 💸 Escrowly — User Dashboard

> The customer-facing app for the Escrowly crypto-escrow platform. A sleek, responsive React 19 + Vite single-page app where users create secure escrow deals, manage multi-currency crypto wallets, fund and release transactions as buyer / seller / broker, and resolve disputes — wrapped in an accessible, dark-mode-ready UI.

<p align="left">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white">
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="Radix UI" src="https://img.shields.io/badge/Radix_UI-Accessible-161618?logo=radixui&logoColor=white">
  <img alt="React Router" src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white">
  <img alt="Iconify" src="https://img.shields.io/badge/Iconify-Icons-1769AA?logo=iconify&logoColor=white">
</p>

<p align="left">
  <a href="https://escrowly.com/"><img alt="Live" src="https://img.shields.io/badge/🌐_Live-escrowly.com-2563EB?style=for-the-badge"></a>
</p>

> 🌐 **Live platform:** [escrowly.com](https://escrowly.com/)

### ✨ Live preview

<img width="1825" height="946" alt="escrolwy-admin1" src="https://github.com/user-attachments/assets/77ef2f81-d27e-4956-a190-7a01c2b0a0cf" />


*The Escrowly experience — start a crypto escrow for domains, vehicles, real estate and high-value goods in a few clicks.*
<img width="1825" height="946" alt="escrolwy-userdashbord" src="https://github.com/user-attachments/assets/08839d9c-30c4-449b-8802-d2a392d2ea4a" />


*Escrowly services: Smart Contract Escrow, Digital Asset Escrow and Real Estate Crypto Escrow.*

<img width="1825" height="946" alt="escrolwy-userdashbord1" src="https://github.com/user-attachments/assets/0fa4b4d2-3cd4-4967-a09d-18953004979e" />


---

## 📋 Table of Contents

1. [Overview](#-overview)
2. [What users can do](#-what-users-can-do)
3. [The escrow journey](#-the-escrow-journey)
4. [Page map](#-page-map)
5. [Tech stack](#-tech-stack)
6. [Design system](#-design-system)
7. [Project structure](#-project-structure)
8. [Getting started](#-getting-started)
9. [Available scripts](#-available-scripts)
10. [Project status](#-project-status)

---

## 🎯 Overview

Escrowly lets two parties who don't trust each other transact safely: the platform holds crypto **in escrow** until both sides are happy. This repository is the **user dashboard** — the interface buyers, sellers and brokers use to do exactly that.

It supports **USDT & USDC** across multiple networks (TRC20 / ERC20 and more), per-user **Main** and **Escrow** wallets, a role-aware transaction flow, two-factor security, KYC verification, multi-language UI (EN / 中文 / FR / DE / RU), and a polished light/dark theme.

```
            ┌──────────────────────────────────────────────┐
            │             Escrowly User Dashboard          │
            │   React 19 · Vite · Tailwind 4 · Radix UI    │
            ├──────────────────────────────────────────────┤
            │  Wallets   │  Transactions  │  Account  │ … │
            │  deposit / │  buyer/seller/ │  2FA·KYC· │   │
            │  withdraw  │  broker flow   │  limits   │   │
            └──────────────────────────────────────────────┘
                       ▲ connects to the Escrowly BFF / backend
```

---

## 🙋 What users can do

- **Manage wallets** — view total balance across **Main** and **Escrow** wallets, deposit crypto across multiple networks, withdraw to external addresses or other Escrowly users, and transfer between wallets.
- **Create escrow transactions** — start a deal as **buyer, seller, or broker**, specifying amount, currency and category.
- **Drive a deal to completion** — step through Agreement → Payment → Delivery → Inspection with a guided multi-step flow.
- **Track everything** — filter transactions by All / Active / Completed / Disputed and view them from each party's perspective.
- **Share deals instantly** — generate a QR code and share a transaction via WhatsApp, Email, Messenger or X.
- **Raise & track disputes** — escalate problem transactions and follow their status.
- **Secure the account** — enable 2FA, change password, set notification preferences and transaction limits.
- **Verify identity** — complete KYC / account-type verification.
- **Get support** — submit inquiries and track responses.

---

## 🔄 The escrow journey

```
   START                                                              COMPLETE
   ─────                                                              ────────
   Create deal ─► Counterparty accepts ─► Buyer funds escrow ─► Seller delivers
   (buyer/seller/broker)                       │ funds held safely        │
                                               ▼                          ▼
                                        Buyer inspects ──── satisfied ──► Funds released to seller ✅
                                               │
                                          not satisfied
                                               ▼
                                          Open a DISPUTE ⚖  (resolved with platform support)
```

Each role sees a tailored detail view — **Buyer**, **Seller** and **Broker** screens — plus dedicated states for payment, payment-received, deposit issues and closed deals.

---

## 🗺️ Page map

### Public
| Route | Page | Purpose |
|---|---|---|
| `/sign-in` | SignIn | Email/password + social (Google, Apple) login |
| `/sign-up` | SignUp | Account registration |

### Dashboard & Wallet
| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Balance overview, get-started steps, quick wallet actions |
| `/wallet/overview` | WalletOverview | All wallets + recent activity |
| `/wallet/main` | Main | Main wallet: deposit / withdraw / transfer |
| `/wallet/escrow` | Escrow | Escrow wallet management |

### Transactions
| Route | Page | Purpose |
|---|---|---|
| `/transaction` | Transaction | Empty state / entry point |
| `/transaction/start-transaction` | StartTransaction | Create a new escrow deal |
| `/transaction/transaction-all` | TransactionAll | All transactions |
| `/transaction/transaction-active` | TransactionActive | Active / ongoing |
| `/transaction/transaction-complete` | TransactionComplete | Completed |
| `/transaction/transaction-dispute` | TransactionDispute | Disputed |
| `/transaction/transaction-create` | TransactionCreate | Success page + QR sharing |

### Transaction details (role & step views)
`/detail-trx/buyer` · `/seller` · `/broker` · `/payment` · `/complete` · `/received` · `/deposit-issue` · `/closed`

### Account
| Route | Page | Purpose |
|---|---|---|
| `/account/account-info` | AccountInfo | Personal & business profile |
| `/account/account-password` | AccountPassword | Change password |
| `/account/account-auth` | AccountAuth | Two-factor authentication |
| `/account/account-notification` | AccountNotification | Notification preferences |
| `/account/account-payment-method` | AccountPayMethod | Payment methods |
| `/account/account-payment-limit` | AccountPayLimit | Transaction limits |
| `/account/account-verification` | AccountVerification | KYC / account type |
| `/account/account-language` | AccountLanguage | Language (EN/中文/FR/DE/RU) |

### Contact & support
`/contact` · `/contact/submit-inquiry` · `/contact/contact-table`

---

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 (SPA) |
| **Build tool** | Vite 6 |
| **Language** | JavaScript (JSX) + TypeScript (mixed) |
| **Styling** | Tailwind CSS 4 + tailwindcss-animate, CSS variables |
| **UI primitives** | Radix UI + shadcn/ui (accessible, ARIA-compliant) |
| **Routing** | React Router DOM 7 |
| **State** | React hooks (no Redux/Zustand) |
| **Icons** | Iconify React + Lucide React |
| **Animations** | lottie-react |
| **Dates** | date-fns |
| **OTP input** | input-otp |
| **Theming** | next-themes (light / dark) |
| **Utilities** | clsx + tailwind-merge, custom `useMediaQuery` hook |

---

## 🎨 Design system

- **Themeable** light & dark modes driven by CSS custom properties (`surface-*`, `primary`, `secondary`, grey scale).
- **Mobile-first responsive** layout via a custom `useMediaQuery` hook.
- **Accessible by default** — components built on Radix UI primitives.
- **Reusable component library** — `Button` (primary / outline / nude / ghost), `Input`, `Dropdown`, `Tabs`, `Accordion`, `Stepper`, `Chip`, `Popover`, dialogs and more, all in `src/components`.
- **Currency-aware UI** — bundled USDT / USDC and country-flag iconography.

---

## 📂 Project structure

```
escrowly-user-dashboard/
├── src/
│   ├── pages/             # 30+ pages: Home, sign-in/up, wallet, transaction,
│   │                      #   detail-trx, account, contact
│   ├── components/        # reusable UI: Layout, Button, Stepper, Tabs, Dropdown…
│   │   └── ui/            # shadcn primitives (button, dialog, checkbox…)
│   ├── assets/            # icons, currency & country flags, images
│   ├── lib/               # utils.ts (cn helper), useMediaQuery hook
│   ├── App.jsx            # router setup
│   ├── main.jsx           # entry point
│   └── index.css          # global styles + theme tokens
├── components.json        # shadcn/ui config
├── vite.config.js
└── tsconfig.json
```

---

## 🚀 Getting started

### Prerequisites

- **Node.js 20 LTS or 22 LTS** (Vite 6 requires Node 18+)

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev
```

> When wiring up the backend, point the app at the Escrowly **BFF gateway** via a `VITE_API_BASE_URL` environment variable.

---

## 📜 Available scripts

| Script | Action |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Produce an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint the codebase with ESLint |

---

## 📌 Project status

The dashboard is a **fully built, high-fidelity UI** covering the complete escrow, wallet, account and support experience. Screens are wired with React Router and the shared component system; backend integration against the Escrowly BFF (auth, transactions, wallets, payments, disputes) is the next layer to connect.

---

<p align="center">
  <i>Built with React 19 · Vite · Tailwind CSS 4 · Radix UI — a fast, accessible, multi-language escrow experience.</i>
</p>
