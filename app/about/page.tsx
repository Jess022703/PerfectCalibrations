// About page — company story, mission, founder, and core values
import Hero from "@/components/Hero";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Link from "next/link";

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
        subheadline="A Puerto Rico-based calibration company built on technical expertise, regulatory knowledge, and an unwavering commitment to the industries we serve."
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
                  Perfect Calibrations Inc. was founded in Puerto Rico with a clear purpose: to provide
                  the pharmaceutical and industrial manufacturing sectors with calibration services that
                  are technically rigorous, fully documented, and built around the requirements of
                  regulated environments.
                </p>
                <p>
                  Puerto Rico is home to a significant concentration of pharmaceutical manufacturing
                  operations — a sector where instrument accuracy is not a preference but a legal and
                  safety requirement. From the outset, Perfect Calibrations Inc. positioned itself as
                  a trusted partner to these facilities, offering services that go beyond simply
                  adjusting equipment to providing comprehensive compliance support.
                </p>
                <p>
                  Over time, we expanded our capabilities to include full IQ/OQ/PQ qualification
                  protocols, tablet coating machine services, and cGMP advisory work — becoming a
                  single point of contact for clients who need calibration and qualification expertise
                  they can rely on.
                </p>
              </div>
            </AnimateOnScroll>

            {/* Visual accent block */}
            <AnimateOnScroll delay={0.15}>
              <div className="bg-[#F0F4F8] rounded-2xl p-10 flex flex-col gap-8">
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
                    <h3 className="font-bold text-[#1E3A5F] mb-1">Based in Puerto Rico</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Local presence and availability for rapid on-site response across Puerto Rico's manufacturing corridor.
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
                    <h3 className="font-bold text-[#1E3A5F] mb-1">cGMP-Oriented Services</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Every deliverable is designed to support compliance with current Good Manufacturing Practices.
                    </p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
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
                  Noel Jimenez founded Perfect Calibrations Inc. with the vision of bringing a
                  higher standard of calibration services to Puerto Rico's pharmaceutical and
                  manufacturing industries. With deep technical expertise and a thorough understanding
                  of regulatory requirements, Noel leads the company with a commitment to quality,
                  precision, and client success.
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
