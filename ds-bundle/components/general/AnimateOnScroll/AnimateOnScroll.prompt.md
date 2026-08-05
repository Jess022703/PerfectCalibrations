AnimateOnScroll from perfect-calibrations. Use via `window.PerfectCalibrations.AnimateOnScroll` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface AnimateOnScrollProps {
  children: React.ReactNode;
  /** Seconds. @default 0 */
  delay?: number;
  className?: string;
  /** @default "bottom" */
  from?: "bottom" | "left" | "right" | "scale" | "fade";
  /** Seconds. @default 0.65 */
  duration?: number;
}
```
