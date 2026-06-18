"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Card3D from "@/components/Card3D";

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  variant?: "dark" | "light";
  presentationVideoSrc?: string;
}

// Floating calibration particles — tick marks, crosshairs, small circles
const PARTICLES = [
  { x: "8%",  y: "15%", size: 24, opacity: 0.12, delay: 0,    dur: 7  },
  { x: "15%", y: "70%", size: 16, opacity: 0.08, delay: 1.2,  dur: 9  },
  { x: "25%", y: "40%", size: 32, opacity: 0.07, delay: 0.5,  dur: 11 },
  { x: "75%", y: "20%", size: 20, opacity: 0.10, delay: 2,    dur: 8  },
  { x: "88%", y: "60%", size: 28, opacity: 0.09, delay: 0.8,  dur: 10 },
  { x: "60%", y: "80%", size: 14, opacity: 0.07, delay: 1.5,  dur: 12 },
];

const CrosshairParticle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="8" stroke="#D4A843" strokeWidth="1" />
    <circle cx="12" cy="12" r="2" stroke="#D4A843" strokeWidth="1" />
    <line x1="12" y1="2" x2="12" y2="7" stroke="#D4A843" strokeWidth="1" strokeLinecap="round" />
    <line x1="12" y1="17" x2="12" y2="22" stroke="#D4A843" strokeWidth="1" strokeLinecap="round" />
    <line x1="2" y1="12" x2="7" y2="12" stroke="#D4A843" strokeWidth="1" strokeLinecap="round" />
    <line x1="17" y1="12" x2="22" y2="12" stroke="#D4A843" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

