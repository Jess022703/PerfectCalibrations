# Perfect Calibrations — Design System

This document is the single source of truth for the visual language of the
Perfect Calibrations Inc. website. It captures the design tokens, components,
and usage rules already established across the site so new pages and
components stay consistent.

A live, visual reference of everything below renders at **`/style-guide`**
(not linked in navigation — internal use only).

Tokens are registered as CSS custom properties in
[`app/globals.css`](../app/globals.css) via Tailwind v4's `@theme` block,
which generates matching utilities automatically (e.g. `--color-gold` →
`bg-gold`, `text-gold`, `border-gold`).

---

## 1. Brand identity

Perfect Calibrations Inc. is a NIST-traceable instrument calibration and
equipment qualification company serving pharmaceutical manufacturing,
founded 2008, based in Vega Alta, Puerto Rico. The visual language should
read as **precise, technical, and trustworthy** — closer to an aerospace or
metrology instrument panel than a generic corporate site.

Recurring motifs:

- **Instrument iconography** — calipers, pressure gauges, multimeters,
  crosshairs, tick marks — rendered as line-art SVGs.
- **Monospace numerals** — technical readouts (stats, gauge values, tags)
  use `font-mono` to evoke digital instrument displays.
- **Gold accent as "calibrated/certified" signal** — the gold color marks
  active states, certifications, and primary calls to action, echoing a
  calibration seal.
- **Depth on dark** — glassmorphism panels, soft glows, and subtle 3D tilt
  (`Card3D`) on the navy hero sections evoke precision hardware under
  studio lighting.

---

## 2. Color

### Brand palette

| Token | Hex | Tailwind utility | Usage |
|---|---|---|---|
| `--color-navy` | `#0F2340` | `bg-navy` / `text-navy` | Primary dark surface — hero background, section headers, icon tile gradients |
| `--color-navy-mid` | `#1E3A5F` | `bg-navy-mid` | Secondary dark surface — footer, gradient partners, dark card backgrounds |
| `--color-navy-deep` | `#071526` | `bg-navy-deep` | Near-black instrument-panel background (gauge/multimeter SVG bezels, video frames) |
| `--color-steel-blue` | `#2D7DD2` | `bg-steel-blue` / `text-steel-blue` | Secondary accent — links/icons on dark, borders, CTA gradient start |
| `--color-steel-blue-dark` | `#1A5FA8` | `bg-steel-blue-dark` | Gradient endpoint paired with steel blue (e.g. primary blue CTA) |
| `--color-gold` | `#D4A843` | `bg-gold` / `text-gold` | **Primary accent** — CTAs, active nav state, badges, "calibrated" signal. Never used for large fills, only accents/text/borders/icons |
| `--color-gold-light` | `#F0C866` | `bg-gold-light` | Gradient highlight paired with gold (e.g. gold CTA gradient end) |
| `--color-light-gray` | `#F0F4F8` | `bg-light-gray` | Light section background (alternates with white to separate sections) |
| `--color-text-dark` | `#1A1A2E` | `text-text-dark` | Body copy on light backgrounds |

### Neutrals & semantic colors

Use Tailwind's default gray/red/green scales for anything not covered by
the brand palette — these are used consistently already:

- **Body/muted text on light:** `text-gray-500` / `text-gray-600`
- **Borders on light cards:** `border-gray-100` / `border-gray-200`
- **Muted text on dark navy:** `text-blue-200` / `text-blue-300` (headline
  secondary line, footer copy, subheadlines)
- **Error state:** `text-red-500`, `border-red-400`, `bg-red-50`
- **Success state:** `bg-green-100`, `text-green-600`

### Rules

- Every section alternates background between `white`, `light-gray`, and
  `navy` to create visual rhythm down the page — never stack two
  same-background sections back to back.
- Gold is a **spot color**. It marks the single most important action or
  status on screen (primary CTA, active nav link, "calibrated" badge,
  certification tag). If everything is gold, nothing is.
- On dark (`navy`) backgrounds, body copy is `blue-200`/`blue-300`, never
  plain gray — grays read muddy against navy.

---

## 3. Typography

**Font:** [Inter](https://fonts.google.com/specimen/Inter) (via
`next/font/google`), applied globally in `app/layout.tsx`. Weights in use:
`font-medium` (500), `font-semibold` (600), `font-bold` (700).

**Monospace:** Tailwind's default `font-mono` stack, reserved for
technical/numeric content — stat counters, gauge readouts, compliance tags,
instrument parameter chips. Regular UI copy is never monospace.

### Scale

