# Design System Inspired by Razryv (Tension & Rupture)

Source images: `HYhZKQ0aYAAvBZC.jpg` (Bemark — dithered navy/cream threshold-breach bar chart) and `HYYafyiaYAAK6Qo.jpg` (Venturia — monochrome blue suspension bridge over water). Synthesized for Razryv, a cross-chain price-gap guard whose tagline is "the gap, closed in ~1 second."

## 1. Visual Theme & Atmosphere

Serious, editorial, and instrument-grade — the feeling of reading a well-made financial terminal crossed with an engineering diagram, not a crypto casino. Warm cream and deep indigo-navy do the structural work (the "calm, under control" state); a single hot ember accent is reserved for the moment a value crosses its threshold (the "rupture" state). A fine halftone/dither texture sits under everything like aged paper or a screen-printed poster, giving flat digital color a tactile, slightly analog weight. Numbers and thresholds are always set in monospace, like a reading off an instrument, while brand statements are set in a high-contrast editorial serif — the two voices (instrument vs. manifesto) never blend into one typeface.

**Key Characteristics:**
- Cream/navy duotone base with exactly one warm "alert" color, never more — color signals meaning, not decoration.
- Halftone dot-dither texture layered at low opacity over flat fills and photography, never full-strength noise.
- Threshold markers (a value against a range, with a tick and a delta label) are a first-class visual motif, not an afterthought.
- Editorial serif for declarative statements; monospace for anything measured (prices, percentages, addresses, timers).
- Duotone photographic/illustrative elements (bridges, skylines, structures under load) rendered in a single hue ramp, never full color.
- Generous negative space around a single confident headline; data density lives inside bordered panels, not loose on the page.
- Corners are softly rounded, never sharp and never pill-round — a "machined," not "bubbly," rounding.
- Dark mode inverts the duotone (navy becomes the base, cream becomes the ink) rather than introducing new hues.

## 2. Color Palette & Roles

### Primary
| Name | Hex | Usage |
|---|---|---|
| Ink Navy | `#1B1854` | Primary brand color; dark-mode base background; light-mode headline text. |
| Parchment Cream | `#F3EEDD` | Ink/text color on dark bands; the warm note against the blue scale. |

### Brand Blue Scale (owner-specified, 2026-12-02)
The brand surface color is a smooth blend of blue 50/100/200. Light sections are built from this ramp, not from cream.

| Name | Hex | Usage |
|---|---|---|
| Brand 50 | `#F4F7FF` | Default light page background. |
| Brand 100 | `#E4EBFE` | Alternating section band; icon chip fill on white cards. |
| Brand 200 | `#C9D6FE` | Card borders, dividers, FAQ hairlines. |
| Brand 300 | `#A5BBFF` | Hover borders, data accents on dark, icon chip fill on hover. One step past the owner's three, used only for state changes so hover reads clearly. |
| Cool Slate | `#5B628C` | Muted body text on blue surfaces (replaces the warm-leaning muted tone). |

### Accent Colors
| Name | Hex | Usage |
|---|---|---|
| Ember Breach | `#FF7A33` | The single alert color — threshold-breached state, "rupture" moments, primary CTA hover pulse. Used sparingly and always meaningfully. |
| Chain Blue | `#2B4C8C` | Mid-tone structural blue from the bridge image; secondary data series, "Base" chain identity color. |
| Sky Thread | `#6FA8DC` | Lightest blue from the bridge reflections; tertiary data series, "Unichain" chain identity color, subtle hover glows. |

### Interactive
| Name | Hex | Usage |
|---|---|---|
| Action Navy | `#211C6E` | Primary button fill (light mode), link color. |
| Action Cream | `#F3EEDD` | Primary button fill (dark mode), inverted text on navy. |
| Focus Ember | `#FF7A33` | Focus rings, active slider thumb, breached-state borders. |
| Hover Lift | `rgba(255,255,255,0.06)` on dark / `rgba(27,24,84,0.06)` on light | Hover wash on cards and list rows. |

