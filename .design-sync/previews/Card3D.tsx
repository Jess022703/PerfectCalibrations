import { Card3D } from 'perfect-calibrations';

// Real composition pattern from app/page.tsx — wraps a card-depth panel.
// The cursor-tracking tilt + glare are hover-driven and won't show in a
// static capture; the wrapped content and layout are what's verified here.
export function Default() {
  return (
    <Card3D intensity={8} className="w-64">
      <div className="rounded-2xl bg-white p-6 card-depth border border-gray-100">
        <h3 className="font-bold text-navy mb-2">Tilt on hover</h3>
        <p className="text-sm text-gray-500">Cursor-tracking 3D tilt with a glare sweep.</p>
      </div>
    </Card3D>
  );
}
