import { ServiceCard } from 'perfect-calibrations';

// Same gauge icon used for "Instrument Calibration" on the homepage/services page.
const IconGauge = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
    <circle cx="12" cy="12" r="1.5" strokeWidth={1.5} />
    <line x1="12" y1="3" x2="12" y2="5.5" strokeWidth={2} strokeLinecap="round" />
    <line x1="3" y1="12" x2="5.5" y2="12" strokeWidth={2} strokeLinecap="round" />
    <line x1="21" y1="12" x2="18.5" y2="12" strokeWidth={2} strokeLinecap="round" />
    <line x1="5.6" y1="5.6" x2="7.4" y2="7.4" strokeWidth={2} strokeLinecap="round" />
    <line x1="12" y1="12" x2="16" y2="8" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);

// Real composition from app/page.tsx — compact variant, used in the 4-up
// homepage services grid.
export function Compact() {
  return (
    <ServiceCard
      variant="compact"
      icon={<IconGauge />}
      title="Instrument Calibration"
      description="NIST-traceable calibration of pressure gauges, transmitters, RTDs, thermocouples, mA/Vdc/Vac/Hz, humidity, RPM, weight, and gas instruments — with full certification."
    />
  );
}

// Real composition from app/services/page.tsx — detailed variant, used in the
// full 2-up services list.
export function Detailed() {
  return (
    <ServiceCard
      variant="detailed"
      icon={<IconGauge />}
      title="Instrument Calibration (NIST Traceable)"
      description="We operate our own calibration equipment with traceability certification to NIST — the National Institute of Standards and Technology. We test, adjust, and certify pressure gauges, pressure transmitters, pressure switches, differential pressure transmitters, temperature instruments, RTDs, thermocouples, frequency, mA, Vdc, Vac, Hz, humidity, RPM, weight, and gas instruments."
    />
  );
}
