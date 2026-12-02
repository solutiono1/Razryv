# Razryv — Internal Docs Index

> ⚠️ **Every agent MUST read `PROJECT_BRIEF.md` (repo root) and this README before doing anything.** Then read the doc relevant to your task. **Always update `status-and-handoff.md` when you start, make progress, or stop.**

## Read order (for a fresh agent)
1. `../PROJECT_BRIEF.md` — the canon. Deadline, judges, thesis, architecture, gotchas, stress-test. **Non-negotiable first read.**
2. `internal/README.md` — you are here (how the docs work).
3. `internal/status-and-handoff.md` — where we are RIGHT NOW, what's done, what's next, open questions.
4. `internal/agent/claude.md` — rules for how to work on this repo.
5. Task-specific: `architecture.md` (system design) · `prd.md` (scope/features) · `design.md` (UI/motion) · `decisions.md` (why we chose X).

## The docs
| File | Purpose | Update when |
|---|---|---|
| `../PROJECT_BRIEF.md` | Single source of truth (hackathon + thesis + gotchas) | Facts change |
| `plan.md` | Build plan + milestones | Milestone done/changed |
| `prd.md` | Product requirements, scope in/out | Scope changes |
| `architecture.md` | System diagram, components, data flow, DB | Design changes |
| `design.md` | UI/UX/motion language (spacefs → Razryv) | Visual direction changes |
| `decisions.md` | Decision log (ADR-style) | Any new decision |
| `status-and-handoff.md` | Live status + handoff notes | **Every session, always** |
| `agent/claude.md` | Agent operating rules | Rules change |

## Golden rules
- **Chain is the source of truth.** No DB unless justified.
- **The loop fires first.** A running on-chain loop beats a fancy dashboard every time.
- **No slop.** Read the judges' 3 questions in the brief before proposing anything.
