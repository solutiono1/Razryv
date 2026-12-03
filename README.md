# Razryv

**The gap, closed in ~1 second.**

Razryv is on-chain, cross-chain price-divergence protection. It watches the
ETH/USDC price across **Base Sepolia** and **Unichain Sepolia**, and the instant
the two pools diverge past your threshold, it rebalances you to safety
automatically. No bot, no solver, no counterparty.

Built for the **Reactive Omni Buildathon** · track **Every Second Counts**.

![Track](https://img.shields.io/badge/track-Every%20Second%20Counts-3478F6)
![Status](https://img.shields.io/badge/status-live%20on%20Lasna%20testnet-28c840)
![License](https://img.shields.io/badge/license-BUSL--1.1-3478F6)

**Live demo:** [razryv.pages.dev](https://razryv.pages.dev)

---

## Quickstart

```bash
git clone https://github.com/solutiono1/Razryv.git
cd Razryv/frontend
npm install
npm run dev        # → http://localhost:5173
```

The dashboard reads live chain state with zero setup: current Base and Unichain
prices, the gap, the threshold, and the real `Sync → GapCrossed → Rebalanced`
timeline.

---

## The demo (the full loop, on-chain)

A `Sync` event on one pool flows through a reactive contract and fires a
callback on the other chain. All three legs are real, verifiable transactions:

| Leg | Chain | Tx hash |
|---|---|---|
| ① Origin `Sync` on Pool A | Base Sepolia | `0x204c5d56214870886bb1a8b26fa62cdff91e5d8e2ae0c62ec92e9e4f3741d8ba` |
| ② Reactive `react()` on guard | Lasna | `0x5b6eea9874b1f2e35c02bf55662b2851e23d55dbb30c2ca81a67ac91920f7f97` |
| ③ Callback `Rebalanced` | Unichain Sepolia | `0xf8aa13419ea489ac319f30c6ac30a25b6223e8ba5ffb5f82c6bf071813e84e49` |

**Full-loop latency: ~1 to 2 seconds** (measured across all three legs, not
just one). The `harness/` directory re-triggers this and measures it live,
including a naive-bot head-to-head:

| Approach | Latency | Needs |
|---|---|---|
| **Razryv (Reactive)** | ~1 to 2s | nothing (on-chain) |
| Bot, 2s poll | ~3.5s | 24/7 server + hot keys |
| Bot, 5s poll | ~6.5s | 24/7 server + hot keys |
| Bot, 10s poll | ~11.5s | 24/7 server + hot keys |

A bot reacts to a poll. Razryv reacts to the event itself, deterministically,
with no operator and no mempool race.

---

## How it works

```
Base Sepolia (origin)          Reactive Lasna             Unichain Sepolia (dest)
┌─────────────────┐  Sync      ┌──────────────────────┐ cb ┌──────────────────────┐
│ RazryvPool A    │ ─────────▶ │ ReactiveGuard        │ ─▶ │ CallbackRebalance    │
│ ETH/USDC        │            │ priceA, priceB       │    │ protected swap       │
└─────────────────┘            │ gap > threshold → cb │    └──────────────────────┘
┌─────────────────┐  Sync      └──────────────────────┘
│ RazryvPool B    │ ─────────▶
│ ETH/USDC        │
└─────────────────┘
```

- **`RazryvPool`** — a constant-product AMM emitting `Sync` on every reserve
  change. Deployed on Base Sepolia and Unichain Sepolia (we control reserves so
  the demo trigger is deterministic).
- **`ReactiveGuard`** (Lasna) — subscribes to `Sync` on both pools, derives each
  chain's price from the event, keeps the last-known prices, and when the gap
  crosses the threshold, requests a callback to Unichain.
- **`CallbackRebalance`** (Unichain Sepolia) — receives the callback, guarded by
  `onlyServiceProvider` + `onlyCallbackSender`, and emits `Rebalanced`.

The comparison and the decision happen **inside `react()`** — the reactive
contract is the thing doing the work, not a relay for a bot.

---

## Deployed (Lasna testnet)

| Contract | Chain | Address |
|---|---|---|
| `RazryvPool` A | Base Sepolia (84532) | `0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2` |
| `RazryvPool` B | Unichain Sepolia (1301) | `0x68E836536804520E336A38D0ceD68E49B45D2b9d` |
| `ReactiveGuard` | Lasna (5318007) | `0x68E836536804520E336A38D0ceD68E49B45D2b9d` |
| `CallbackRebalance` | Unichain Sepolia (1301) | `0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2` |

*(Pool B and the guard share an address, as do Pool A and the callback — the
same deployer key at the same nonce on fresh chains. Chain ID disambiguates.)*

---

## Repository layout

```
razryv/
├── PROJECT_BRIEF.md        # canonical brief (read first)
├── internal/               # plan, prd, architecture, design, decisions, audits, status
├── contracts/              # Solidity + Foundry
├── harness/                # latency harness + bot head-to-head
└── frontend/               # Vite + React landing page + dashboard
```

## Run it

### Frontend (live, zero setup)
```bash
cd frontend
npm install
npm run dev          # → http://localhost:5173
```
Deployed addresses are baked in, so the dashboard reads live chain state with no
`.env` required.

### Contracts (build + test)
```bash
cd contracts
forge build
forge test           # 4 passing
```
Dependencies in `contracts/lib/` are gitignored; clone them first:
```bash
cd contracts/lib
git clone --depth 1 https://github.com/Reactive-Network/reactive-lib-omni.git reactive-lib-omni
git clone --depth 1 https://github.com/foundry-rs/forge-std.git forge-std
```

### Harness (owner only, re-triggers the live loop)
```bash
cd harness
npm install
cp .env.example .env   # paste the deploy key (testnet only, gitignored)
npm run measure        # re-triggers the loop, measures t0/t1/t2 + bot head-to-head
```

---

## Why Reactive Omni

The whole point of Razryv is that the rule lives **on-chain** and reacts to the
**event itself** at ~1 second. A keeper bot doing this would need to run 24/7
on two chains, hold hot keys, poll for price changes (so its latency grows with
its poll interval), and submit transactions that race the mempool. Razryv does
it deterministically, operatorless, in ~1 second. That is the thing Reactive
Omni's ~1s blocks and instant finality unlock.

## Track

**Every Second Counts** — DeFi where reaction time matters, on Base Sepolia and
Unichain Sepolia with Reactive Omni in the middle.

## License

Business Source License 1.1 (BUSL-1.1). Source-available: you may view, modify,
and use it for non-production purposes. It converts to the MIT License on
2028-12-02. See [LICENSE](LICENSE).
