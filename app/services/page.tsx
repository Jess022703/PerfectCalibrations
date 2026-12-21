// Services page — detailed breakdown of all calibration and qualification services
// offered by Perfect Calibrations Inc.
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Card3D from "@/components/Card3D";
import Link from "next/link";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Calibration & Equipment Qualification Services | Perfect Calibrations Inc.",
  description:
    "NIST-traceable instrument calibration, coating machine and tablet press support, and FAT/SAT/IQ/OQ/PQ equipment qualification for pharmaceutical manufacturers.",
};

// ── SVG icons for each service ────────────────────────────────────────────────

const IconCalibration = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" strokeWidth={2} />
    <circle cx="12" cy="12" r="3" strokeWidth={2} />
    <line x1="12" y1="2" x2="12" y2="6" strokeWidth={2} strokeLinecap="round" />
    <line x1="12" y1="18" x2="12" y2="22" strokeWidth={2} strokeLinecap="round" />
    <line x1="2" y1="12" x2="6" y2="12" strokeWidth={2} strokeLinecap="round" />
    <line x1="18" y1="12" x2="22" y2="12" strokeWidth={2} strokeLinecap="round" />
  </svg>
);

const IconQualification = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconMachine = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="7" width="20" height="13" rx="2" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
    <circle cx="12" cy="13.5" r="2.5" strokeWidth={2} />
  </svg>
);

const IconCompliance = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const IconInspection = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="8" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35" />
    <line x1="11" y1="8" x2="11" y2="14" strokeWidth={2} strokeLinecap="round" />
    <line x1="8" y1="11" x2="14" y2="11" strokeWidth={2} strokeLinecap="round" />
  </svg>
);

// ── Service data ──────────────────────────────────────────────────────────────

interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

const SERVICES: Service[] = [
  {
    icon: <IconCalibration />,
    title: "Instrument Calibration (NIST Traceable)",
    description:
      "We operate our own calibration equipment with traceability certification to NIST — the National Institute of Standards and Technology. We test, adjust, and certify pressure gauges, pressure transmitters, pressure switches, differential pressure transmitters, temperature instruments, RTDs, thermocouples, frequency, mA, Vdc, Vac, Hz, humidity, RPM, weight, and gas instruments. Every calibration includes full documentation and Certificates of Calibration that meet FDA and cGMP audit requirements.",
  },
  {
    icon: <IconMachine />,
    title: "Coating Machine Specialty",
    description:
      "Our core specialty since 1998: retrofit, troubleshooting, training, removal, installation, calibration, qualification, drawing evaluation, spare parts support, mechanical work, control systems, and spray control systems for tablet coating machines. We have installed and supported Accela-Cota, Compulab, Continuous Coater, Spectrum, Flex 100, and Manesty coating units at facilities including Pfizer, Merck, Mylan, AstraZeneca, and Patheon — across the Americas, Europe, and Asia.",
  },
  {
    icon: <IconInspection />,
    title: "Tablet Press Support",
    description:
      "Calibration, troubleshooting, and operator training for tablet compression machines including Manesty, Korsch, and GPM presses, plus TTS2 press control systems. Our team trained at the Manesty facility in Liverpool, UK and at Thomas Engineering, and has supported presses at Pfizer Barceloneta and Guayama, Mylan, Blue Caribe, and pharmaceutical plants throughout Puerto Rico and abroad.",
  },
  {
    icon: <IconQualification />,
    title: "Equipment Qualification (FAT/SAT/IQ/OQ/PQ)",
    description:
      "We execute the complete qualification lifecycle for new and existing pharmaceutical equipment: Factory Acceptance Testing (FAT), Site Acceptance Testing (SAT), Commissioning, Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ). During installations we coordinate electrical and mechanical work, cross-wiring connection and verification, start-up, training, and follow-up of every pending item — delivering protocols and summary reports ready for regulatory review.",
  },
  {
    icon: <IconMachine />,
    title: "Process Control & Automation",
    description:
      "Installation, troubleshooting, and repair of electronic, pneumatic, and computerized process control systems. We work with Air Handling Units (AHU), dust collectors, Wash-in-Place (WIP) systems, exhaust blowers, solution preparation tanks, and spray systems — and we have designed custom spray systems, AHU, and dust collector controls for coating machines at our customers' request. Full packaging machine installations, including wiring and new drawings, are also part of our track record.",
  },
  {
    icon: <IconCompliance />,
    title: "cGMP Compliance Support",
    description:
      "We help your facility build and maintain a robust, audit-ready calibration program: calibration procedures for new instruments, calibration schedules, out-of-tolerance procedures, and instrument master lists that satisfy internal quality audits and external regulatory inspections, including FDA 21 CFR Part 211. Support is available on-site or remotely, in English and Spanish, with 24/7 extended-shift availability.",
  },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <Hero
        variant="light"
        headline="Our Services"
        subheadline="Comprehensive instrument calibration, equipment qualification, and compliance services designed for Puerto Rico's pharmaceutical and industrial manufacturing sectors."
      />

      {/* ── Service Cards ── */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="services-detail-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <AnimateOnScroll className="mb-14">
            <h2
              id="services-detail-heading"
              className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-4"
            >
              What We Offer
            </h2>
            <p className="text-gray-600 text-base leading-relaxed max-w-2xl">
              Every service we provide is built on rigorous technical standards and full regulatory
              documentation. Whether you need a single instrument calibrated or a complete
              qualification package, we deliver with precision and compliance.
            </p>
          </AnimateOnScroll>

          {/* Detailed service cards with 3D tilt */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 0.08} className="h-full">
                <Card3D intensity={5} className="h-full">
                  <ServiceCard
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                    variant="detailed"
                  />
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA strip ── */}
      <section className="bg-[#F0F4F8] py-16">
        <AnimateOnScroll className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-4">
            Need a service not listed here?
          </h2>
          <p className="text-gray-600 mb-8">
            Contact us to discuss your specific calibration or qualification requirements.
            We work with clients across the pharmaceutical and industrial manufacturing spectrum.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#1E3A5F] text-white px-10 py-4 rounded-lg font-semibold text-base hover:bg-[#2D7DD2] transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </AnimateOnScroll>
      </section>
    </>
  );
}
