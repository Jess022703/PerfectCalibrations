"use client";

import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CountUp from "@/components/CountUp";
import Card3D from "@/components/Card3D";
import Link from "next/link";
import { motion } from "framer-motion";
import { CLIENTS, COUNTRIES } from "@/lib/site";

// ── Instrument SVG icons ────────────────────────────────────────────────────

const IconCaliper = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="2" y="10" width="20" height="4" rx="1" strokeWidth={1.5} />
    <rect x="2" y="6" width="5" height="4" rx="0.5" strokeWidth={1.5} />
    <rect x="2" y="14" width="5" height="5" rx="0.5" strokeWidth={1.5} />
    <rect x="11" y="6" width="4" height="4" rx="0.5" strokeWidth={1.5} />
    <rect x="11" y="14" width="4" height="5" rx="0.5" strokeWidth={1.5} />
    <line x1="7" y1="12" x2="11" y2="12" strokeWidth={1.5} />
    <rect x="18" y="9" width="4" height="7" rx="1" strokeWidth={1.5} />
  </svg>
);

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

const IconQualification = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const IconTablet = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="6" width="18" height="13" rx="2" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    <circle cx="12" cy="12.5" r="3" strokeWidth={1.5} />
  </svg>
);

// ── Large instrument SVGs for showcase section ──────────────────────────────

const MicrometerSVG = () => (
  <svg viewBox="0 0 160 200" fill="none" aria-hidden="true" className="w-full h-full">
    <path d="M80 20 L80 60 Q80 70 70 70 L40 70 Q30 70 30 80 L30 120 Q30 130 40 130 L70 130 Q80 130 80 140 L80 180"
      stroke="#2D7DD2" strokeWidth="10" strokeLinecap="round" fill="none" />
    <path d="M80 20 L100 20 Q120 20 120 40 L120 160 Q120 180 100 180 L80 180"
      stroke="#1E3A5F" strokeWidth="10" strokeLinecap="round" fill="none" />
    <rect x="85" y="75" width="30" height="50" rx="4" fill="#1E3A5F" stroke="#D4A843" strokeWidth="1.5" />
    {Array.from({ length: 8 }).map((_, i) => (
      <line key={i} x1="85" y1={83 + i * 6} x2="98" y2={83 + i * 6} stroke="#D4A843" strokeWidth="0.8" opacity="0.7" />
    ))}
    <rect x="26" y="93" width="60" height="14" rx="3" fill="#2D7DD2" stroke="#D4A843" strokeWidth="1" />
    <rect x="22" y="90" width="10" height="20" rx="2" fill="#D4A843" opacity="0.9" />
    <rect x="55" y="40" width="50" height="22" rx="4" fill="#071526" stroke="#D4A843" strokeWidth="1.5" />
    <motion.text x="80" y="55" fill="#D4A843" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold"
      animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>
      12.700
    </motion.text>
    <text x="80" y="196" fill="#2D7DD2" fontSize="7" textAnchor="middle" fontFamily="monospace" letterSpacing="1">MICROMETER</text>
  </svg>
);

