# Razryv — Build TODO (step-by-step)

> Check boxes as you go. Update `status-and-handoff.md` on every session. This is the granular execution list; `plan.md` is the phase-level plan; `PROJECT_BRIEF.md` is the canon.

## Legend
`[ ]` todo · `[x]` done · `[~]` in progress · `[!]` blocked

## Phase 0 — Scaffold
- [x] Research (hackathon + Reactive docs + team blog / judging philosophy)
- [x] `PROJECT_BRIEF.md` + `internal/` docs written
- [x] Create `/razryv` folder + move docs into `internal/`
- [ ] `git init` + first commit
- [ ] Root `README.md` + `.gitignore`
- [~] `frontend/` scaffold (Vite + React + TS + Tailwind v4 + viem)
- [ ] `contracts/` scaffold (Foundry) — [!] forge not installed yet

## Phase 1 — Contracts (Foundry)
- [ ] Install Foundry (`foundryup`)
- [ ] `contracts/` init + `reactive-lib-omni` dep + `@reactive` remap
- [ ] `MockPool.sol` — constant-product AMM, `Sync(uint112,uint112)` event
- [ ] `ReactiveGuard.sol` — subscribe `Sync` on both pools, store `priceA`/`priceB`, gap compare, `requestCallbackV_1_0`
- [ ] `CallbackRebalance.sol` — `onlyServiceProvider` + `onlyCallbackSender`, protected swap, `Rebalanced` event
- [ ] Foundry unit tests — threshold logic + callback encoding (first arg `address(0)`)
- [ ] Reactive MCP `check_rc_source` → clean

## Phase 2 — Deploy + live loop (the gate)
- [ ] Faucet lREACT (send Sepolia ETH to faucet contract)
- [ ] Deploy `MockPool` A (Base Sepolia) + B (Unichain Sepolia)
- [ ] Deploy `ReactiveGuard` (Lasna)
- [ ] Deploy `CallbackRebalance` (Unichain) with guard address
- [ ] `setRecipient` on guard
- [ ] Fund both contracts (lREACT + ETH)
- [ ] Trigger swap → capture **3 tx hashes** (origin / reactive / callback)
- [ ] Verify full loop on explorers

## Phase 3 — Frontend (design: spacefs + designs.here + "less is better")
- [ ] Design tokens in CSS (ink #08080a, accent #3478F6, SF Pro, grain/dither)
- [ ] Landing page — one headline + one subline + one CTA + gap-split animation
- [ ] Onboarding — create wallet ⟷ connect wallet (one step)
- [ ] Dashboard — guard console: gap gauge, threshold, guards list, timeline, latency
- [ ] Wire `viem` to read chains (prices, events)
- [ ] Motion — gap-split on breach/close (the "razryv" moment)

## Phase 4 — Latency harness
- [ ] t0/t1/t2 measurement script
- [ ] Bot head-to-head (polling + websocket vs Reactive)
- [ ] Latency readout in dashboard

## Phase 5 — Polish + submit
- [ ] Root `README.md` (judges' "Craft")
- [ ] Audit pass (see `audits.md`)
- [ ] <3 min demo video
- [ ] Public GitHub repo + deployed addresses + tx hashes
- [ ] Submit before **Dec 5, 20:00 UTC**

## Next 3 actions (always keep current)
1. Scaffold `frontend/` (this turn).
2. Install Foundry → Phase 1 contracts.
3. Build MockPool + ReactiveGuard + CallbackRebalance.
