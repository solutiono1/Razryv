# Razryv — Decision Log (ADR-style)

> Every meaningful decision gets a dated entry + one-line "why". New decisions go on top.

## 2026-12-02 - "Less is better" applies to wording only, not section count
- Owner clarified `design.md` §7: the directive is about text density per section (no paragraph walls), not a ban on having Features/UseCases/FAQ sections. Landing keeps its full section list; copy stays terse.

## 2026-12-02 - Frontend gets routing: Landing -> Onboarding -> Dashboard
- Added `react-router-dom`. Three routes (`/`, `/onboarding`, `/dashboard`) replace the single-page app. Footer only renders on `/`; Nav (with the new mega-menu) is global.

## 2026-12-02 - Nav rebuilt as a centered "Menu" trigger + overlay, structurally mirroring spacefs.com
- Logo stays top-left, primary CTA top-right, but the middle nav item is now a centered "Menu" pill that opens a glass overlay (Product / Use cases columns + social row), matching the reference's mega-menu pattern observed in the owner's screen recording. Copy and icon marks are original, not copied assets.

## 2026-12-02 - New dithered two-tone canvas background replaces the old SVG wave paths
- Reference (spacefs.com, via screen recording) uses a diagonal dithered dot-field sweeping blue-to-warm. Built our own canvas implementation (`WaveBackground.tsx`) with Razryv's accent blue -> ember warm gradient and per-dot phase shimmer, not a port of their shader/assets.

## 2026-12-02 - Hero CTA row simplified to one primary button; meta row replaced with a "Built on" logo row
- Matches the reference's single-CTA balance. The old "Base Sepolia / Unichain Sepolia / Reactive Omni" text row became a `BuiltOn` component with original monoline marks for Base/Unichain/Reactive (not pulled brand assets, to avoid using real trademarked logos without a source).

## 2026-12-02 - Onboarding wallet = local AES-GCM vault (Web Crypto, no new deps) or injected-wallet connect
- "Create wallet" generates a viem keypair client-side and seals the private key with a passphrase via PBKDF2 + AES-GCM, stored only in `localStorage`. "Connect wallet" uses `window.ethereum`. No server, no custody. This is demo-grade (testnet only, scope says no production security), not an audited key-management scheme.

## 2026-12-02 - Dashboard reads real chain state when addresses are configured, else runs a labeled demo simulation
- `src/lib/config.ts` gates on all four contract addresses (env-driven). Deploy is currently blocked (see status-and-handoff.md), so the dashboard ships in demo mode today with an explicit "Demo mode - awaiting deploy" badge rather than fabricating tx hashes. Full t0/t1/t2 latency stays the separate harness's job (architecture.md); the dashboard only shows current on-chain state once live.

## 2026-12-02 — Name = **Razryv**
- Chosen over `GapGuard`, `Celah`, `Pengo`. `Razryv` (Russian "разрыв") = "gap/rupture", literally "price gap" in trading contexts. Strongest DeFi/startup energy + thesis signal.
- Tagline: *"the gap, closed in ~1 second."*

## 2026-12-02 — Track = **Every Second Counts**
- Biggest prize ($2,000+$250), clearest judging hook (latency), and the cross-chain gap angle is the track's headline example.

## 2026-12-02 — Reframe: **risk protection, not arbitrage**
- Arbitrage reads as "whales/HFT, not real users" (Usefulness risk). We frame the price gap as the *risk* (position decay + MEV/sandwich), rebalance as the *response*. The gap is the risk; latency is the proof.

## 2026-12-02 — Differentiator = **instrumentation, not the contracts**
- The contracts are table-stakes (their demos have stop-loss already). The win = measured full-loop latency + bot-vs-Reactive head-to-head. Answering "beats the alternative" with evidence, not rhetoric.

## 2026-12-02 — Own mock pools (not real testnet pools)
- Deterministic demo trigger; we control reserves. No dependence on external testnet liquidity.

## 2026-12-02 — DB = optional/minimal
- Chain is the source of truth. A database is only for dashboard niceties (guard metadata, latency history). Never gates the loop.

## 2026-12-02 — UI = spacefs.com reference, adapted
- Borrow Space's Apple-native dark + glass + electric-blue + SF Pro + calm motion. Swap the "filesystem window" metaphor for a "guard console window." Signature: the gap-split animation.

## 2026-12-02 — Second design reference = designs.here
- Added https://designs.here (components/blocks/backgrounds) alongside spacefs.com. spacefs = structure/metaphor (glass, blue, SF Pro); designs.here = texture/components (grain/dither, animated backgrounds, minimal blocks).

## 2026-12-02 — Landing page = "less is better"
- Owner directive: less text is better, avoid clutter. One headline + one subline + one CTA. Hero visual (gap-split animation) does the talking. No feature walls / testimonial spam.
