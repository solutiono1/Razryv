# Razryv — Project Brief

> ⚠️ **MANDATORY — READ FIRST.** Every agent working on this project MUST read this file in full before writing any code, deploying anything, or making a scoping decision. This is the single source of truth for the build. When in doubt, come back here.

---

## 0. TL;DR

**Razryv** — *the gap, closed in ~1 second. No bot, no solver, no counterparty.*

A reactive contract watches ETH/USDC price events on **Base Sepolia** and **Unichain Sepolia**, maintains each chain's last-known price, and the instant the cross-chain gap crosses a user's threshold, fires a protected rebalance callback on the destination chain — in ~1 second. The demo's winning moment is a **measured, honest, full-loop latency number** plus a **bot-vs-Reactive head-to-head**.

---

## 1. The Hackathon (verified facts)

- **Event:** Reactive Omni Buildathon (DoraHacks)
- **Deadline:** **Dec 5, 2026, 20:00 UTC** (15:00 UTC−5). ~3 days from now.
- **Prize pool:** $5,500 total, paid in **REACT**.
- **Tracks & prizes:**
  - **Every Second Counts** — $2,000 winner + $250 runner-up ← **OURS**
  - Set It and Forget It — $2,000 + $250
  - Reactive Meets AI — $1,000 (winner only)
- **Judging:** 4 criteria, **equally weighted**, scored 1–5 each:
  1. **Execution** — does it run? Must show reactive txs + callbacks on-chain. **Gate:** entries without them aren't scored further.
  2. **Integration** — does the reactive contract do real work, or is it bolted on?
  3. **Usefulness** — does it solve a problem real users have?
  4. **Craft** — readable code, working demo, documentation someone could follow.
- **Submission requirements:**
  - Public repo link (open-source by submission)
  - Deployed contract addresses
  - A few tx hashes showing the **full loop** (origin event → callback)
  - Demo video **under 3 minutes**
- **Ground rules:**
  - Built during the event (prior work OK as dependency, not as the submission).
  - **Base Sepolia = 200ms blocks** (since Denim upgrade) → use **timestamps, not block counts**, for any timer/cooldown/deadline.
  - Every Second Counts runs on **Lasna testnet**. (Other tracks can use mainnet or Lasna.)

---

## 2. The thesis — why this build, not another

**Sector:** Cross-chain DeFi automation (conditional-execution / keeper / solver layer).
**Niche:** Deterministic, self-custodied, cross-chain **risk** automation (price-gap detection, stop-loss, rebalancing) — the rule lives on-chain and fires with no bot, no operator, no solver.

**The problem (real, human):**
- Liquidation/stop-loss protection doesn't exist on-chain for normal users — it's off-chain bots or CEX promises. Retail users can't run 24/7 keeper infra.
- Cross-chain liquidity fragmentation creates price gaps only HFT bots can capture.
- The keeper/solver model is centralized and extractive (MEV, spread, counterparty risk).

**Reactive's own framing (from their blog "Intents, Solvers, and Borrowed Certainty"):** solvers "borrow certainty" and move risk onto themselves; Reactive's answer is to make the "true enough to act on" decision once, at protocol level, in the open. Razryv is the concrete instance of that argument.

---

## 3. The judges' lens (their own words — the attack surface)

From Reactive's *"Reactive Circuit: Incentive Program For Working Integrations"*:

> "a good reactive integration looks like: **it fits the project it sits in, it beats the alternatives a team could have reached for, and it runs.**"

Three questions every judge asks:
1. **Is the subscription doing real work?** (not bolted on)
2. **Would the project have been simpler without us?** ← the killer question
3. **Did the thing actually run?** ("Callbacks in a block explorer answer the last one.")

From the buildathon article, the track's north star:

> "The strongest entries will show their **latency numbers measured across the full loop, not just one leg of it**."
> "catching a price gap before it closes" — named as the thing ~7s blocks ruled out and ~1s blocks now enable.

**Conclusion:** the judges are literally asking for cross-chain price-gap detection with measured end-to-end latency. We build exactly that, and we answer question #2 with *evidence* (the bot head-to-head), not rhetoric.

---

## 4. The concept (final)

**Product story:** A user's ETH/USDC liquidity is fragmented across Base and Unichain. When the two pools' prices diverge past a threshold (e.g. 1.5%), their position decays and they're about to get raced. Razryv puts the risk rule on-chain — it detects the gap and rebalances to safety automatically in ~1 second.

**Key insight (technical):** a reactive contract can't query chain state at `react()` time — it only receives the `LogRecord` (event topics + data). So price is derived from the pool's `Sync`/`Swap` event fields, and the reactive contract maintains last-known `priceBase` and `priceUnichain` in its own storage. The comparison happens *inside* `react()`.

