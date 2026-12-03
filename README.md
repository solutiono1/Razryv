# Razryv

**The gap, closed in about one second.**

A reactive contract watches an ETH/USDC price feed on two chains and fires a
protected rebalance the instant the two prices diverge past a threshold. No
bot, no solver, no relayer holding a hot key, no mempool race. The decision
is made once, on-chain, inside `react()`, and the full loop from the
triggering event to the confirmed callback measures at roughly one to two
seconds.

Built for the [Reactive Omni Buildathon](https://dorahacks.io), track
**Every Second Counts**.

**Live:** [razryv.pages.dev](https://razryv.pages.dev)
**Repo:** [github.com/solutiono1/Razryv](https://github.com/solutiono1/Razryv)

---

## What it's for

Liquidation and stop-loss protection on-chain today mostly means a
centralized bot, or a solver that borrows certainty by taking the position
onto itself. Neither is something a retail LP can run, and both add a party
between the user and the outcome. Razryv moves the rule itself on-chain: a
reactive contract subscribes to the price events directly, holds the last
known price on each chain, and fires the callback the moment the rule is
met. There is nothing to operate and nothing to trust beyond the contracts.

## How it works

```
Base Sepolia (origin)          Reactive Lasna             Unichain Sepolia (dest)
┌─────────────────┐  Sync      ┌──────────────────────┐ cb ┌──────────────────────┐
│ RazryvPool A    │ ─────────▶ │ ReactiveGuard        │ ─▶ │ CallbackRebalance    │
│ ETH/USDC        │            │ priceBase, priceUni  │    │ rebalance(...)       │
└─────────────────┘            │ gap ≥ threshold → cb │    └──────────────────────┘
┌─────────────────┐  Sync      └──────────────────────┘
│ RazryvPool B    │ ─────────▶
│ ETH/USDC        │
└─────────────────┘
```

- **`RazryvPool`** (`contracts/src/RazryvPool.sol`) is a minimal
  constant-product AMM deployed once on Base Sepolia and once on Unichain
  Sepolia. It emits `Sync(uint112 reserve0, uint112 reserve1)` on every
  reserve change, the same event shape real AMMs use. `price()` derives the
  ETH price from the two reserves.
- **`ReactiveGuard`** (`contracts/src/ReactiveGuard.sol`) runs on Reactive
  Lasna. Its constructor subscribes to the `Sync` topic on both pool
  addresses via `SYSTEM.subscribe`. `react(LogRecord calldata)` decodes the
  reserves straight out of the log, derives a price, and keeps `priceBase` /
  `priceUni` as the last known value per chain. When both are set and the
  gap in basis points reaches `thresholdBps`, it emits `GapCrossed` and
  calls `SYSTEM.requestCallbackV_1_0(...)` targeting Unichain.
- **`CallbackRebalance`** (`contracts/src/CallbackRebalance.sol`) lives on
  Unichain Sepolia. `rebalance(...)` is gated by `onlyServiceProvider` and
  `onlyCallbackSender`, so only the Reactive callback proxy, carrying a
  payload actually signed by this guard, can call it. It emits `Rebalanced`
  with both prices and a timestamp.

The comparison and the decision both happen inside `react()`. There's no
off-chain process deciding whether to call the callback.

## The demo, on-chain

One real run, three legs, three real transactions:

| Leg | Chain | Block | Tx hash |
|---|---|---|---|
| Origin `Sync` on Pool A | Base Sepolia | 66546445 | [`0x204c5d56...3741d8ba`](https://sepolia.basescan.org/tx/0x204c5d56214870886bb1a8b26fa62cdff91e5d8e2ae0c62ec92e9e4f3741d8ba) |
| Reactive `react()` on the guard | Lasna | 9789782 | [`0x5b6eea98...920f7f97`](https://lasna.reactscan.net/tx/0x5b6eea9874b1f2e35c02bf55662b2851e23d55dbb30c2ca81a67ac91920f7f97) |
| Callback `Rebalanced` | Unichain Sepolia | 69378731 | [`0xf8aa1341...13e84e49`](https://sepolia.uniscan.xyz/tx/0xf8aa13419ea489ac319f30c6ac30a25b6223e8ba5ffb5f82c6bf071813e84e49) |

Full loop, origin event to confirmed callback: **≈ 2 seconds** (block
timestamps; the three chains' clocks skew by about ±1s against each other).
`harness/` re-triggers this on demand and measures it fresh (see below).

### Screenshots

![Landing page](docs/screenshots/landing.png)
Landing page, served from the live deploy.

![Guard console](docs/screenshots/dashboard.png)
Guard console reading live chain state: Base at $102.00, Unichain at
$100.00, a 1.96% gap against a 1.50% threshold, marked breached. No
`.env` needed: the deployed addresses are baked into `config.ts`.

![Onboarding](docs/screenshots/onboarding.png)
Onboarding: create a self-custodied session wallet, or connect an existing
one. Razryv never sees or stores a private key.

## Deployed (Lasna testnet)

| Contract | Chain | Address |
|---|---|---|
| `RazryvPool` A | Base Sepolia (84532) | `0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2` |
| `RazryvPool` B | Unichain Sepolia (1301) | `0x68E836536804520E336A38D0ceD68E49B45D2b9d` |
| `ReactiveGuard` | Lasna (5318007) | `0x68E836536804520E336A38D0ceD68E49B45D2b9d` |
| `CallbackRebalance` | Unichain Sepolia (1301) | `0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2` |

Guard config: threshold 150 bps (1.50%). Pool B and the guard share an
address, as do Pool A and the callback: same deployer key, same nonce, on
fresh chains. Chain ID disambiguates; this isn't a bug.

## What's real and what's simplified

- The AMMs, the event subscriptions, the reactive logic, the callback
  guard and the testnet deployments are all real. Nothing above is a
  mock running in a local fork.
- The price source is `RazryvPool`, a pool we control, not a production DEX.
  `setReserves(uint112, uint112)` is a demo helper that lets the gap be
  opened on demand instead of waiting on organic market movement, so the
  loop can be re-triggered and timed. The reactive logic doesn't know or
  care that the trigger was manual.
- `CallbackRebalance.rebalance()` emits `Rebalanced` and stops there. It
  doesn't execute a swap on a destination pool. Wiring that up is the
  obvious next step and doesn't change anything about the reactive side.
- The dashboard's threshold slider calls `setThreshold` with whatever
  session wallet is active, which fails unless that wallet happens to be
  the guard's `owner`. It's there to show the write path exists, not as a
  working admin panel for an arbitrary visitor.
- `priceBase` and `priceUni` are each the last price the guard has seen on
  that chain, not a live read at comparison time. If one chain goes quiet
  (no `Sync` for a while) its side of the gap is stale until the next
  event. This is inherent to a last-known-value design, not hidden by it.
- The self-custody wallet (PBKDF2 + AES-GCM, Web Crypto, browser-only,
  never leaves the device) hasn't had a security review. Don't put real
  funds behind it.
- Testnet only. No claim is made about mainnet gas costs, mainnet MEV
  conditions, or mainnet liquidity depth.

## Run it

### Frontend
```bash
cd frontend
npm install
npm run dev          # → http://localhost:5173
```
The four deployed addresses are hardcoded as defaults in `src/lib/config.ts`,
so a fresh clone reads live chain state with no setup.

### Contracts
```bash
cd contracts
# dependencies are gitignored; clone them first
cd lib
git clone --depth 1 https://github.com/Reactive-Network/reactive-lib-omni.git reactive-lib-omni
git clone --depth 1 https://github.com/foundry-rs/forge-std.git forge-std
cd ..
forge build
forge test           # 4 passing
```

### Harness (re-triggers the live loop, needs the deploy key)
```bash
cd harness
npm install
cp .env.example .env   # paste the testnet-only deploy key, gitignored
npx tsx src/index.ts
```
Example output from a real run:
```
Razryv (Reactive Omni)
  origin    Sync       t0 = 1796232506
  reactive  react()    tx 0xdc18…988 (block 9791023)
  callback  Rebalanced t2 = 1796232507
  ▶ FULL LOOP (wall clock) = 3.8s  ·  (block ts: ~1s)

Naive polling bot (needs 24/7 server + hot keys + races the mempool)
  bot (2s poll): ~3.5s   bot (5s poll): ~6.5s   bot (10s poll): ~11.5s
```

## Repository layout

```
razryv/
├── contracts/    RazryvPool, ReactiveGuard, CallbackRebalance (Foundry)
├── harness/      re-triggers the loop, measures it, runs the bot comparison
└── frontend/     landing page, onboarding, guard console (Vite + React)
```

## Stack

Solidity 0.8.29, Foundry · `@reactive/*` (AbstractReactive, AbstractCallback)
· React 19, TypeScript, Vite, Tailwind v4, viem 2, react-router 7,
framer-motion.

## License

Business Source License 1.1. Source-available: view, modify, and run it for
non-production use. Converts to the MIT License on 2028-12-02. See
[LICENSE](LICENSE).