### Neutral Scale
| Name | Hex | Usage |
|---|---|---|
| Ink 100 | `#0E0C2E` | Darkest — dark-mode page background base, under panels. |
| Ink 80 | `#1B1854` | Dark-mode panel/surface. |
| Ink 50 | `#4A4678` | Muted labels, disabled states, dark-mode secondary text. |
| Ink 20 | `#A8A5C4` | Placeholder text, faint captions. |
| Cream 100 | `#F3EEDD` | Light-mode page background. |
| Cream 80 | `#E9E2C9` | Light-mode panel/surface, card fill. |

### Surface & Borders
| Name | Hex | Usage |
|---|---|---|
| Hairline Dark | `rgba(243,238,221,0.10)` | Panel borders on dark surfaces. |
| Hairline Light | `rgba(27,24,84,0.08)` | Panel borders on light surfaces. |
| Dither Overlay | `#F3EEDD` at 4% over navy / `#1B1854` at 4% over cream | The halftone dot texture layer — always a low-opacity dot pattern of the *opposite* base tone, never a third color. |

## 3. Typography Rules

### Font Family
- **Primary (display):** `Instrument Serif`, fallback `"GT Sectra", "Canela", Georgia, serif` — a high-contrast editorial serif for headlines and declarative statements only.
- **Secondary (UI/body):** `Inter`, fallback `"Switzer", -apple-system, "Segoe UI", sans-serif` — clean geometric grotesk for nav, body copy, buttons, and labels.
- **Data/Mono:** `"JetBrains Mono"`, fallback `"IBM Plex Mono", ui-monospace, monospace` — reserved exclusively for numbers, thresholds, addresses, timers, and status badges.

### Hierarchy
| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Display 1 | Instrument Serif | 64px / 40px mobile | 400 | 1.05 | -0.01em | Hero statement only, one per page. |
| Display 2 | Instrument Serif | 40px / 28px mobile | 400 | 1.1 | -0.005em | Section headers ("The gap, measured."). |
| Heading 3 | Inter | 22px | 600 | 1.3 | 0 | Card titles, panel headers. |
| Body Large | Inter | 17px | 400 | 1.55 | 0 | Subheads under Display type. |
| Body Regular | Inter | 15px | 400 | 1.6 | 0 | Default UI copy. |
| Link | Inter | 15px | 500 | 1.6 | 0 | Underline on hover only, never static. |
| Input | Inter | 15px | 400 | 1.4 | 0 | Form fields. |
| Caption | JetBrains Mono | 11px | 500 | 1.4 | 0.04em uppercase | Micro-labels, chain names, timestamps. |
| Data Readout | JetBrains Mono | 14-28px (contextual) | 500-600 | 1.2 | 0 | Prices, gap %, thresholds — the "instrument" voice. |

### Principles
- Never set a headline in anything but the serif; never set a number in anything but the mono.
- The serif only ever appears in 1-2 sentence bursts — it is for statements, not paragraphs.
- Mono labels are always uppercase with slight tracking when they're a *tag* ("DEMO MODE", "14% ABOVE") but normal case when they're a *value* ("$42.18", "0x8f3...").
- Body copy stays terse; this system has no tolerance for paragraph walls.
- Weight does the emphasis work, not size jumps — prefer 600 over +4px when something needs to stand out in UI copy.
- Letter-spacing tightens as size increases (headlines get slightly negative tracking) and loosens for all-caps mono tags.

## 4. Component Stylings

### Buttons
**Primary Button**
- Background: `#211C6E` (light mode) / `#F3EEDD` (dark mode)
- Text Color: `#F3EEDD` (light) / `#1B1854` (dark)
- Padding: `14px 24px`
- Border Radius: `10px`
- Border: none
- Font: Inter, 15px, 600
- Height: `48px`
- Line Height: 1
- Hover: background shifts 6% lighter, small `#FF7A33` glow ring at 15% opacity
- Active: scale `0.98`, glow ring at 25% opacity

**Secondary/Ghost Button**
- Background: transparent
- Text Color: inherits ink color
- Padding: `14px 24px`
- Border Radius: `10px`
- Border: `1px solid` Hairline token
- Font: Inter, 15px, 500
- Height: `48px`
- Hover: border opacity doubles, background `Hover Lift` token
- Active: background slightly deeper

**Tertiary Button**
- Background: none
- Text Color: `#2B4C8C` (link-like)
- Padding: `8px 4px`
- Border Radius: `6px`
- Font: Inter, 14px, 500
- Height: `32px`
- Hover: underline fades in
- Active: text color shifts to `#FF7A33`

