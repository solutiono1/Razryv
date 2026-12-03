# Razryv — Status & Handoff

> ⚠️ **Every agent updates this file at START, on every milestone, and at STOP.** Never leave stale. Dump context here before hitting limits.

## Current status (last updated: 2026-12-03 — build mode, Claude took over full build after owner exhausted OpenCode weekly limit)
**Phase:** 4 ✅ harness built · frontend rebuilt + live-wired · dashboard RPC bugs fixed · submission prep left.
**Mode:** BUILD.

### Done ✅
- Research + docs. Frontend handed to Claude (do NOT touch without design sign-off).
- **Frontend rebuilt (Claude, 2026-12-03):** Landing, Onboarding, Dashboard rewritten end to end to match the owner-confirmed "Tension and Rupture" design system (see `internal/design/razryv-DESIGN.md` and the Artifact mockup linked there).
- Contracts (RazryvPool / ReactiveGuard / CallbackRebalance) — `forge test` 4/4.
- **Deployed (real, Lasna testnet)** + live loop verified. See `contracts/DEPLOYED.md`.
- **Harness (`harness/`)** — re-triggers loop, measures t0/t1/t2, runs naive-bot head-to-head. Run: `cd harness && npx tsx src/index.ts`.
- Measured latency: **full loop ≈ 1–2s** (block ts), ~3.8s wall clock (incl. client overhead). Bot: 3.5s (2s poll), 6.5s (5s), 11.5s (10s).
- **Addresses baked into `config.ts` as public defaults** (not just gitignored `.env` — a fresh clone runs live with zero setup), README polished with badges/screenshots, BUSL-1.1 LICENSE added, pushed to public GitHub + deployed to Cloudflare Pages (`razryv.pages.dev`) — all done by the other agent ("deepseek"/OpenCode) before it ran out of weekly credits.
- **Claude took over (2026-12-03) and fixed the 3 bugs deepseek found but couldn't finish before running out of credits**, commit `d5fcf46`:
  1. `chains.ts` used `??` so an empty-string env RPC override (blank `VITE_*_RPC=` in `.env`) still won over the fallback URL, handing viem an empty string and crashing the dashboard. Fixed to `||`.
  2. `useGuardData.ts` polled `getContractEvents({ fromBlock: 'earliest' })` every 4s — re-fetching full chain history each time. Public RPCs reject wide ranges (**measured live**: Base Sepolia public RPC caps `eth_getLogs` at 200 blocks, Unichain Sepolia at 1000, Lasna is far more permissive) — this is what threw the 413/400s. Replaced with a bounded 150-block initial window plus a self-advancing per-stream cursor, so every poll after the first only fetches new blocks. Verified against all 3 live RPCs directly (not just typechecked).
  3. `Dashboard.tsx`'s `setThreshold` write call was missing the required `chain`/`account` on `writeContract` — failed `tsc --noEmit`, would've failed the production build. Fixed.
- `npx tsc --noEmit` clean, `npm run build` clean, dev server HMR-confirmed serving the fix.

### Doing / next ▶️
- [ ] **Push commit `d5fcf46` to `origin/main`** — not done yet, holding for owner confirmation since it's a live public repo that Cloudflare Pages auto-deploys from.
- [ ] Demo video <3min (Claude/user).
- [ ] Submit on DoraHacks before **Dec 5 20:00 UTC**.

### Blockers / open questions
- Owner to confirm push to origin/main (triggers a live redeploy of razryv.pages.dev).
- Video (not my task).

### Handoff notes
- Foundry: `export PATH="$HOME/.foundry/bin:$PATH"`.
- Deploy: `contracts/DEPLOYED.md` has all addresses + tx hashes.
- Harness: `cd harness && npx tsx src/index.ts` (needs `npm install` first).
- Key addresses: Pool A `0x45b2…CfC2` (Base), Pool B/Guard `0x68E8…2b9d` (Unichain/Lasna), CB `0x45b2…CfC2` (Unichain).
- `forge create` needs `--broadcast`; keep `--constructor-args` LAST (greedy).