const BalanceSVG = () => (
  <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className="w-full h-full">
    <rect x="60" y="175" width="80" height="12" rx="4" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="1.5" />
    <rect x="95" y="70" width="10" height="110" rx="3" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="1.5" />
    <motion.g animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "100px 69px" }}>
      <rect x="30" y="66" width="140" height="6" rx="3" fill="#2D7DD2" stroke="#D4A843" strokeWidth="1.5" />
      <line x1="40" y1="72" x2="40" y2="120" stroke="#D4A843" strokeWidth="1" />
      <line x1="32" y1="72" x2="32" y2="120" stroke="#D4A843" strokeWidth="1" />
      <path d="M24 120 Q36 115 48 120" stroke="#2D7DD2" strokeWidth="2" fill="none" />
      <rect x="24" y="118" width="24" height="4" rx="1" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="1" />
      <ellipse cx="36" cy="115" rx="8" ry="5" fill="#D4A843" opacity="0.9" />
      <rect x="32" y="104" width="8" height="11" rx="2" fill="#D4A843" opacity="0.8" />
      <line x1="160" y1="72" x2="160" y2="120" stroke="#D4A843" strokeWidth="1" />
      <line x1="168" y1="72" x2="168" y2="120" stroke="#D4A843" strokeWidth="1" />
      <path d="M152 120 Q164 115 176 120" stroke="#2D7DD2" strokeWidth="2" fill="none" />
      <rect x="152" y="118" width="24" height="4" rx="1" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="1" />
    </motion.g>
    <circle cx="100" cy="69" r="7" fill="#D4A843" />
    <circle cx="100" cy="69" r="3" fill="#0F2340" />
    {Array.from({ length: 8 }).map((_, i) => (
      <line key={i} x1="105" y1={80 + i * 10} x2="112" y2={80 + i * 10}
        stroke="#D4A843" strokeWidth="0.8" opacity={i % 2 === 0 ? 0.9 : 0.5} />
    ))}
    <text x="100" y="15" fill="#D4A843" fontSize="7" textAnchor="middle" fontFamily="monospace" letterSpacing="1">ANALYTICAL BALANCE</text>
    <rect x="65" y="150" width="70" height="18" rx="3" fill="#071526" stroke="#D4A843" strokeWidth="1" />
    <motion.text x="100" y="162" fill="#D4A843" fontSize="9" textAnchor="middle" fontFamily="monospace"
      animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 3, repeat: Infinity }}>
      0.0000 g
    </motion.text>
  </svg>
);

