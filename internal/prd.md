# Razryv — PRD (Product Requirements)

## Vision
Put your cross-chain risk rule on-chain. Razryv detects the ETH/USDC price **gap** between Base Sepolia and Unichain Sepolia and rebalances you to safety in ~1 second — no bot, no solver, no counterparty.

## Users
- **Retail LP / DeFi user** whose liquidity is fragmented across chains and can't babysit it 24/7.
- **Hackathon judges** (Reactive team) — the real audience for the demo.

## Core loop (must ship)
1. User defines a **guard**: threshold % + which pools/chains + action (rebalance to safety).
2. Reactive contract watches `Sync` on both pools, keeps last-known prices.
3. Gap crosses threshold → callback fires on Unichain → protected swap + `Rebalanced`.
4. Dashboard shows full-loop timeline + **measured latency** + bot comparison.

## Features (priority order)
- **P0 — Guard engine (on-chain).** The reactive + callback contracts. Nothing ships without this.
- **P0 — Demo trigger.** Deterministic: we deploy our own mock pools and set reserves; one swap crosses the gap.
- **P0 — Latency readout.** t0→t1→t2 with tx hashes. This is the track's ask.
- **P1 — Dashboard.** Guard overview, live gap gauge, threshold, event timeline, latency + bot head-to-head.
- **P1 — Onboarding.** Create a fresh self-custodied wallet (generate keypair) **OR** connect an existing wallet (injected/WalletConnect) — same single onboarding step.
- **P2 — Landing page.** Hero, one-line pitch, "launch app" CTA.
- **P2 — History.** Past triggers + tx hashes.
- **P3 (maybe) — Offramp.** Convert proceeds → stable/fiat. **Out of core scope** for the hackathon; placeholder only.

## Out of scope (explicit)
- Real arbitrage profitability claims. We frame as **risk protection**, not profit.
- Production security/audit. Testnet demo.
- Multi-asset / arbitrary pools (keep ETH/USDC).
- Server-side custody. Self-custody only.

## Acceptance (judge's 3 questions — see brief §3)
1. **Real work?** Gap comparison happens *inside* `react()`, not in a bot. ✅
2. **Beats the alternative?** Measured bot-vs-Reactive head-to-head proves it. ✅
3. **Runs?** Fired callback on-chain with tx hashes. ✅
