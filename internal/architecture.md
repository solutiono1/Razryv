# Razryv — Architecture

> Single source of truth for the system design. Keep this in sync with `PROJECT_BRIEF.md` §5–8 and `prd.md`.

## System overview (ASCII)

```
┌────────────────────────────────────────────────────────────────────────┐
│  FRONTEND  (Vite + React + viem + Tailwind, spacefs aesthetic)          │
│                                                                         │
│  Landing ─▶ Onboarding (create wallet OR connect wallet) ─▶ Dashboard   │
│             ─▶ (P3 maybe: Offramp)                                       │
└───────────────┬──────────────────────────────┬──────────────────────────┘
                │ sign / send txs              │ read events, prices, latency
                ▼                              ▼
┌───────────────────────────────┐   ┌───────────────────────────────────────┐
│  BACKEND (minimal, optional)  │   │  INDEXER / LATENCY HARNESS (tsx script)│
│  - thin API (serverless/Node) │   │  - read 3 chains (RPC / Reactscan)     │
│  - guard metadata + history   │◀──│  - compute t0/t1/t2                    │
│  - bot head-to-head runner    │   │  - run naive bot vs Reactive           │
└───────────────┬───────────────┘   └───────────────────────────────────────┘
                │ optional persist (Supabase/Postgres)
                ▼
┌────────────────────────────────────────────────────────────────────────┐
│  CONTRACTS (source of truth)                                             │
│                                                                         │
│  Base Sepolia (84532)      Lasna (5318007)         Unichain Sepolia (1301)│
│  ┌───────────┐  Sync       ┌──────────────────┐  cb ┌───────────────────┐ │
│  │ MockPool A│ ──────────▶ │  ReactiveGuard   │ ──▶ │ CallbackRebalance │ │
│  └───────────┘             │  priceA, priceB  │     │  protected swap   │ │
│  ┌───────────┐  Sync       │  gap>thr → cb    │     └───────────────────┘ │
│  │ MockPool B│ ──────────▶ │                  │                           │
│  └───────────┘             └──────────────────┘                           │
└────────────────────────────────────────────────────────────────────────┘
```

## Components

### 1. Contracts (chain = source of truth)
- **`MockPool`** (Base A + Unichain B) — constant-product AMM, `Sync(uint112 r0, uint112 r1)`.
- **`ReactiveGuard`** (Lasna) — inherits `AbstractReactive`; `subscribe()` to `Sync` on both pools; in `react()`: derive price from reserves, store `priceBase`/`priceUnichain`, compare gap, `requestCallbackV_1_0` → Unichain.
- **`CallbackRebalance`** (Unichain) — inherits `AbstractCallback`; `onlyServiceProvider` + `onlyCallbackSender`; protected swap + `Rebalanced` event.
- Deployment order (fixed): MockPools → ReactiveGuard → CallbackRebalance → set recipient → fund both.

### 2. Frontend
- **Landing** — hero, one-line pitch, "launch app". (spacefs-style: dark glass, electric blue, SF Pro.)
- **Onboarding** — single step with two paths: **(a)** create self-custodied wallet (generate keypair, encrypted local storage) **or** **(b)** connect existing wallet (injected / WalletConnect). *These are one flow, not two.*
- **Dashboard** — guard list, live gap gauge (priceBase vs priceUnichain), threshold slider, event timeline (origin→reactive→callback), latency readout + bot head-to-head.
- **Offramp (P3, maybe)** — convert proceeds to stable/fiat. Placeholder, out of core scope.

### 3. Backend + Database (decision)
- **Core loop needs NO backend and NO database.** The reactive contract + on-chain events are the source of truth.
- **Minimal backend** (only for dashboard niceties): a thin indexer/API that (a) reads events across 3 chains, (b) computes t0/t1/t2 latency, (c) runs the bot head-to-head.
- **Database: OPTIONAL.** Use Supabase/Postgres only to persist (1) guard metadata, (2) latency history, (3) demo bookkeeping. **Decision: skip the DB unless the dashboard needs persistence; never let it gate the loop.**

### 4. Wallet / auth
- Self-custody. No server keys. Create (local encrypted keypair) OR connect (WalletConnect/injected). Keys never leave the browser.

## Data flow (the winning moment)
1. Frontend signs a swap on MockPool A (Base) → `Sync` event.
2. ReactiveGuard `react()` fires on Lasna → computes gap → `requestCallbackV_1_0`.
3. CallbackRebalance on Unichain executes protected swap → `Rebalanced`.
4. Indexer reads block timestamps → **t2 − t0 = full-loop latency**; bot head-to-head measured in parallel.

## Key technical constraints (from brief §8)
- Reactive tx gas ≤ 900k; callback ≥ 100k. Payload first arg must be `address(0)`.
- Reactive pays lREACT; callback pays destination native token. Debt = silence.
- Cross-chain price is "last-known" (event-driven) — own this in the README.
