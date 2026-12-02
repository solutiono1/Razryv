# Razryv — Build Plan

> Deadline: **Dec 5, 2026, 20:00 UTC.** Solo build. Track: **Every Second Counts.**

## North star (from PROJECT_BRIEF.md)
Ship a **fired on-chain loop** (origin event → reactive → callback) with **measured full-loop latency** + a **bot-vs-Reactive head-to-head**. That is the win. Everything else is decoration.

## Phases (each phase = a shippable milestone)

### Phase 0 — Scaffold (now)
- Repo: `/razryv` (Foundry + Vite/React monorepo).
- Move `PROJECT_BRIEF.md` → root; `internal/` docs in place.
- `reactive-lib-omni` dependency + `@reactive` remap.

### Phase 1 — Contracts (Day 1)
- `MockPool.sol` (constant-product AMM, `Sync(uint112,uint112)` event).
- `ReactiveGuard.sol` (Lasna) — subscribe to `Sync` on both pools; store `priceBase`/`priceUnichain`; compare gap; `requestCallbackV_1_0`.
- `CallbackRebalance.sol` (Unichain Sepolia) — `onlyServiceProvider` + `onlyCallbackSender`; protected swap + `Rebalanced` event.
- Foundry unit tests: threshold logic + callback payload encoding (first arg = `address(0)`).
- Run Reactive MCP `check_rc_source` → clean.

### Phase 2 — Live loop on-chain (Day 2)
- Faucet lREACT (≤5 ETH per tx).
- Deploy order: MockPool ×2 → ReactiveGuard → CallbackRebalance → set recipient → fund both.
- Trigger a swap on Pool A → capture **all 3 tx hashes** (origin / reactive / callback).
- Fix debt/gas via MCP `get_rc_health` + `decode_callback`.

### Phase 3 — Dashboard + latency + submit (Day 3)
- Frontend: landing + onboarding + dashboard (spacefs aesthetic — see `design.md`).
- Latency harness: t0/t1/t2 from block timestamps; bot head-to-head (polling + websocket).
- README (judges' "Craft"), <3min video, submit.

## Gate (non-negotiable)
Phase 2 must be done before Phase 3 polish. **A running loop > a pretty dashboard.** If time is short, cut the bot head-to-head and offramp — never the loop or the latency number.

## Risks & mitigations (from brief §10)
1. Faucet friction → Phase 2 morning; stay <5 ETH.
2. Callback debt/gas → MCP health/decode; gasLimit ≥100k.
3. Deterministic demo → own mock pools (we set reserves).
4. Base 200ms blocks → timestamps, not block counts.