// Animated pressure gauge
const PressureGauge = () => (
  <svg viewBox="0 0 220 220" fill="none" aria-hidden="true" className="w-full h-full">
    <circle cx="110" cy="110" r="100" stroke="#D4A843" strokeWidth="3" opacity="0.3" />
    <circle cx="110" cy="110" r="94" fill="#0a1e36" stroke="#2D7DD2" strokeWidth="1.5" />
    <circle cx="110" cy="110" r="82" fill="#071526" />
    {/* Tick marks */}
    {Array.from({ length: 37 }).map((_, i) => {
      const angle = (i * 7.5 - 225) * (Math.PI / 180);
      const isMajor = i % 3 === 0;
      const r1 = isMajor ? 66 : 71;
      return (
        <line key={i}
          x1={110 + r1 * Math.cos(angle)} y1={110 + r1 * Math.sin(angle)}
          x2={110 + 78 * Math.cos(angle)} y2={110 + 78 * Math.sin(angle)}
          stroke={isMajor ? "#D4A843" : "#2D7DD2"}
          strokeWidth={isMajor ? 2 : 0.8}
          opacity={isMajor ? 1 : 0.5}
        />
      );
    })}
    {/* Numbers */}
    {[0, 2, 4, 6, 8, 10].map((val, i) => {
      const angle = (i * (270 / 5) - 225) * (Math.PI / 180);
      return (
        <text key={val}
          x={110 + 55 * Math.cos(angle)} y={110 + 55 * Math.sin(angle)}
          fill="#D4A843" fontSize="9" textAnchor="middle" dominantBaseline="middle"
          fontFamily="monospace" fontWeight="bold"
        >{val}</text>
      );
    })}
    {/* Animated needle */}
    <motion.line
      x1="110" y1="110"
      x2={110 + 58 * Math.cos(((-225 + 183) * Math.PI) / 180)}
      y2={110 + 58 * Math.sin(((-225 + 183) * Math.PI) / 180)}
      stroke="#D4A843" strokeWidth="2.5" strokeLinecap="round"
      style={{ transformOrigin: "110px 110px" }}
      animate={{ rotate: [-5, 8, -5] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    />
    {/* Center hub */}
    <circle cx="110" cy="110" r="7" fill="#D4A843" />
    <circle cx="110" cy="110" r="3.5" fill="#071526" />
    {/* Labels */}
    <text x="110" y="148" fill="#2D7DD2" fontSize="8" textAnchor="middle" fontFamily="monospace" letterSpacing="2">BAR × 10²</text>
    <text x="110" y="80" fill="#D4A843" fontSize="7" textAnchor="middle" fontFamily="monospace" letterSpacing="1.5" opacity="0.8">CALIBRATED</text>
    {/* Outer glow ring — animated */}
    <motion.circle cx="110" cy="110" r="100" stroke="#D4A843" strokeWidth="1.5" fill="none"
      animate={{ opacity: [0.15, 0.4, 0.15] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    />
  </svg>
);

// Caliper illustration
const Caliper = () => (
  <svg viewBox="0 0 300 80" fill="none" aria-hidden="true" className="w-full">
    <rect x="20" y="32" width="240" height="10" rx="2" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="1" />
    {Array.from({ length: 48 }).map((_, i) => (
      <line key={i}
        x1={20 + i * 5} y1="32" x2={20 + i * 5} y2={i % 5 === 0 ? 26 : 29}
        stroke="#D4A843" strokeWidth="0.8" opacity={i % 5 === 0 ? 0.9 : 0.4}
      />
    ))}
    <rect x="20" y="14" width="22" height="18" rx="2" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="1.5" />
    <rect x="20" y="42" width="22" height="22" rx="2" fill="#1E3A5F" stroke="#2D7DD2" strokeWidth="1.5" />
    <motion.g animate={{ x: [0, 6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
      <rect x="130" y="10" width="16" height="28" rx="2" fill="#2D7DD2" stroke="#D4A843" strokeWidth="1.5" />
      <rect x="130" y="42" width="16" height="22" rx="2" fill="#2D7DD2" stroke="#D4A843" strokeWidth="1.5" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={131 + i * 1.4} y1="42" x2={131 + i * 1.4} y2="45"
          stroke="#D4A843" strokeWidth="0.8" opacity="0.9" />
      ))}
    </motion.g>
    <rect x="36" y="35" width="100" height="4" rx="1" fill="#D4A843" opacity="0.6" />
    <rect x="200" y="22" width="60" height="30" rx="4" fill="#071526" stroke="#D4A843" strokeWidth="1.5" />
    <motion.text
      x="230" y="42" fill="#D4A843" fontSize="13" textAnchor="middle" fontFamily="monospace" fontWeight="bold"
      animate={{ opacity: [1, 0.6, 1] }} transition={{ duration: 2, repeat: Infinity }}
    >25.40</motion.text>
    <text x="230" y="30" fill="#2D7DD2" fontSize="6" textAnchor="middle" fontFamily="monospace" letterSpacing="1">mm</text>
  </svg>
);

export default function Hero({
  headline, subheadline, ctaText, ctaHref,
  secondaryCtaText, secondaryCtaHref, variant = "dark",
  presentationVideoSrc,
}: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  if (variant === "light") {
    return (
      // containerRef must be attached here too — useScroll above targets it
      <section ref={containerRef} className="relative overflow-hidden bg-[#F0F4F8] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-bold text-[#0F2340] mb-5">{headline}</motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto">{subheadline}</motion.p>
        </div>
      </section>
    );
  }

  // Split headline into two parts at "."
  const parts = headline.split(/\.\s*/);

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-[#0F2340]"
      style={{ minHeight: "92vh", display: "flex", alignItems: "center" }}>

      {presentationVideoSrc && (
        <video
          className="absolute inset-0 h-full w-full object-contain object-right opacity-90"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/logo-optimized.webp"
          aria-hidden="true"
        >
          <source src={presentationVideoSrc} type="video/mp4" />
        </video>
      )}

      {presentationVideoSrc && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(90deg, rgba(15,35,64,0.96) 0%, rgba(15,35,64,0.78) 48%, rgba(15,35,64,0.12) 100%)" }}
        />
      )}

      {/* Grid background with parallax */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          y,
          backgroundImage:
            "linear-gradient(rgba(45,125,210,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(45,125,210,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Radial glow */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 65% 50%, rgba(45,125,210,0.10) 0%, transparent 70%)" }}
      />

      {/* Floating crosshair particles */}
      {PARTICLES.map((p, i) => (
        <motion.div key={i} aria-hidden="true"
          className="absolute pointer-events-none"
          style={{ left: p.x, top: p.y, opacity: p.opacity }}
          animate={{ y: [-8, 8, -8], rotate: [0, 360] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          <CrosshairParticle size={p.size} />
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full" style={{ opacity }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: copy */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
              style={{ border: "1px solid rgba(212,168,67,0.3)", background: "rgba(212,168,67,0.08)" }}
            >
              <motion.span className="w-2 h-2 rounded-full bg-[#D4A843]"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[#D4A843] text-xs font-semibold uppercase tracking-widest">cGMP Certified Services</span>
            </motion.div>

            {/* Headline */}
            <div className="mb-6">
              {parts.map((part, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className={`block text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-tight tracking-tight ${
                    i === 0 ? "text-white" : "text-blue-200"
                  }`}>
                    {part.trim()}
                    {i < parts.length - 1 && <span style={{ color: "#D4A843" }}>.</span>}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
              className="text-blue-300 text-lg leading-relaxed mb-10 max-w-xl"
            >
              {subheadline}
            </motion.p>

            {/* CTAs */}
            {(ctaText || secondaryCtaText) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                {ctaText && ctaHref && (
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link href={ctaHref}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-base text-white shadow-xl transition-all"
                      style={{ background: "linear-gradient(135deg, #2D7DD2 0%, #1a5fa8 100%)", boxShadow: "0 0 30px rgba(45,125,210,0.35)" }}
                    >
                      {ctaText}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </motion.div>
                )}
                {secondaryCtaText && secondaryCtaHref && (
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link href={secondaryCtaHref}
                      className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-base border-2 transition-all"
                      style={{ borderColor: "rgba(212,168,67,0.5)", color: "#D4A843" }}
                    >
                      {secondaryCtaText}
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>

          {/* Right: 3D glass panel — glowing logo, gauge, and caliper with depth */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card3D intensity={7}>
              <div
                className="glass-panel rounded-3xl px-10 py-12 flex flex-col items-center gap-8"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Logo floats above the panel surface */}
                <div className="float-3d w-full max-w-sm" style={{ transform: "translateZ(50px)" }}>
                  <Image
                    src="/logo-optimized.webp" alt="Perfect Calibrations Inc. logo"
                    width={560} height={153} preload
                    className="logo-glow w-full h-auto"
                  />
                </div>

                {/* Gauge with glow, raised on a middle layer */}
                <div className="relative w-60 h-60" style={{ transform: "translateZ(30px)" }}>
                  <div className="absolute inset-0 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{ background: "radial-gradient(circle, #D4A843 0%, transparent 70%)" }} />
                  <PressureGauge />
                </div>

                {/* Caliper */}
                <div className="w-full opacity-90" style={{ transform: "translateZ(20px)" }}>
                  <Caliper />
                </div>

                {/* Compliance tags */}
                <motion.div className="flex flex-wrap gap-3 justify-center"
                  style={{ transform: "translateZ(35px)" }}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                  {["cGMP", "FDA Ready", "NIST Traceable", "ISO 9001"].map((tag, i) => (
                    <motion.span key={tag}
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + i * 0.08 }}
                      className="text-xs font-mono font-semibold px-3 py-1.5 rounded-full"
                      style={{ border: "1px solid rgba(212,168,67,0.4)", color: "#D4A843", background: "rgba(212,168,67,0.07)" }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </Card3D>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <span className="text-xs text-blue-400 uppercase tracking-widest font-mono">Scroll</span>
        <svg className="w-4 h-4 text-[#D4A843]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