### Cards & Containers
**Standard Card**
- Background: Cream 80 (light) / Ink 80 (dark)
- Border: `1px solid` Hairline token
- Border Radius: `16px`
- Padding: `20px`
- Box Shadow: none at rest
- Width: fluid within grid column

**Feature Card (Wide)**
- Background: Ink Navy with 4%-opacity dither overlay
- Border Radius: `20px`
- Padding: `32px`
- Box Shadow: `0 20px 40px rgba(14,12,46,0.25)`
- Width: full-bleed within max-width container

**Highlighted Container (threshold/breach panel)**
- Background: Cream 100 / Ink 100
- Border: `1px solid #FF7A33` at 40% opacity when breached, Hairline token otherwise
- Border Radius: `14px`
- Padding: `16px 20px`
- Box Shadow: `0 0 0 3px rgba(255,122,51,0.08)` when breached
- Width: fluid

### Inputs & Forms
**Text Input**
- Background: Cream 80 / `rgba(243,238,221,0.05)` dark
- Text Color: Ink Navy / Cream 100
- Padding: `12px 16px`
- Border Radius: `10px`
- Border: `1px solid` Hairline token
- Font: Inter, 15px
- Height: `44px`
- Placeholder Color: Ink 20
- Focus: border becomes `#2B4C8C`, 2px ring at 20% opacity
- Disabled: 50% opacity, no border change

**Input Label**
- Font: JetBrains Mono, 11px, 500, uppercase, 0.04em tracking
- Color: Ink 50

**Input Helper Text**
- Font: Inter, 13px, 400
- Color: Ink 50 (default), `#FF7A33` (error/breach)

### Navigation
**Primary Navigation**
- Background: transparent over hero, Cream 100/Ink 100 at 80% + blur once scrolled
- Text Color: inherits ink
- Padding: `20px 32px`
- Active/Hover Link: 2px underline in Chain Blue, offset 6px

**Navigation Link**
- Font: Inter, 14px, 500
- Padding: `8px 14px`
- Hover: color shifts to full Ink Navy/Cream 100 from a 70%-opacity resting state

## 5. Layout Principles

### Spacing System
Base unit: `4px`. Scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.
- `4-8px`: icon-to-label gaps, mono tag internal padding.
- `12-16px`: form field padding, tight card internals.
- `24-32px`: card padding, gaps between stacked panels.
- `48-64px`: section-internal rhythm (header to content).
- `96-128px`: section-to-section breathing room on landing pages.

### Grid & Container
- Max width: `1200px` for content, `1440px` for full-bleed hero backgrounds.
- 12-column grid, `24px` gutters on desktop, 4-column/`16px` gutters on mobile.
- Section pattern: hero (centered statement, 80% viewport height) → data/dashboard embed (full real UI, not abstracted) → paired feature cards (2-up) → footer with oversized wordmark.

### Whitespace Philosophy
Space is used the way a well-set instrument panel uses it: generous around the single declarative statement so it reads as confident and unhurried, but tight and dense inside data panels so numbers feel measured and exact. The contrast between airy headline sections and dense console sections is the whole point — it mirrors the brand's own idea of "calm until it isn't."

### Border Radius Scale
| Step | Value | Use |
|---|---|---|
| None | `0px` | Full-bleed photography/texture edges only |
| XS | `6px` | Tertiary buttons, small tags |
| S | `10px` | Buttons, inputs |
| M | `14px` | Highlighted/breach panels |
| L | `16-20px` | Cards, feature containers |
| XL | `28px` | Large hero media frames |

## 6. Depth & Elevation
| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, hairline border only | Standard cards, nav bar |
| Subtle | `0 4px 12px rgba(14,12,46,0.12)` | Hover state on cards |
| Base | `0 12px 24px rgba(14,12,46,0.18)` | Dropdowns, popovers |
| Medium | `0 20px 40px rgba(14,12,46,0.25)` | Feature cards, modals |
| High | `0 0 0 3px rgba(255,122,51,0.08)` + `0 20px 40px rgba(14,12,46,0.3)` | Breached/alert panels — the one place elevation and color combine |