**Reframe decision (locked):** we frame the **price gap as the risk**, not "arbitrage profit." This preserves Usefulness (retail problem) while keeping the latency story (the ~1s catch prevents gap widening + MEV/sandwich leakage).

---

## 5. Architecture

```
Base Sepolia (origin)           Reactive Lasna               Unichain Sepolia (origin+dest)
┌─────────────────┐  Sync       ┌──────────────────────┐  cb  ┌──────────────────────┐
│ MockPool A      │ ──────────▶ │ ReactiveGuard        │ ───▶ │ CallbackRebalance    │
│ ETH/USDC        │             │  priceA = f(reserves)│      │  swap() → safe asset │
│ swap() → Sync   │             │  priceB = f(reserves)│      │  emit Rebalanced     │
└─────────────────┘             │  gap = |A−B|/A       │      └──────────────────────┘
                                │  if gap > threshold  │
┌─────────────────┐  Sync       │   → requestCallback  │
│ MockPool B      │ ──────────▶ │                      │
│ ETH/USDC        │             └──────────────────────┘
└─────────────────┘
```

**Contracts:**
1. **`MockPool`** (×2: Base Sepolia A + Unichain Sepolia B) — minimal constant-product AMM (Uniswap V2-style), emits `Sync(uint112 r0, uint112 r1)`. We control reserves → deterministic demo trigger.
2. **`ReactiveGuard`** (Lasna) — inherits `AbstractReactive`; subscribes to `Sync` on **both** pools; on `react()`: identify chain via `log.chainId`, derive price, store `priceA`/`priceB`, compute gap, fire `requestCallbackV_1_0` → Unichain if gap > threshold.
3. **`CallbackRebalance`** (Unichain Sepolia) — inherits `AbstractCallback`; guarded by `onlyServiceProvider` **and** `onlyCallbackSender(reactive_)`; executes protected swap on Pool B + emits `Rebalanced`.

**Deployment order (fixed):** reactive → callback (needs reactive addr) → set recipient on reactive → fund both.

---

## 6. Latency measurement (the differentiator — non-negotiable)

- **t0** = origin swap block timestamp (Base Sepolia) ← from trigger tx hash
- **t1** = reactive `react()` block timestamp (Lasna) ← via Reactscan / Reactive MCP `trace_origin_event`
- **t2** = callback confirmation block timestamp (Unichain Sepolia) ← from `Rebalanced` event tx hash

Report **full-loop `t2 − t0`** (~1.2–2.5s expected) + breakdown `t1−t0` (detection) and `t2−t1` (delivery).

**Bot-vs-Reactive head-to-head (HIGH leverage):** run a naive polling bot and/or websocket bot against the same trigger, measure its latency in the same dashboard. This converts our weakest claim ("beats a bot") into a *measured artifact* — which is exactly what the track asked for.

---

## 7. Stack

- **Contracts:** Foundry, Solidity `^0.8.29`, dependency `reactive-lib-omni` (remap `@reactive`). Model on official `uniswap-v2-stop-order` demo.
- **Accelerator:** Reactive MCP (`https://mcp.rnk.dev/mcp`) — `plan_rc` / `get_rc_template` / `check_rc_source` to generate correct code; `get_rc_health` / `trace_reactive_tx` / `decode_callback` to debug on-chain fast.
- **Frontend:** Vite + React + viem (single-page dashboard: two live prices, threshold slider, gap meter, event timeline, latency readout + bot comparison). No backend.

---

## 8. The Reactive Omni API (verified technical facts)

- **System contract:** `0x8888888888888888888888888888888888888888` (same on mainnet + Lasna).
- Reactive contract inherits `AbstractReactive`; subscribe via `SYSTEM.subscribe(chainId, contract, topic0..3)`; logic in `react(LogRecord) external onlySystem`; callbacks via `SYSTEM.requestCallbackV_1_0(CallbackConfiguration_V_1_0)`.
- Callback contract inherits `AbstractCallback`; MUST guard with `onlyServiceProvider` + `onlyCallbackSender(reactive_)`.
- **Gotcha #1 (kills most builds):** callback payload's first argument MUST be an `address` placeholder (`address(0)`) — Reactive overwrites it with the reactive contract's address.
- **Gotcha #2:** deployment order is fixed (reactive → callback → set recipient → fund both).
- **Gotcha #3:** reactive contract pays in **lREACT**; callback contract pays in **destination native token** (ETH on testnets). Debt = silence.
- **Gotcha #4:** gas caps — reactive tx ≤ **900k**, callback ≥ **100k**. A reverting `react()` is still billed.
- **Gotcha #5 (cross-chain staleness):** the reactive contract only knows priceB from the last `Sync`. Acknowledge this in the README (correct for high-frequency pools; add `CRON` re-check as production hardening). Owning this limitation = craft signal.

