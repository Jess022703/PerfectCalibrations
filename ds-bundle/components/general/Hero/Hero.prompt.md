Hero from perfect-calibrations. Use via `window.PerfectCalibrations.Hero` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  /** @default "dark" */
  variant?: "dark" | "light";
  /** Optional MP4 shown behind the dark-variant hero, right-aligned with a navy gradient scrim. */
  presentationVideoSrc?: string;
}
```
