import { Hero } from 'perfect-calibrations';

// Real composition from app/page.tsx — the dark variant with both CTAs.
export function Dark() {
  return (
    <Hero
      variant="dark"
      headline="Precision You Can Trust. Compliance You Can Count On."
      subheadline="Perfect Calibrations Inc. delivers NIST-traceable instrument calibration, equipment qualification, and process control support to pharmaceutical manufacturers — from our home in Vega Alta, Puerto Rico to facilities in 14 countries."
      ctaText="Explore Our Services"
      ctaHref="/services"
      secondaryCtaText="Contact Us"
      secondaryCtaHref="/contact"
    />
  );
}

// Real composition from app/services/page.tsx — the light variant used on
// every interior page (About, Services, Contact), headline + subheadline only.
export function Light() {
  return (
    <Hero
      variant="light"
      headline="Our Services"
      subheadline="Comprehensive instrument calibration, equipment qualification, and compliance services designed for Puerto Rico's pharmaceutical and industrial manufacturing sectors."
    />
  );
}