**Testnet coordinates:**
- Lasna: chain ID `5318007`, RPC `https://lasna-rpc.rnk.dev/`, currency **lREACT**.
- Base Sepolia `84532`, callback proxy `0x476F44b11F5C942c58f4c8E3d0300E5710743585`.
- Unichain Sepolia `1301`, callback proxy `0x775c9B990ADe401060B78D0e98684eEf8d2466C1`.
- Ethereum Sepolia `11155111`, proxy `0xAa14d9Cd0f788Ca23d11805986C1d8bd035D23b4`.
- **Faucet:** send Sepolia ETH to `0x2afaFD298b23b62760711756088F75B7409f5967` (Base Sepolia) or `0x9b9BB25f1A81078C544C829c5EB7822d747Cf434` (Eth Sepolia) → **1 ETH = 100 lREACT**, max 5 ETH per tx.

---

## 9. Stress-test results (red team — read before changing direction)

**Verdict: the idea survives, but only with three changes. The differentiator is NOT the smart contracts — it's the instrumentation + the cross-chain story + the thesis fit.**

1. **"A bot would be simpler" (HIGH)** — true for a controlled demo. Fix: don't *assert* we beat a bot, *measure* it (head-to-head).
2. **"`react()` is trivial" (MED)** — pass but at bottom of ladder. Fix: make cross-chain state visible in dashboard (priceBase vs priceUnichain + threshold crossing).
3. **"You remixed our stop-loss demo" (HIGH)** — their repo has it. Fix: novelty lives in cross-chain reconciliation + latency + guards-as-a-product, NOT the Sync pattern.
4. **"Arbitrage isn't a real user's problem" (MED-HIGH)** — Fix: frame as risk/loss protection, gap *is* the risk.
5. **"Does rebalancing even need 1s?" (MED)** — Fix: it's a false choice; the gap is the risk, the rebalance is the response, latency is the proof.
6. **"Your cross-chain price is stale" (MED)** — the judges know this. Fix: own it in the README.
7. **"You won't finish; nothing fires" (CRITICAL)** — Fix (non-negotiable): minimal loop fires on-chain in first 36–48h. Measurement/dashboard/head-to-head are layers, never gates.

---

## 10. 3-day build plan

| Day | Goal | Ship |
|---|---|---|
| **1** | Contracts + tests | MockPool, ReactiveGuard, CallbackRebalance; Foundry unit tests (threshold logic + callback encoding); `check_rc_source` clean |
| **2** | Live loop on-chain | Faucet lREACT → deploy in correct order → fund both → trigger swap → capture full-loop tx hashes; fix debt/gas issues |
| **3** | Dashboard + submit | Latency dashboard + bot head-to-head, README/docs, <3min video, submit before Dec 5 20:00 UTC |

**Top risks & mitigations:**
1. Faucet/deposit friction → do it Day 2 morning; stay under 5 ETH per faucet tx.
2. Callback debt/gas gotchas → Reactive MCP `get_rc_health` + `decode_callback`; callback `gasLimit` ≥ 100k.
3. Demo trigger not deterministic → own mock pools = we set reserves and trigger the gap on command.
4. Base Sepolia 200ms blocks → timestamps everywhere (no block-count timers).

---

## 11. Key links

- Event: https://dorahacks.io/hackathon/reactive-omni-buildathon/detail
- Tracks: https://dorahacks.io/hackathon/reactive-omni-buildathon/tracks
- Docs: https://dev.reactive.network
- Origins & destinations: https://dev.reactive.network/origins-and-destinations
- Reactive contracts: https://dev.reactive.network/reactive-contracts
- Callback contracts: https://dev.reactive.network/callback-contracts
- Economy/funding: https://dev.reactive.network/economy
- Mainnet/Lasna + faucet: https://dev.reactive.network/reactive-mainnet
- Reactive MCP: https://dev.reactive.network/reactive-mcp (endpoint `https://mcp.rnk.dev/mcp`)
- Official demos repo: https://github.com/Reactive-Network/reactive-smart-contract-demos
- Judging philosophy: https://blog.reactive.network/reactive-circuit-incentive-program-for-working-integrations/
- Buildathon framing: https://blog.reactive.network/reactive-omni-buildathon-thirty-days-to-find-out-what-one-second-buys/
- "Borrowed Certainty" (our thesis anchor): https://blog.reactive.network/intents-solvers-and-borrowed-certainty/
- Market vision: https://blog.reactive.network/solving-coordination-crisis-reactive-roadmap-market-vision/
