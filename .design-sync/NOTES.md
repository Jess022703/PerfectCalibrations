# design-sync notes — Perfect Calibrations

## Repo shape

This is **not** a published component library — it's the Next.js app itself
(`PerfectCalibrations/`, private, no `main`/`module`/`exports` in
`package.json`, no `dist/`). The design system is 8 app-internal components
in `components/`. Synced in **package shape, synth-entry mode** (no
Storybook, no dist — confirmed with the user).

## Config decisions

- `srcDir: "components"` — **required override**. The default probe order
  (`src` → `lib` → `components`) would otherwise land on `lib/` first (it
  exists and contains `lib/site.ts`), producing zero components. Don't
  remove this override even if `lib/` gains more files later.
- `entry: "./dist/index.js"` — doesn't need to exist. It only anchors
  `PKG_DIR` resolution (walks up from its dirname to find the nearest
  `package.json`, which is the repo root). This is the documented pattern
  for a DS's own source repo with no built dist.
- `componentSrcMap` pins all 8 components explicitly by path rather than
  relying on fuzzy-find — cheap insurance since the repo has no `dist`/`.d.ts`
  to cross-check against.
- `dtsPropsFor` is set for all 8 — auto-extraction produces `[key: string]:
  unknown` in synth-entry mode (no real `.d.ts` tree), which would badly
  undersell components that already have hand-written prop interfaces in
  source. The bodies were hand-copied from each component's real
  `interface <Name>Props` — **if a component's props change, update the
  matching `dtsPropsFor` entry too, or the shipped contract goes stale.**

## CSS / fonts — the big gotcha

This site has **no static stylesheet** — Tailwind v4 is JIT (`@import
"tailwindcss"` in `app/globals.css`), and the brand font (Inter) loads via
`next/font/google`, which self-hosts at build time under an **obfuscated
class name** (`__className_<hash>` applied to `<html>`), not a discoverable
static `@font-face` + selector.

Fix: `.design-sync/build-css.mjs` (the `buildCmd`) does two things:
1. Runs `npx @tailwindcss/cli -i ./app/globals.css -o
   ./.design-sync/.cache/tailwind-compiled.css` — this scans the **whole
   repo** for classes in use (content-based JIT), so it's only as complete
   as what's actually referenced somewhere in the repo at build time. If a
   new component uses a Tailwind utility no existing page/component uses
   yet, rebuild picks it up automatically (that's the whole point of
   JIT-scanning the repo instead of hand-copying a stylesheet) — nothing to
   do here on a normal re-sync.
2. Appends `.design-sync/fonts/inter.css` (real `@font-face` rules for
   Inter 400/500/600/700, fetched once from Google Fonts' CSS2 API,
   `https://fonts.gstatic.com/...truetype`) plus a plain `body {
   font-family: 'Inter', ... }` rule, so previews render in the real
   typeface without needing next/font's runtime class.

**This is a deliberate, user-visible substitution** — production still
self-hosts Inter via next/font; only the design-sync bundle/previews load it
from Google's CDN. If Inter's hosted files ever 404, previews silently fall
back to the system sans stack. Re-fetch `.design-sync/fonts/inter.css` if
that ever needs a refresh (weights are 400/500/600/700 — matches
`font-medium`/`font-semibold`/`font-bold` usage across the site).

## Re-sync

Re-run `node .design-sync/build-css.mjs` (the recorded `buildCmd`) before
the converter — it's idempotent and picks up any new Tailwind classes used
anywhere in the repo since the last sync.

## Re-sync risks

- **`cssEntry` completeness depends on what's actually referenced in the
  repo at build time.** If a future component/page is added and this sync
  isn't re-run afterward, its classes won't be in the compiled CSS yet —
  not a bug, just means "rebuild after adding UI that uses new utilities."
- **Font substitution (Inter via CDN, see above)** is the one piece of this
  bundle that doesn't come from the repo's own build output — it's an
  external fetch, done once and committed. If Inter's licensing/hosting
  ever changes, or the brand font itself changes, `.design-sync/fonts/*.css`
  needs manual updating.
- **`dtsPropsFor` is hand-maintained**, not derived. A prop added to a
  component's real interface won't automatically appear in the shipped
  `.d.ts` — update the matching `dtsPropsFor` entry in
  `.design-sync/config.json` when a component's props change.
- **`next/link` / `next/image` / `usePathnamе()` in Navbar, Footer, Hero**:
  these read Next.js App Router context at runtime. Outside a real Next
  app (i.e. in these standalone previews) they may behave differently than
  in production — see the render-check results for how this was actually
  handled (fixed or accepted; check this file's history / the last sync's
  output for specifics if it recurs).
