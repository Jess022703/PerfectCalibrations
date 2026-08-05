# PerfectCalibrations (perfect-calibrations@0.1.0)

This design system is the published perfect-calibrations React library, bundled as a single
browser global. All 8 components are the real upstream code.

## Where things are

- `_ds_bundle.js` — the whole-DS bundle at the project root; loads every component to `window.PerfectCalibrations`. First line is a `/* @ds-bundle: … */` metadata header.
- `styles.css` — the single stylesheet entry: it `@import`s the tokens, fonts, and component styles (`_ds_bundle.css`). Link this one file.
- `components/<group>/<Name>/<Name>.prompt.md` (example JSX + variants), `<Name>.d.ts` (types), `<Name>.html` (variant grid).
- `tokens/*.css` — CSS custom properties, names verbatim from upstream.
- `fonts/` — `@font-face` files + `fonts.css` (when the package ships fonts).
- `guidelines/` — the design system's own usage guidance (1 doc(s), see `guidelines/index.md`). Read these before composing larger layouts.

For a specific component, `read_file("components/<group>/<Name>/<Name>.prompt.md")`.

## Loading

Add these two lines to your page once (React must be on the page first):

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

Components are then available at `window.PerfectCalibrations.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { AnimateOnScroll } = window.PerfectCalibrations;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<AnimateOnScroll />);
```

## Tokens

141 CSS custom properties from perfect-calibrations. Names are
preserved verbatim from upstream. They are declared inside `_ds_bundle.css` (this DS ships one compiled stylesheet rather than separate token files).

- **color** (53): `--color-red-50`, `--color-red-400`, `--color-red-500`, …
- **spacing** (5): `--tw-space-y-reverse`, `--tw-inset-shadow`, `--tw-inset-shadow-alpha`, …
- **typography** (11): `--font-sans`, `--font-mono`, `--font-weight-medium`, …
- **radius** (5): `--radius-md`, `--radius-lg`, `--radius-xl`, …
- **shadow** (8): `--drop-shadow-2xl`, `--tw-shadow`, `--tw-ring-shadow`, …
- **other** (59): `--spacing`, `--container-xs`, `--container-sm`, …

## Components

### general
- `AnimateOnScroll`
- `Card3D`
- `ContactForm`
- `CountUp`
- `Footer`
- `Hero`
- `Navbar`
- `ServiceCard`