| Role | Classes | Used for |
|---|---|---|
| Display | `text-4xl sm:text-5xl lg:text-[3.4rem] font-bold` | Hero headline (dark variant) |
| H1 (page) | `text-4xl sm:text-5xl font-bold` | Light hero headline |
| H2 (section) | `text-3xl sm:text-4xl font-bold` | Section headings |
| H3 (card) | `text-xl font-bold` | Card/pillar titles (detailed) |
| H4 (small card) | `text-base font-bold` | Compact service card titles |
| Eyebrow | `text-sm font-semibold uppercase tracking-widest` | Section kicker, colored `text-gold` |
| Body large | `text-lg leading-relaxed` | Hero subheadline |
| Body | `text-base leading-relaxed` | Section copy |
| Body small | `text-sm leading-relaxed` | Card descriptions, footer copy |
| Caption | `text-xs uppercase tracking-widest font-mono` | Stat labels, technical tags |

**Line height:** `leading-relaxed` for paragraphs, `leading-tight` for
large display headlines.

---

## 4. Spacing & layout

- **Container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` on every section
  — never a different max-width without a specific reason.
- **Section vertical rhythm:** `py-20 lg:py-28` for standard content
  sections, `py-14` for the footer, tighter `py-8` for the stats bar.
- **Card/grid gaps:** `gap-6` for 4-up card grids, `gap-8`–`gap-10` for
  3-up feature grids, `gap-12`–`gap-16` for 2-up hero/split layouts.
- **Grid breakpoints:** mobile 1-col → `sm:` 2-col → `lg:` 3-or-4-col.
  Follow existing patterns (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
  for service cards).

Spacing otherwise uses Tailwind's default scale directly — no custom
spacing tokens are defined; don't invent one-off pixel values.

---

## 5. Radius & elevation

| Token/class | Value | Usage |
|---|---|---|
| `rounded-lg` | 0.5rem | Buttons, inputs, icon tiles |
| `rounded-xl` | 0.75rem | Instrument tag chips |
| `rounded-2xl` | 1rem | Cards (`ServiceCard`), icon tiles (pillars) |
| `rounded-3xl` | 1.5rem | Hero glass panel |
| `rounded-full` | 9999px | Pills/badges, avatars, nav underline dot |

| Class | Definition | Usage |
|---|---|---|
| `.card-depth` | Layered navy-tinted shadow (`app/globals.css`) | Default elevation for white/light cards |
| `.glass-panel` | Frosted glass: soft gradient fill, 1px light border, `blur(14px)` backdrop, deep shadow | Content panels floating on dark navy sections |
| `.glow-gold` | `box-shadow: 0 0 40px rgba(212,168,67,0.3)` | Primary gold CTA glow |
| `.glow-blue` | `box-shadow: 0 0 30px rgba(45,125,210,0.35)` | Primary blue CTA glow |

Use `.glow-gold` / `.glow-blue` (added alongside `.card-depth` /
`.glass-panel`) instead of re-typing the inline `boxShadow` strings that
appear in `Hero.tsx` and `page.tsx` — new CTAs should reach for the class.

---

## 6. Motion

Built with [Framer Motion](https://www.framer.com/motion/). Two reusable
primitives cover almost every animation on the site:

- **`AnimateOnScroll`** (`components/AnimateOnScroll.tsx`) — reveals
  children on scroll-into-view. Variants: `bottom` (default), `left`,
  `right`, `scale`, `fade`. Always `viewport={{ once: true, margin: "-60px" }}`
  so animations don't replay on re-scroll.
- **`Card3D`** (`components/Card3D.tsx`) — cursor-tracking 3D tilt +
  glare sweep for cards and panels on hover. `intensity` prop (degrees of
  tilt) ranges 5–9 across the site depending on element size.

### Tokens

| Token | Value | Notes |
|---|---|---|
| Standard duration | `0.6`–`0.7s` | Content reveals |
| Fast duration | `0.2`–`0.3s` | Hover/color transitions, nav underline |
| Custom ease | `[0.22, 1, 0.36, 1]` | "Expo-out" — used on nearly every entrance animation |
| Hover scale (buttons) | `1.03`–`1.05` | `whileHover={{ scale }}` |
| Tap scale (buttons) | `0.97` | `whileTap={{ scale }}` |
| Hover lift (cards) | `y: -8`, spring `stiffness: 300, damping: 20` | Instrument showcase cards |
| Stagger delay | `i * 0.05`–`0.14` per item | Sequential reveal of lists/grids |
| Ambient loops | `duration: 2–12s`, `repeat: Infinity`, `ease: "easeInOut"` or `"linear"` | Background particles, gauge needle, shimmer, pulse dot |

Rule of thumb: **entrances use the expo-out ease and run once**;
**ambient/idle animation loops infinitely and stays subtle** (low
amplitude, low opacity delta) so it never competes with content.

---

## 7. Components

### Buttons

Four variants, all `rounded-lg font-semibold`, sized `px-8 py-4 text-base`
(large/hero) or `px-4 py-2 text-sm` (nav):

| Variant | Style | Usage |
|---|---|---|
| Primary (blue) | `bg-gradient-to-br from-steel-blue to-steel-blue-dark`, white text, `.glow-blue` | Main hero CTA on dark |
| Primary (gold) | `bg-gradient-to-br from-gold to-gold-light`, navy text, `.glow-gold` | Highest-priority CTA (banner sections) |
| Secondary (outline gold) | `border-2 border-gold/50`, gold text, transparent | Secondary action on dark |
| Secondary (outline white) | `border-2 border-white/25`, white text | Tertiary action on dark |
| Solid navy | `bg-navy-mid`, white text, hover → `bg-steel-blue` | Form submit on light backgrounds |

All buttons: `whileHover={{ scale: 1.03–1.05 }}` `whileTap={{ scale: 0.97 }}`.

### Cards

- **`ServiceCard`** — white card, `rounded-2xl`, `.card-depth`, 1px gold→blue
  gradient top accent bar, navy gradient icon tile (gold icon), bold navy
  title, gray-500 description. `variant="compact"` (grid of many) vs.
  `"detailed"` (larger padding, bigger title, used on `/services`).
- **Pillar card** — light gradient background (`white` → `light-gray`),
  centered content, navy gradient icon tile, used for "Why Choose Us".
- Wrap feature/service cards in `Card3D` for the tilt/glare effect;
  skip it for dense grids (client logo pills, instrument tags) where the
  effect would be distracting at that scale.

### Badges / tags

- **Compliance badge** (`cGMP`, `FDA Ready`, etc.): `font-mono text-xs`,
  gold border/text, `rounded-full`, translucent gold background.
- **Eyebrow badge** (hero "cGMP Certified Services"): `rounded-full`,
  gold border, includes a pulsing dot (`animate scale/opacity loop`).
- **Instrument parameter tag**: `font-mono text-xs`, steel-blue border,
  `blue-300` text, hover → gold border/text + slight scale.

### Forms

`ContactForm` establishes the pattern for all future forms:

- `Field` wrapper: `text-sm font-medium` label, red asterisk for required,
  `text-red-500 text-xs` error message below the input.
- Inputs: `rounded-lg border px-4 py-3 text-sm`, `focus:ring-2
  focus:ring-steel-blue`, error state swaps border to `red-400` +
  `bg-red-50`.
- Submit button: full-width solid navy-mid, hover → steel-blue.
- Success state replaces the form with a centered green check icon +
  confirmation copy — don't use a toast/alert for form success.

### Navigation

- Sticky header, transparent/white at top, transitions to a translucent
  blurred navy bar (`backdrop-filter: blur(16px)`) past 20px scroll.
- Active link: gold (on dark) or steel-blue (on light). Inactive: white/75%
  (dark) or `text-dark` (light).
- Animated underline on hover/active, not a background pill.

### Stats / counters

`CountUp` animates numeric stats from 0 on scroll-into-view (once), eased
with cubic-out. Always paired with `font-mono` + gold color + uppercase
`blue-300` label underneath.

---

## 8. Iconography

- Line-art only, `stroke="currentColor"` `fill="none"`, `strokeWidth` 1.5–2,
  24×24 viewBox for UI icons (nav, contact, service tiles).
- Larger illustrative SVGs (gauge, caliper, micrometer, balance,
  multimeter) are custom-built per-instrument, always using the brand
  palette (`gold` for readouts/ticks, `steel-blue` for structure,
  `navy-deep` for panel bezels), with `font-mono` for any embedded text.
- Icons on dark navy tiles are gold; icons inline with body text are
  `currentColor` (inherit) or `steel-blue`.

---

## 9. Accessibility

- All interactive elements keep visible focus via `focus:ring-2
  focus:ring-steel-blue` (forms) or native outline — don't remove focus
  rings without replacing them.
- Decorative SVGs (particles, gauges, background grids) are
  `aria-hidden="true"`.
- Sections carry `aria-labelledby` pointing at their heading `id`.
- Color is never the only signal — form errors pair color with icon/text,
  active nav pairs color with underline.
- Maintain WCAG AA contrast: gold-on-navy and white-on-navy pass; avoid
  gold text on `light-gray`/white backgrounds for body copy (insufficient
  contrast) — gold is for accents/borders on light backgrounds, not text,
  except short bold labels.

---

## 10. Extending the system

When adding a new page or component:

1. Reuse an existing token/class before inventing a new hex value or
   pixel size — check this doc and `/style-guide` first.
2. If a genuinely new token is needed, add it to the `@theme` block in
   `app/globals.css` (not as an inline hex), then document it here.
3. New repeated visual patterns (a new badge style, a new card shape)
   belong in `components/`, not copy-pasted inline styles across pages.
4. Keep the gold accent scarce — one primary gold moment per section.
