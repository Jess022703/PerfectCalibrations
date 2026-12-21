// About page — company story, career timeline, mission, founder, and core values
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Card3D from "@/components/Card3D";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | Perfect Calibrations Inc.",
  description:
    "Meet Perfect Calibrations Inc., the Vega Alta, Puerto Rico company founded by Noel Jimenez that calibrates and qualifies equipment for pharmaceutical manufacturers.",
};

// ── Career timeline data (from the founder's professional history) ───────────

const TIMELINE = [
  {
    year: "1992",
    title: "SISCO (now Siemens)",
    role: "Instrumentation Calibration Technician",
    description:
      "Six years installing and calibrating process control instruments, configuring new equipment, and supporting manufacturers across Puerto Rico.",
  },
  {
    year: "1998",
    title: "Thomas Engineering Caribe",
    role: "Technical Service Representative",
    description:
      "Ten years leading coating system projects end to end — installations, start-ups, commissioning, IQ/OQ, and training in the US, UK, Ireland, Indonesia, Singapore, Mexico, and beyond.",
  },
  {
    year: "2008",
    title: "Perfect Calibrations Inc.",
    role: "Founded in Vega Alta, Puerto Rico",
    description:
      "Launched as an independent calibration and process control company with NIST-traceable reference equipment and a specialty in coating machines and tablet presses.",
  },
  {
    year: "Today",
    title: "Serving 14 Countries",
    role: "Calibration · Qualification · Process Control",
    description:
      "Supporting Pfizer, Merck, Mylan, AstraZeneca, Patheon, Genentech, and more — with 24/7 extended-shift availability and worldwide travel.",
  },
];

// ── Core values data ──────────────────────────────────────────────────────────

