# Razryv — Design Language

> Reference: **spacefs.com ("Space")**. We borrow its *feel* and adapt its *metaphor* to Razryv. This doc is the visual contract; the frontend must match it.

## 1. What Space is (the reference)
An AI-native cloud filesystem, presented as a **native macOS Finder window**. The product IS the OS — a drive with folders, files, traffic-light window chrome, "Get Info" panels.

### Space's design tokens
- **Aesthetic:** Apple-native, premium, minimal, **dark**.
- **Backgrounds:** near-black `#08080a`, `#0a0a0a`, `#0b0b0c`, `#111114`, `#161619`.
- **Accent:** electric blue `#3478F6` (primary), `#5aadff` (highlight).
- **Chrome:** macOS traffic lights `#ff5f57` (red), `#febc2e` (yellow), `#28c840` (green).
- **Type:** SF Pro Display / SF Pro Text (`-apple-system, BlinkMacSystemFont, "SF Pro Display", ...`). Huge hero `font-size: clamp(2.2rem, 5.2vw, 4.6rem)`. `text-balance`, `text-pretty`.
- **Surface:** translucent glass, `backdrop-blur`, `rounded-glass` = 24px.
- **Motion:** subtle Apple easing — `pulse`, `translate`, `scale`, `rotate`, fades. Calm, not bouncy.

## 2. The Razryv adaptation (swap the metaphor)
**Space shows a filesystem window. Razryv shows a "guard console" window** — a live cross-chain price-gap terminal.

| Space element | Razryv equivalent |
|---|---|
| Finder window | **Guard console window** (trading-terminal chrome) |
| Folders / files | **Guards** (each guard = a row/card: chains, threshold, status) |
| Drive "Space" | **Razryv** drive/brand mark |
| Search "ask anything" | **Live gap monitor** (priceBase vs priceUnichain) |
| "Get Info" panel | **Guard detail panel** (threshold, tx hashes, latency) |
| File sync / version | **Event timeline** (origin → reactive → callback) |

## 3. Razryv design system (locked)
- **Palette:** keep the dark near-black + electric blue `#3478F6`. Add a **semantic gap state**: amber `#f2a541` (approaching threshold), red `#ff5f57` (gap breached), green `#28c840` (protected/rebalanced).
- **Type:** SF Pro stack, same huge hero, same `text-balance`.
- **Surface:** glass panels, `backdrop-blur`, 24px `rounded-glass`. Dark first; light mode optional later.
- **Brand mark:** "Razryv" wordmark with a **gap/rupture glyph** (a line that splits, then closes).

## 4. Signature motion (the "razryv" moment)
The single most important animation — it *is* the name:
- **Idle:** two price lines (Base / Unichain) tracking close together, a thin blue thread.
- **Divergence:** the thread **splits** (razryv = the gap) as the two prices drift apart; amber as it nears threshold.
- **Breach:** the gap **snaps open** with a sharp red flash (the rupture).
- **Callback:** the gap **slams shut** in ~1s — green pulse — "gap closed: 1.4s" stamped in the timeline.

Everything else stays calm (Apple easing). Only the *gap* is allowed to be dramatic.

## 5. Screens (motion-first)
1. **Landing** — dark hero, big type, the gap-split animation as the hero visual, "Launch app" CTA.
2. **Onboarding** — one glass card, two buttons: **Create wallet** / **Connect wallet** (same step).
3. **Dashboard** — guard console: live gap gauge, threshold slider, guards list, event timeline, latency readout + bot head-to-head.

## 6. Non-negotiables
- Dark + glass + electric blue + SF Pro. No other primary palette.
- The gap-split animation is mandatory on breach/close.
- Motion is calm except the gap. No bouncy/playful easing.
- The console window chrome (traffic lights) is the recurring motif — keep it.

---

## 7. Landing page — "LESS IS BETTER" (hard rule)

> Owner directive: **less text is better.** Most landing pages are cluttered. We will not be.

### The rule
- **One headline, one subline, one CTA.** That's it. No paragraph walls, no feature grids, no testimonial spam.
- The **hero visual does the talking** — the gap-split animation + an animated background. Let the motion sell it.
- **Nav = logo + (optional) "Docs" + one CTA button.** Nothing else.
- **No scrolling essays.** If a section doesn't answer "what is it" or "do the thing", cut it.

### The landing page, concretely
1. Nav: `Razryv` wordmark · [Docs] · [Launch app] (rim button).
2. Hero: one headline — *"The gap, closed in ~1 second."* — over the **gap-split animation** on a **dithered field / grain-glow** background.
3. One subline (max ~12 words): *"Cross-chain price-divergence protection. No bot, no solver."*
4. One CTA: [Launch app] (primary) — maybe a ghost [See the loop →] secondary.
5. Footer: 3 links max. Done.

## 8. designs.here reference (second design source)

Source: https://designs.here — free/Pro React + HTML + Figma components, blocks, animated backgrounds.

### What we adopt (mapped to Razryv screens)

| designs.here piece | Razryv use |
|---|---|
| **Dither hero / Hero with nav / Hero with grid and glow** | Landing hero structure (minimal) |
| **Dither field / Grain glow / Aurora / Night sky / Eclipse / Silk** | Hero + dashboard animated backgrounds |
| **Rim button / Dither button** | CTA buttons |
| **Sign-in page** | Onboarding (create wallet ⟷ connect wallet) |
| **Dashboard / Dashboard sidebar / Finance dashboard** | Guard console layout |
| **Status dot / Notice / Progress bar / Slider / Segmented control** | Guard state + threshold control |
| **Bento grid / Card ring** | Guard overview + live stats |
| **AI orb / Boat loader / Spinner / Dot matrix** | Loading + processing states |
| **Review wall / Feature grid** | (only if needed — landing stays minimal) |

### Design principles from designs.here
- **Grain / dither texture everywhere** — dithered gradients, film grain. Kills the "same AI prompt" flat look.
- **Clean blocks, generous whitespace** — each section does one thing.
- **Calm, premium motion** — matches spacefs's Apple easing.

## 9. Razryv texture token (NEW)
- **Grain:** a subtle film-grain / dithered noise overlay on backgrounds and the console chrome (from designs.here's "dither" aesthetic).
- **Use it to unify spacefs (glass + blue) with designs.here (grain + dithered backgrounds).**
- The **gap-split animation remains the single dramatic moment** — everything else is calm grain + glass + blue.

## 10. Final design stack (locked)
spacefs.com = **structure & metaphor** (native console window, glass, electric blue, SF Pro, calm).
designs.here = **texture & components** (grain/dither, animated backgrounds, minimal blocks, "less is better").
Razryv = the gap-split motion on top of both.
