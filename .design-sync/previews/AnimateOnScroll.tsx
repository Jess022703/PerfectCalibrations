import { AnimateOnScroll } from 'perfect-calibrations';

// Sweep of the primary variant axis (`from`) — all four directions used
// across the site (bottom is the default and most common; left/right pair
// the About page timeline; scale is used for the stats bar).
function Demo({ label }: { label: string }) {
  return (
    <div className="rounded-xl bg-light-gray border border-gray-200 p-6 text-sm font-mono text-navy-mid">
      {label}
    </div>
  );
}

export function FromBottom() {
  return (
    <AnimateOnScroll from="bottom">
      <Demo label='from="bottom" (default)' />
    </AnimateOnScroll>
  );
}

export function FromLeft() {
  return (
    <AnimateOnScroll from="left">
      <Demo label='from="left"' />
    </AnimateOnScroll>
  );
}

export function FromScale() {
  return (
    <AnimateOnScroll from="scale">
      <Demo label='from="scale"' />
    </AnimateOnScroll>
  );
}

export function FromFade() {
  return (
    <AnimateOnScroll from="fade">
      <Demo label='from="fade"' />
    </AnimateOnScroll>
  );
}