const MultimeterSVG = () => (
  <svg viewBox="0 0 140 200" fill="none" aria-hidden="true" className="w-full h-full">
    <rect x="15" y="20" width="110" height="160" rx="10" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="2" />
    <path d="M55 20 L55 10 Q70 5 85 10 L85 20" fill="#0F2340" stroke="#2D7DD2" strokeWidth="1.5" />
    <rect x="25" y="30" width="90" height="55" rx="6" fill="#071526" stroke="#D4A843" strokeWidth="1.5" />
    <motion.text x="70" y="58" fill="#D4A843" fontSize="20" textAnchor="middle" fontFamily="monospace" fontWeight="bold"
      animate={{ opacity: [1, 0.6, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>
      9.87
    </motion.text>
    <text x="70" y="75" fill="#2D7DD2" fontSize="8" textAnchor="middle" fontFamily="monospace" letterSpacing="2">VOLTS DC</text>
    <circle cx="70" cy="125" r="26" fill="#0F2340" stroke="#D4A843" strokeWidth="2" />
    <circle cx="70" cy="125" r="10" fill="#2D7DD2" />
    {["V", "A", "Ω", "Hz", "°C"].map((label, i) => {
      const angle = (i * 72 - 90) * (Math.PI / 180);
      return (
        <text key={label} x={70 + 18 * Math.cos(angle)} y={125 + 18 * Math.sin(angle)}
          fill="#D4A843" fontSize="6" textAnchor="middle" dominantBaseline="middle" fontFamily="monospace">
          {label}
        </text>
      );
    })}
    <motion.line x1="70" y1="125" x2="70" y2="112" stroke="#D4A843" strokeWidth="2" strokeLinecap="round"
      animate={{ rotate: [0, 72, 144, 216, 288, 360] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "70px 125px" }} />
    <circle cx="52" cy="168" r="6" fill="#0F2340" stroke="#D4A843" strokeWidth="1.5" />
    <circle cx="70" cy="168" r="6" fill="#0F2340" stroke="#2D7DD2" strokeWidth="1.5" />
    <circle cx="88" cy="168" r="6" fill="#0F2340" stroke="#2D7DD2" strokeWidth="1.5" />
    <text x="52" y="182" fill="#D4A843" fontSize="5.5" textAnchor="middle" fontFamily="monospace">COM</text>
    <text x="70" y="182" fill="#2D7DD2" fontSize="5.5" textAnchor="middle" fontFamily="monospace">V/Ω</text>
    <text x="88" y="182" fill="#2D7DD2" fontSize="5.5" textAnchor="middle" fontFamily="monospace">mA</text>
  </svg>
);

// ── Data ───────────────────────────────────────────────────────────────────

const SERVICES = [
  { icon: <IconCaliper />, title: "Instrument Calibration", description: "NIST-traceable calibration of pressure gauges, transmitters, RTDs, thermocouples, mA/Vdc/Vac/Hz, humidity, RPM, weight, and gas instruments — with full certification." },
  { icon: <IconTablet />, title: "Coating Machine Specialty", description: "Retrofit, installation, calibration, troubleshooting, training, and qualification of Accela-Cota, Compulab, and Manesty coating systems worldwide." },
  { icon: <IconGauge />, title: "Tablet Press Support", description: "Calibration, troubleshooting, and training for Manesty, Korsch, and GPM tablet compression machines, including TTS2 press controls." },
  { icon: <IconQualification />, title: "Qualification (FAT/SAT/IQ/OQ/PQ)", description: "Full qualification lifecycle for pharmaceutical equipment — Factory and Site Acceptance Testing, Commissioning, and IQ/OQ/PQ protocols." },
];

const STATS = [
  { value: "30+",  label: "Years of Experience"     },
  { value: "500+", label: "Instruments Calibrated"  },
  { value: "14+",  label: "Countries Served"        },
  { value: "24/7", label: "Extended-Shift Support"  },
];

const PILLARS = [
  {
    icon: <IconGauge />,
    title: "Precision",
    description: "Every calibration is performed with meticulous attention to detail, ensuring your instruments operate within the tightest tolerances required by your processes.",
  },
  {
    icon: <IconQualification />,
    title: "Compliance",
    description: "Our services are designed around cGMP standards. We generate complete documentation and certificates of calibration that satisfy FDA audits and regulatory inspections.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Reliability",
    description: "Since 2008, pharmaceutical manufacturers in Puerto Rico and across 14 countries count on our 24/7 extended-shift availability and on-time, traceable calibration service.",
  },
];

// Calibration parameters covered by our NIST-traceable reference equipment
const INSTRUMENT_TAGS = [
  "Pressure Gauges", "Pressure Transmitters", "Pressure Switches",
  "Differential Pressure", "Temperature / RTD", "Thermocouples",
  "mA / Vdc / Vac", "Frequency (Hz)", "Humidity", "RPM", "Weight", "Gas",
];

const PRESENTATION_VIDEO_SRC = "/logo-presentation.mp4";

// ── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <Hero
        headline="Precision You Can Trust. Compliance You Can Count On."
        subheadline="Perfect Calibrations Inc. delivers NIST-traceable instrument calibration, equipment qualification, and process control support to pharmaceutical manufacturers — from our home in Vega Alta, Puerto Rico to facilities in 14 countries."
        ctaText="Explore Our Services"
        ctaHref="/services"
        secondaryCtaText="Contact Us"
        secondaryCtaHref="/contact"
        presentationVideoSrc={PRESENTATION_VIDEO_SRC}
      />

      {/* Stats bar with count-up */}
      <div className="bg-[#0F2340]" style={{ borderTop: "1px solid rgba(212,168,67,0.2)", borderBottom: "1px solid rgba(212,168,67,0.2)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <AnimateOnScroll key={stat.label} delay={i * 0.1} from="scale">
                <div className={`py-8 px-6 text-center ${i < 3 ? "border-r border-[#D4A843]/15" : ""}`}>
                  <div className="text-3xl font-bold font-mono" style={{ color: "#D4A843" }}>
                    <CountUp value={stat.value} />
                  </div>
                  <div className="text-xs text-blue-300 uppercase tracking-widest mt-2 font-medium">{stat.label}</div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>

      {/* Brand presentation video */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="presentation-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-center">
            <AnimateOnScroll>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#D4A843" }}>
                Brand Presentation
              </p>
              <h2 id="presentation-heading" className="text-3xl sm:text-4xl font-bold text-[#0F2340] mb-5">
                Precision in Motion
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                A compact visual introduction to Perfect Calibrations Inc. and the technical identity
                behind our calibration, installation, and qualification work.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {["NIST-traceable", "cGMP-ready", "Process control", "Worldwide support"].map((item) => (
                  <div key={item} className="rounded-lg border border-gray-100 bg-[#F0F4F8] px-4 py-3 font-semibold text-[#1E3A5F]">
                    {item}
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll from="right" delay={0.1}>
              <Card3D intensity={5}>
                <div className="relative rounded-lg border border-[#D4A843]/25 bg-[#071526] p-3 shadow-2xl shadow-[#0F2340]/20">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-lg blur-3xl"
                    style={{ background: "radial-gradient(circle, rgba(45,125,210,0.20), transparent 65%)" }}
                  />
                  <video
                    className="aspect-video w-full rounded-md bg-black object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    poster="/logo-optimized.webp"
                    aria-label="Perfect Calibrations animated logo presentation"
                  >
                    <source src={PRESENTATION_VIDEO_SRC} type="video/mp4" />
                  </video>
                </div>
              </Card3D>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#F0F4F8] py-20 lg:py-28" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#D4A843" }}>
              What We Do
            </p>
            <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold text-[#0F2340] mb-4">
              Calibration Services Built for Regulated Industries
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
              From individual instruments to full qualification protocols, we provide the precision
              services that pharmaceutical and manufacturing facilities in Puerto Rico depend on.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 0.1} from="bottom" className="h-full">
                <Card3D intensity={8} className="h-full">
                  <ServiceCard icon={service.icon} title={service.title} description={service.description} variant="compact" />
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="text-center mt-10">
            <Link href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:gap-3"
              style={{ color: "#D4A843" }}>
              View all services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Instrument showcase */}
      <section className="bg-[#0F2340] py-20 lg:py-28 overflow-hidden" aria-labelledby="instruments-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#D4A843" }}>
              Our Equipment
            </p>
            <h2 id="instruments-heading" className="text-3xl sm:text-4xl font-bold text-white">
              State-of-the-Art Calibration Instruments
            </h2>
            <p className="text-blue-300 max-w-xl mx-auto mt-4 text-base leading-relaxed">
              We calibrate and certify a wide range of precision instruments using NIST-traceable
              reference standards and ISO-compliant methodology.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-end">
            {[
              { svg: <MicrometerSVG />, name: "Micrometers", desc: "Dimensional measurements to 0.001 mm accuracy", from: "left" as const },
              { svg: <BalanceSVG />,    name: "Analytical Balances", desc: "Mass calibration with 0.0001 g resolution",    from: "bottom" as const },
              { svg: <MultimeterSVG />, name: "Digital Multimeters",  desc: "Voltage, current, resistance — fully certified", from: "right" as const },
            ].map((item) => (
              <AnimateOnScroll key={item.name} from={item.from}>
                <motion.div className="flex flex-col items-center group"
                  whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <div className="relative w-40 h-52 mb-6 drop-shadow-2xl">
                    <motion.div
                      className="absolute inset-0 rounded-full blur-2xl"
                      style={{ background: "#D4A843" }}
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 0.25 }}
                      transition={{ duration: 0.4 }}
                    />
                    {item.svg}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{item.name}</h3>
                  <p className="text-blue-300 text-sm text-center">{item.desc}</p>
                </motion.div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Instrument tags */}
          <AnimateOnScroll className="mt-16 flex flex-wrap justify-center gap-3" from="fade" delay={0.2}>
            {INSTRUMENT_TAGS.map((name, i) => (
              <motion.span key={name}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                whileHover={{ borderColor: "#D4A843", color: "#D4A843", scale: 1.05 }}
                className="text-xs font-mono px-4 py-2 rounded-full cursor-default transition-colors"
                style={{ border: "1px solid rgba(45,125,210,0.35)", color: "#93c5fd" }}
              >
                {name}
              </motion.span>
            ))}
          </AnimateOnScroll>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#D4A843" }}>
              Why Choose Us
            </p>
            <h2 id="why-heading" className="text-3xl sm:text-4xl font-bold text-[#0F2340]">
              The Standard Your Industry Demands
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PILLARS.map((pillar, i) => (
              <AnimateOnScroll key={pillar.title} delay={i * 0.14} from="bottom" className="h-full">
                <Card3D intensity={7} className="h-full">
                  <div
                    className="p-8 rounded-2xl border border-gray-100 text-center h-full card-depth"
                    style={{ background: "linear-gradient(145deg, #ffffff, #F0F4F8)", transformStyle: "preserve-3d" }}
                  >
                    <motion.div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                      style={{ background: "linear-gradient(135deg, #0F2340, #1E3A5F)", color: "#D4A843", transform: "translateZ(30px)" }}
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      {pillar.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold text-[#0F2340] mb-3">{pillar.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{pillar.description}</p>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted worldwide — clients and countries from 30+ years of project history */}
      <section className="bg-[#F0F4F8] py-20 lg:py-28" aria-labelledby="clients-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#D4A843" }}>
              Trusted Worldwide
            </p>
            <h2 id="clients-heading" className="text-3xl sm:text-4xl font-bold text-[#0F2340] mb-4">
              A Technical Network Built Over Three Decades
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
              From Puerto Rico&apos;s pharmaceutical corridor to facilities across the Americas,
              Europe, and Asia — the world&apos;s leading manufacturers rely on our expertise.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll from="fade">
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {CLIENTS.map((client, i) => (
                <motion.span key={client}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03, duration: 0.4 }}
                  whileHover={{ y: -3, boxShadow: "0 12px 28px rgba(15,35,64,0.14)" }}
                  className="text-sm font-semibold px-5 py-2.5 rounded-xl bg-white text-[#0F2340] card-depth cursor-default"
                >
                  {client}
                </motion.span>
              ))}
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll from="fade" delay={0.15} className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              On-site service performed in
            </p>
            <p className="max-w-3xl mx-auto text-sm leading-loose text-gray-500">
              {COUNTRIES.map((country, i) => (
                <span key={country}>
                  <span className="font-medium text-[#1E3A5F]">{country}</span>
                  {i < COUNTRIES.length - 1 && <span style={{ color: "#D4A843" }}> · </span>}
                </span>
              ))}
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden py-20 lg:py-24"
        style={{ background: "linear-gradient(135deg, #0F2340 0%, #1E3A5F 100%)" }}>
        {/* Animated gold top line */}
        <motion.div className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, transparent, #D4A843, #2D7DD2, #D4A843, transparent)" }}
          animate={{ backgroundPosition: ["0% 0%", "100% 0%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        <AnimateOnScroll className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#D4A843" }}>
            Get Started
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
            Ready to ensure your instruments meet cGMP standards?
          </h2>
          <p className="text-blue-300 text-base mb-10 leading-relaxed max-w-2xl mx-auto">
            Partner with Perfect Calibrations Inc. for reliable, documented, and fully compliant
            calibration services in Puerto Rico.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link href="/contact"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg font-semibold text-base shadow-2xl"
                style={{ background: "linear-gradient(135deg, #D4A843, #F0C866)", color: "#0F2340", boxShadow: "0 0 40px rgba(212,168,67,0.3)" }}>
                Contact Us Today
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link href="/services"
                className="inline-flex items-center justify-center px-10 py-4 rounded-lg font-semibold text-base border-2 text-white transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.25)" }}>
                View Services
              </Link>
            </motion.div>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  );
}
