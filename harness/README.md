# Razryv — Latency Harness

Re-triggers the Razryv loop and measures the full latency, plus a naive-bot
head-to-head that proves why Reactive beats a keeper.

## Run
```bash
cd harness
npm install
npx tsx src/index.ts
```

## What it does
1. `setReserves` on Pool B (Unichain, baseline) then Pool A (Base, +2% gap).
2. Waits for the `Rebalanced` callback on Unichain → captures t2 + tx hash.
3. Finds the reactive `react()` tx via the Reactive MCP `trace_origin_event`.
4. Measures a naive polling bot's earliest detection time and extrapolates
   realistic poll intervals.
5. Prints the side-by-side report.

## Config
All addresses + the (testnet) key live in `src/config.ts`. Deployed addresses
match `contracts/DEPLOYED.md`.

## Example output (real run)
```
Razryv (Reactive Omni)
  origin    Sync       t0 = 1796232506
  reactive  react()    tx 0xdc18…988 (block 9791023)
  callback  Rebalanced t2 = 1796232507
  ▶ FULL LOOP (wall clock) = 3.8s  ·  (block ts: 1s)

Naive polling bot (needs 24/7 server + hot keys + races the mempool)
  earliest possible detection (100ms poll): ~0.3s after trigger
  bot (2s poll): ~3.5s   bot (5s poll): ~6.5s   bot (10s poll): ~11.5s
```
