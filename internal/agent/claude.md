# Razryv — Agent Rules (read before touching anything)

## First actions, every session
1. Read `PROJECT_BRIEF.md` (repo root) **in full**. No exceptions.
2. Read this file + `internal/status-and-handoff.md`.
3. Update `status-and-handoff.md` with your intent before building.

## Hard rules
- **Chain is the source of truth.** No database/backend unless justified and approved.
- **The loop fires first.** Phase 2 (on-chain loop) before Phase 3 (dashboard polish). Never invert.
- **No slop.** Before proposing/adding anything, answer the judges' 3 questions (brief §3): real work? beats the alternative? runs?
- **Timestamps, not block counts** on Base Sepolia (200ms blocks).
- **Callback payload first arg must be `address(0)`** (Reactive overwrites it).
- **Deployment order is fixed:** MockPools → ReactiveGuard → CallbackRebalance → set recipient → fund both.
- **Reactive pays lREACT; callback pays destination ETH. Debt = silence.**
- **Frame = risk protection, NOT arbitrage profit.** Never claim profit.

## Conventions
- Foundry + Solidity ^0.8.29, remap `@reactive` → `reactive-lib-omni`.
- Use Reactive MCP (`https://mcp.rnk.dev/mcp`) for `check_rc_source`, `get_rc_health`, `trace_reactive_tx`, `decode_callback`.
- Frontend matches `internal/design.md` (spacefs dark + glass + electric blue + SF Pro + gap-split motion).
- Every new decision → `internal/decisions.md`. Every state change → `status-and-handoff.md`.

## When you're about to hit a limit
Stop, dump your full context into `status-and-handoff.md`, and hand off cleanly. Never leave it stale.
