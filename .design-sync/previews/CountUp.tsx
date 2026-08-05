import { CountUp } from 'perfect-calibrations';

// Real values from the homepage stats bar (app/page.tsx STATS).
export function YearsExperience() {
  return <CountUp value="30+" />;
}

export function InstrumentsCalibrated() {
  return <CountUp value="500+" />;
}

export function ExtendedShiftSupport() {
  return <CountUp value="24/7" />;
}
