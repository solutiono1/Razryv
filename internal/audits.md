# Razryv — Audits

> Run these before calling any phase "done". The **Submission Audit** is mandatory before submitting.

## A. Contract security audit (the 5 gotchas + more)
- [ ] Callback payload first arg is `address(0)` placeholder
- [ ] `react()` has `onlySystem`
- [ ] Callback fn has `onlyServiceProvider` AND `onlyCallbackSender(reactive_)`
- [ ] gasLimit: reactive ≤ 900k, callback ≥ 100k
- [ ] Deployment order: pools → guard → callback → setRecipient → fund both
- [ ] Reactive funded in **lREACT**; callback funded in **destination ETH**
- [ ] No block-count timers (Base = 200ms → use timestamps)
- [ ] Cross-chain staleness (last-known price) documented, not hidden

## B. Judging criteria audit (1–5 each, from brief §1/§3)
- [ ] **Execution** — fired callback on-chain + tx hashes (this is the GATE)
- [ ] **Integration** — gap comparison inside `react()`, not a bolt-on
- [ ] **Usefulness** — framed as risk protection, not arbitrage profit
- [ ] **Craft** — readable code, working demo, followable README

## C. Judge's 3 questions (brief §3)
- [ ] Real work? (subscription does the decision)
- [ ] Beats the alternative? (bot head-to-head MEASURED)
- [ ] Runs? (callback in block explorer)

## D. Design audit (`design.md`)
- [ ] "Less is better" landing — one headline + one subline + one CTA
- [ ] Dark + glass + electric blue `#3478F6` + SF Pro + grain/dither
- [ ] Gap-split animation present on breach/close
- [ ] Console-window chrome (traffic lights) motif
- [ ] Calm motion everywhere EXCEPT the gap

## E. Submission readiness audit
- [ ] Repo public + open-source
- [ ] Deployed contract addresses listed
- [ ] A few tx hashes showing the full loop (origin → reactive → callback)
- [ ] Demo video **< 3 minutes**
- [ ] Built during the event (deps OK, not the submission itself)

## F. Frontend build audit
- [ ] `npm run build` passes
- [ ] No console errors on dev
- [ ] Responsive (mobile + desktop)

## G. Contract build audit
- [ ] `forge build` passes
- [ ] `forge test` green
- [ ] `check_rc_source` clean (Reactive MCP)