interface CoreValue {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const CORE_VALUES: CoreValue[] = [
  {
    icon: (
      <svg className="w-7 h-7 text-[#2D7DD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
        <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
        <line x1="12" y1="2" x2="12" y2="6" strokeWidth={1.5} strokeLinecap="round" />
        <line x1="12" y1="18" x2="12" y2="22" strokeWidth={1.5} strokeLinecap="round" />
        <line x1="2" y1="12" x2="6" y2="12" strokeWidth={1.5} strokeLinecap="round" />
        <line x1="18" y1="12" x2="22" y2="12" strokeWidth={1.5} strokeLinecap="round" />
      </svg>
    ),
    title: "Precision",
    description:
      "We hold ourselves to the highest technical standards. Our calibrations are performed with care, competence, and traceability to recognized measurement standards.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#2D7DD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "Integrity",
    description:
      "We are transparent about our methods, results, and limitations. Our clients trust us because our documentation reflects exactly what was done — nothing more, nothing less.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#2D7DD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Compliance",
    description:
      "Every service we deliver is designed with regulatory requirements in mind. We understand cGMP inside and out, and we help our clients build calibration programs that withstand scrutiny.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#2D7DD2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Reliability",
    description:
      "Our clients schedule their production and quality operations around us — and we never let them down. Consistent service, on-time delivery, and dependable results define how we operate.",
  },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <Hero
        variant="light"
        headline="About Perfect Calibrations Inc."
        subheadline="Founded in 2008 in Vega Alta, Puerto Rico — built on three decades of instrumentation, calibration, and process control experience serving the pharmaceutical industry worldwide."
      />

      {/* ── Company Story ── */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Text */}
            <AnimateOnScroll>
              <p className="text-sm font-semibold text-[#2D7DD2] uppercase tracking-widest mb-4">
                Our Story
              </p>
              <h2 id="story-heading" className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-6 leading-tight">
                Built in Puerto Rico. Serving Its Most Demanding Industries.
              </h2>
              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>
                  Perfect Calibrations Inc. was founded in July 2008 in Vega Alta, Puerto Rico, after
                  more than fifteen years of hands-on instrumentation and process control work — first
                  at SISCO (now Siemens) and then a decade at Thomas Engineering, leading coating
                  system installations around the world.
                </p>
                <p>
                  We operate our own calibration equipment with traceability certification to NIST
                  (National Institute of Standards and Technology), covering pressure gauges and
                  transmitters, pressure switches, differential pressure, temperature, RTDs,
                  thermocouples, frequency, mA, Vdc, Vac, Hz, humidity, RPM, weight, and gas.
                </p>
                <p>
                  Our specialty is coating machines and tablet presses: retrofit, troubleshooting,
                  training, removal, installation, calibration, qualification, drawing evaluation,
                  spare parts support, and spray control systems — for Accela-Cota, Compulab,
                  Manesty, Korsch, and more. We have also designed spray systems, AHU, and dust
                  collector controls at our customers&apos; request.
                </p>
              </div>
            </AnimateOnScroll>

            {/* Visual accent block */}
            <AnimateOnScroll delay={0.15}>
              <Card3D intensity={6}>
              <div className="bg-[#F0F4F8] rounded-2xl p-10 flex flex-col gap-8 card-depth">
                {/* Brand mark */}
                <Image
                  src="/logo-optimized.webp"
                  alt="Perfect Calibrations Inc. logo"
                  width={420}
                  height={115}
                  className="w-full max-w-xs mx-auto h-auto"
                />
                {/* Stat: Industry focus */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-lg bg-[#1E3A5F] flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E3A5F] mb-1">Pharmaceutical Focus</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Deep expertise in the requirements of FDA-regulated pharmaceutical manufacturing environments.
                    </p>
                  </div>
                </div>

                {/* Stat: Location */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-lg bg-[#1E3A5F] flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E3A5F] mb-1">Based in Vega Alta, Puerto Rico</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Rapid on-site response across Puerto Rico&apos;s manufacturing corridor — and travel-ready for projects in 14 countries.
                    </p>
                  </div>
                </div>

                {/* Stat: cGMP */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-lg bg-[#1E3A5F] flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E3A5F] mb-1">NIST-Traceable Equipment</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Our own calibration references carry traceability certification to the National Institute of Standards and Technology.
                    </p>
                  </div>
                </div>
              </div>
              </Card3D>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── Career Timeline ── */}
      <section className="bg-[#0F2340] py-20 lg:py-28" aria-labelledby="timeline-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#D4A843" }}>
              Our Journey
            </p>
            <h2 id="timeline-heading" className="text-3xl sm:text-4xl font-bold text-white">
              Three Decades of Precision
            </h2>
          </AnimateOnScroll>

          <div className="relative">
            {/* Vertical center line */}
            <div
              aria-hidden="true"
              className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-1/2"
              style={{ background: "linear-gradient(180deg, transparent, rgba(212,168,67,0.5) 10%, rgba(212,168,67,0.5) 90%, transparent)" }}
            />

            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <AnimateOnScroll key={item.year} from={i % 2 === 0 ? "left" : "right"} delay={0.05}>
                  <div className={`relative flex items-start gap-8 pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                    {/* Year node */}
                    <div
                      aria-hidden="true"
                      className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full mt-2"
                      style={{ background: "#D4A843", boxShadow: "0 0 0 4px rgba(212,168,67,0.2), 0 0 18px rgba(212,168,67,0.6)" }}
                    />
                    <div className={`sm:w-1/2 ${i % 2 === 0 ? "sm:pr-14 sm:text-right" : "sm:pl-14"}`}>
                      <Card3D intensity={6}>
                        <div className="glass-panel rounded-2xl p-6 text-left">
                          <span className="text-2xl font-bold font-mono" style={{ color: "#D4A843" }}>{item.year}</span>
                          <h3 className="text-white font-bold text-lg mt-1">{item.title}</h3>
                          <p className="text-sm font-medium mb-2" style={{ color: "#2D7DD2" }}>{item.role}</p>
                          <p className="text-blue-200 text-sm leading-relaxed">{item.description}</p>
                        </div>
                      </Card3D>
                    </div>
                    <div className="hidden sm:block sm:w-1/2" />
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Leadership ── */}
      <section className="bg-[#F0F4F8] py-20 lg:py-24" aria-labelledby="mission-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Mission */}
            <AnimateOnScroll>
              <h2 id="mission-heading" className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-5">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed text-base mb-6">
                To deliver precise, reliable, and fully compliant calibration services that empower
                pharmaceutical and manufacturing operations in Puerto Rico to maintain the highest
                standards of quality, safety, and regulatory compliance.
              </p>
              <p className="text-gray-600 leading-relaxed text-base">
                We believe that accurate instrumentation is the foundation of quality manufacturing.
                When instruments perform correctly and are properly documented, facilities can produce
                with confidence — and patients and consumers are better protected.
              </p>
            </AnimateOnScroll>

            {/* Founder */}
            <AnimateOnScroll delay={0.1}>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-5">
                Leadership
              </h2>
              <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm">
                {/* Avatar placeholder with initials */}
                <div className="w-14 h-14 rounded-full bg-[#1E3A5F] flex items-center justify-center text-white font-bold text-lg mb-5">
                  NJ
                </div>
                <h3 className="text-xl font-bold text-[#1E3A5F] mb-1">Noel Jimenez</h3>
                <p className="text-sm font-medium text-[#2D7DD2] mb-4">Founder &amp; CEO</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Noel Jimenez founded Perfect Calibrations Inc. in 2008 after sixteen years in
                  instrumentation and process control — six at SISCO (now Siemens) and ten as a
                  Technical Service Representative for Thomas Engineering, leading coating system
                  installations across four continents. Trained on Manesty and Korsch press machines
                  and coating processes in Liverpool, UK and at Thomas Engineering, he gives support
                  to customers on-site, by phone, and by email in English and Spanish.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <AnimateOnScroll className="text-center mb-14">
            <p className="text-sm font-semibold text-[#2D7DD2] uppercase tracking-widest mb-3">
              What We Stand For
            </p>
            <h2 id="values-heading" className="text-3xl sm:text-4xl font-bold text-[#1E3A5F]">
              Our Core Values
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((value, i) => (
              <AnimateOnScroll key={value.title} delay={i * 0.1} className="text-center">
                <div className="w-14 h-14 rounded-full bg-[#F0F4F8] flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1E3A5F] mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#1E3A5F] py-16">
        <AnimateOnScroll className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to work with us?
          </h2>
          <p className="text-blue-200 mb-8">
            Reach out to discuss your calibration and compliance needs. We are ready to support your operation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#2D7DD2] text-white px-10 py-4 rounded-lg font-semibold text-base hover:bg-blue-500 transition-colors duration-200"
          >
            Contact Us
          </Link>
        </AnimateOnScroll>
      </section>
    </>
  );
}
