# Razryv — Status & Handoff

> ⚠️ **Every agent updates this file at START, on every milestone, and at STOP.** Never leave stale. Dump context here before hitting limits.

## Current status (last updated: 2026-12-03 — build mode)
**Phase:** 4 ✅ **harness built + running** · frontend rebuilt to confirmed design · submission prep left.
**Mode:** BUILD.

### Done ✅
- Research + docs. Frontend handed to Claude (do NOT touch).
- **Frontend rebuilt (Claude, 2026-12-03):** Landing, Onboarding, Dashboard rewritten end to end to match the owner-confirmed "Tension and Rupture" design system (see `internal/design/razryv-DESIGN.md` and the Artifact mockup linked there). `npx tsc --noEmit` clean, `npm run build` clean. Dev server running at `http://localhost:5173`.
- **Dashboard wired to the real Lasna deploy:** `frontend/.env` (gitignored) now has all four addresses from `contracts/DEPLOYED.md`, so the guard console reads live chain state instead of demo mode.
- Contracts (RazryvPool / ReactiveGuard / CallbackRebalance) — `forge test` 4/4.
- **Deployed (real, Lasna testnet)** + live loop verified. See `contracts/DEPLOYED.md`.
- **Harness (`harness/`)** — re-triggers loop, measures t0/t1/t2, runs naive-bot head-to-head. Run: `cd harness && npx tsx src/index.ts`.
- Measured latency: **full loop ≈ 1–2s** (block ts), ~3.8s wall clock (incl. client overhead). Bot: 3.5s (2s poll), 6.5s (5s), 11.5s (10s).

### Doing / next ▶️
- [ ] Root `README.md` (submission "Craft" — judges read it).
- [ ] `git init` + push to public GitHub (name: `razryv`).
- [ ] Demo video <3min (Claude/user).
- [ ] Submit on DoraHacks before **Dec 5 20:00 UTC**.

### Blockers / open questions
- Confirm GitHub repo name + push.
- Video (not my task).

### Handoff notes
- Foundry: `export PATH="$HOME/.foundry/bin:$PATH"`.
- Deploy: `contracts/DEPLOYED.md` has all addresses + tx hashes.
- Harness: `cd harness && npx tsx src/index.ts` (needs `npm install` first).
- Key addresses: Pool A `0x45b2…CfC2` (Base), Pool B/Guard `0x68E8…2b9d` (Unichain/Lasna), CB `0x45b2…CfC2` (Unichain).
- `forge create` needs `--broadcast`; keep `--constructor-args` LAST (greedy).