## 7. Do's and Don'ts

### Do
- Keep exactly one warm accent (`#FF7A33`) reserved for breach/alert states — its rarity is what gives it meaning.
- Set every measured value (price, %, address, timer) in the mono family, no exceptions.
- Let the halftone dither texture sit under flat color at low opacity — it should feel like paper grain, not static.
- Use the serif only for short, declarative brand statements — one per screen, maximum two sentences.
- Show real dashboard UI directly in the hero/landing context rather than abstracting it into an illustration.
- Round corners softly (`10-20px`) — never sharp rectangles, never full pill shapes on anything larger than a tag.
- Keep sections airy around statements, dense inside data panels — contrast is the design, not an accident.

### Don't
- Don't introduce a second "alert" color (no red *and* amber) — ember alone carries that meaning.
- Don't set prices or percentages in the serif or in a proportional sans — it breaks the "instrument" read instantly.
- Don't let the dither texture run at full opacity or in a third hue — it must always read as a tint of the existing duotone.
- Don't write paragraph-length hero copy — one headline, one subline, done.
- Don't use bright saturated colors outside the Chain Blue/Sky Thread/Ember trio — the palette stays duotone-plus-one.
- Don't make buttons fully pill-rounded — that reads as "consumer app," not "instrument."
- Don't mix the serif and mono in the same text element — each has exactly one job.

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Mobile | `<640px` | Single column, Display 1 drops to 40px, nav collapses to logo + menu icon, dashboard panels stack vertically |
| Tablet | `640-1024px` | 2-column card grids, nav links reappear, hero media scales down 20% |
| Desktop | `1024-1440px` | Full 12-column grid, side-by-side dashboard panels | 
| Wide | `>1440px` | Max-width container centers, background texture extends full-bleed |

### Touch Targets
Minimum `40px`, recommended `48px` for primary actions, minimum `8px` spacing between adjacent interactive elements.

### Collapsing Strategy
Hero statement scales down in font-size before it wraps to a third line. Dashboard panels go from side-by-side (sidebar + main) to a single stacked column, sidebar content becoming a horizontal scroll chip row. Nav collapses its text links into a single "Menu" trigger under 1024px, keeping logo and primary CTA visible at all times. Buttons keep their height constant across breakpoints; only horizontal padding and label length adjust.

## 9. Agent Prompt Guide

### Quick Color Reference
- Base light: `#F3EEDD` / Base dark: `#0E0C2E`
- Panel light: `#E9E2C9` / Panel dark: `#1B1854`
- Primary brand: `#1B1854` (Ink Navy)
- Alert/breach accent: `#FF7A33` (Ember) — use sparingly
- Chain identity colors: `#2B4C8C` (Chain Blue), `#6FA8DC` (Sky Thread)
- Borders: `rgba(243,238,221,0.10)` dark / `rgba(27,24,84,0.08)` light

### Iteration Guide
1. Always render numeric values (prices, %, addresses, timers) in JetBrains Mono, never in Inter or the serif.
2. Reserve `#FF7A33` exclusively for threshold-breached or alert states — if nothing is breached, it should not appear on screen.
3. Set exactly one serif headline per view, 64px desktop / 40px mobile, never more than two lines.
4. Apply the dither/halftone texture as a 4%-opacity dot pattern of the opposite base tone, layered under content, never as a standalone decorative element.
5. Build buttons at `10px` border radius, `48px` height, `14px 24px` padding — never fully rounded, never sharp.
6. Keep card/panel border radius between `14-20px`; use `6-10px` only for small tags and tertiary buttons.
7. In dark mode, invert the duotone (Ink Navy becomes background, Cream becomes ink) rather than introducing a new dark palette.
8. Show the actual dashboard/console UI inside hero sections rather than illustrating a mockup of it.
9. Keep hero/section copy to one headline + one subline + one primary action; move any additional detail into a data panel below.
10. Use Chain Blue and Sky Thread only for chain-identity or secondary data-series color-coding, never as a general UI accent.
11. Give breached/alert panels the "High" elevation treatment (glow ring + lifted shadow) so the rupture moment is felt, not just labeled.
12. Keep spacing airy (64-128px) between page sections and tight (12-24px) inside data panels — never flatten that contrast to a single uniform rhythm.
