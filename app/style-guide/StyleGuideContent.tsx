"use client";

import { motion } from "framer-motion";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import Card3D from "@/components/Card3D";
import CountUp from "@/components/CountUp";
import ServiceCard from "@/components/ServiceCard";

// ── Shared section shell — mirrors the eyebrow + h2 pattern used site-wide ──

function Section({
  id,
  eyebrow,
  title,
  description,
  bg = "white",
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  bg?: "white" | "light-gray" | "navy";
  children: React.ReactNode;
}) {
  const bgClass =
    bg === "navy" ? "bg-navy" : bg === "light-gray" ? "bg-light-gray" : "bg-white";
  const headingColor = bg === "navy" ? "text-white" : "text-navy";
  const bodyColor = bg === "navy" ? "text-blue-300" : "text-gray-500";

  return (
    <section id={id} className={`${bgClass} py-16 lg:py-20 scroll-mt-20`} aria-labelledby={`${id}-heading`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest mb-2 text-gold">{eyebrow}</p>
          <h2 id={`${id}-heading`} className={`text-2xl sm:text-3xl font-bold mb-3 ${headingColor}`}>
            {title}
          </h2>
          {description && <p className={`text-base leading-relaxed ${bodyColor}`}>{description}</p>}
        </AnimateOnScroll>
        {children}
      </div>
    </section>
  );
}

// ── 1. Colors ────────────────────────────────────────────────────────────

const COLORS: { name: string; token: string; hex: string; className: string; on: "light" | "dark" }[] = [
  { name: "Navy", token: "--color-navy", hex: "#0F2340", className: "bg-navy", on: "dark" },
  { name: "Navy Mid", token: "--color-navy-mid", hex: "#1E3A5F", className: "bg-navy-mid", on: "dark" },
  { name: "Navy Deep", token: "--color-navy-deep", hex: "#071526", className: "bg-navy-deep", on: "dark" },
  { name: "Steel Blue", token: "--color-steel-blue", hex: "#2D7DD2", className: "bg-steel-blue", on: "dark" },
  { name: "Steel Blue Dark", token: "--color-steel-blue-dark", hex: "#1A5FA8", className: "bg-steel-blue-dark", on: "dark" },
  { name: "Gold", token: "--color-gold", hex: "#D4A843", className: "bg-gold", on: "light" },
  { name: "Gold Light", token: "--color-gold-light", hex: "#F0C866", className: "bg-gold-light", on: "light" },
  { name: "Light Gray", token: "--color-light-gray", hex: "#F0F4F8", className: "bg-light-gray border border-gray-200", on: "light" },
  { name: "Text Dark", token: "--color-text-dark", hex: "#1A1A2E", className: "bg-text-dark", on: "dark" },
];

function ColorSwatch({ color }: { color: (typeof COLORS)[number] }) {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-100 card-depth bg-white">
      <div className={`h-20 ${color.className} flex items-end p-3`}>
        <span className={`text-xs font-mono ${color.on === "dark" ? "text-white/70" : "text-navy/60"}`}>
          {color.hex}
        </span>
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-navy">{color.name}</p>
        <p className="text-xs font-mono text-gray-400 mt-0.5">{color.token}</p>
      </div>
    </div>
  );
}

// ── 3. Typography ────────────────────────────────────────────────────────

const TYPE_SCALE = [
  { label: "Display", classes: "text-4xl sm:text-5xl lg:text-[3.4rem] font-bold" },
  { label: "H1", classes: "text-4xl sm:text-5xl font-bold" },
  { label: "H2", classes: "text-3xl sm:text-4xl font-bold" },
  { label: "H3", classes: "text-xl font-bold" },
  { label: "Body large", classes: "text-lg" },
  { label: "Body", classes: "text-base" },
  { label: "Body small", classes: "text-sm" },
  { label: "Caption", classes: "text-xs font-mono uppercase tracking-widest" },
];

// ── 7. Buttons ───────────────────────────────────────────────────────────

function ButtonSpecimen({
  label,
  className,
  style,
  onDark,
}: {
  label: string;
  className: string;
  style?: React.CSSProperties;
  onDark?: boolean;
}) {
  return (
    <div className={`rounded-xl p-8 flex items-center justify-center ${onDark ? "bg-navy" : "bg-light-gray"}`}>
      <motion.a
        href="#buttons-heading"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={(e) => e.preventDefault()}
        className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm ${className}`}
        style={style}
      >
        {label}
      </motion.a>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────

const NAV = [
  { id: "colors", label: "Color" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "elevation", label: "Radius & elevation" },
  { id: "motion", label: "Motion" },
  { id: "buttons", label: "Buttons" },
  { id: "cards", label: "Cards" },
  { id: "badges", label: "Badges" },
  { id: "forms", label: "Forms" },
];

export default function StyleGuideContent() {
  return (
    <>
      {/* Page header */}
      <section className="bg-navy py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-gold">Internal Reference</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Design System</h1>
          <p className="text-blue-300 text-base leading-relaxed max-w-2xl mb-8">
            Live reference for the tokens and components used across the Perfect Calibrations
            site. Written documentation lives in{" "}
            <code className="font-mono text-gold text-sm">docs/design-system.md</code>.
          </p>
          <nav aria-label="Design system sections" className="flex flex-wrap gap-2">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-mono px-3 py-1.5 rounded-full border border-steel-blue/35 text-blue-300 hover:border-gold hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 1 — Color */}
      <Section
        id="colors"
        eyebrow="Foundations"
        title="Color"
        description="Gold is a spot color for the single most important action or status on screen — never a large fill. Every section alternates white / light-gray / navy for rhythm."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {COLORS.map((c) => (
            <ColorSwatch key={c.name} color={c} />
          ))}
        </div>
      </Section>

      {/* 2 — Typography */}
      <Section
        id="typography"
        eyebrow="Foundations"
        title="Typography"
        bg="light-gray"
        description="Inter for all UI copy. font-mono is reserved for technical/numeric content — stats, gauge readouts, tags — never regular body text."
      >
        <div className="bg-white rounded-2xl card-depth border border-gray-100 divide-y divide-gray-100">
          {TYPE_SCALE.map((row) => (
            <div key={row.label} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 p-6">
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400 w-28 flex-shrink-0">
                {row.label}
              </span>
              <span className={`${row.classes} text-navy`}>Precision You Can Trust</span>
            </div>
          ))}
        </div>
      </Section>

      {/* 3 — Spacing */}
      <Section
        id="spacing"
        eyebrow="Foundations"
        title="Spacing & layout"
        description="Every section uses the same max-w-7xl container. Section padding is py-20 lg:py-28 (tighter for dense bars like stats)."
      >
        <div className="space-y-4">
          <div className="rounded-xl border-2 border-dashed border-steel-blue/40 bg-light-gray p-4">
            <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-lg px-4 sm:px-6 lg:px-8 py-4 text-center text-xs font-mono text-gray-500">
              max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["gap-6", "gap-8", "gap-10", "gap-12"].map((g) => (
              <div key={g} className="rounded-lg bg-light-gray border border-gray-200 p-4 text-center">
                <span className="text-xs font-mono text-navy-mid">{g}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 4 — Radius & elevation */}
      <Section
        id="elevation"
        eyebrow="Foundations"
        title="Radius & elevation"
        bg="light-gray"
        description="card-depth for light-section cards, glass-panel for content floating on navy, glow-gold / glow-blue for primary CTA glows."
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="h-24 rounded-lg bg-white card-depth flex items-center justify-center text-xs font-mono text-navy-mid">
            rounded-lg
          </div>
          <div className="h-24 rounded-2xl bg-white card-depth flex items-center justify-center text-xs font-mono text-navy-mid">
            rounded-2xl
          </div>
          <div className="h-24 rounded-full bg-white card-depth flex items-center justify-center text-xs font-mono text-navy-mid">
            rounded-full
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="h-28 rounded-2xl bg-white card-depth flex items-center justify-center text-xs font-mono text-navy-mid">
            .card-depth
          </div>
          <div className="h-28 rounded-2xl bg-navy relative overflow-hidden flex items-center justify-center">
            <div className="glass-panel absolute inset-3 rounded-xl flex items-center justify-center text-xs font-mono text-white/80">
              .glass-panel
            </div>
          </div>
          <div className="h-28 rounded-2xl bg-navy flex items-center justify-center gap-3">
            <div className="glow-gold h-3 w-3 rounded-full bg-gold" />
            <span className="text-xs font-mono text-gold">.glow-gold</span>
          </div>
        </div>
      </Section>

      {/* 5 — Motion */}
      <Section
        id="motion"
        eyebrow="Foundations"
        title="Motion"
        description="Entrances use a custom expo-out ease [0.22, 1, 0.36, 1] and run once on scroll into view. Ambient loops stay low-amplitude so they never compete with content."
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <AnimateOnScroll from="bottom">
            <div className="h-28 rounded-xl bg-light-gray border border-gray-200 flex items-center justify-center text-xs font-mono text-navy-mid">
              from=&quot;bottom&quot;
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll from="scale" delay={0.1}>
            <div className="h-28 rounded-xl bg-light-gray border border-gray-200 flex items-center justify-center text-xs font-mono text-navy-mid">
              from=&quot;scale&quot;
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll from="right" delay={0.2}>
            <div className="h-28 rounded-xl bg-light-gray border border-gray-200 flex items-center justify-center text-xs font-mono text-navy-mid">
              from=&quot;right&quot;
            </div>
          </AnimateOnScroll>
        </div>
        <p className="text-xs text-gray-400 mt-4">Scroll this section out of view and back to replay — each fires once per mount.</p>
      </Section>

      {/* 6 — Buttons */}
      <Section id="buttons" eyebrow="Components" title="Buttons" bg="light-gray">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ButtonSpecimen
            label="Primary — Blue"
            onDark
            className="text-white glow-blue"
            style={{ background: "linear-gradient(135deg, #2D7DD2 0%, #1A5FA8 100%)" }}
          />
          <ButtonSpecimen
            label="Primary — Gold"
            onDark
            className="text-navy glow-gold"
            style={{ background: "linear-gradient(135deg, #D4A843, #F0C866)" }}
          />
          <ButtonSpecimen
            label="Secondary — Outline gold"
            onDark
            className="border-2 text-gold"
            style={{ borderColor: "rgba(212,168,67,0.5)" }}
          />
          <ButtonSpecimen
            label="Secondary — Outline white"
            onDark
            className="border-2 text-white"
            style={{ borderColor: "rgba(255,255,255,0.25)" }}
          />
          <ButtonSpecimen label="Solid navy" className="bg-navy-mid text-white hover:bg-steel-blue transition-colors" />
        </div>
      </Section>

      {/* 7 — Cards */}
      <Section id="cards" eyebrow="Components" title="Cards" description="ServiceCard wrapped in Card3D for cursor-tracking tilt + glare.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimateOnScroll from="bottom">
            <Card3D intensity={8} className="h-full">
              <ServiceCard
                variant="compact"
                title="Compact variant"
                description="Used in dense 4-up grids — service overview cards on the homepage."
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
                    <circle cx="12" cy="12" r="1.5" strokeWidth={1.5} />
                  </svg>
                }
              />
            </Card3D>
          </AnimateOnScroll>
          <AnimateOnScroll from="bottom" delay={0.1}>
            <Card3D intensity={8} className="h-full">
              <ServiceCard
                variant="detailed"
                title="Detailed variant"
                description="Larger padding and title size — used on the /services page for the full service list."
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="6" width="18" height="13" rx="2" strokeWidth={1.5} />
                  </svg>
                }
              />
            </Card3D>
          </AnimateOnScroll>
          <AnimateOnScroll from="bottom" delay={0.2}>
            <Card3D intensity={7} className="h-full">
              <div
                className="p-8 rounded-2xl border border-gray-100 text-center h-full card-depth"
                style={{ background: "linear-gradient(145deg, #ffffff, #F0F4F8)" }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: "linear-gradient(135deg, #0F2340, #1E3A5F)", color: "#D4A843" }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">Pillar card</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Centered content, used for &quot;Why Choose Us&quot; style feature sets.</p>
              </div>
            </Card3D>
          </AnimateOnScroll>
        </div>
      </Section>

      {/* 8 — Badges */}
      <Section id="badges" eyebrow="Components" title="Badges & tags" bg="navy">
        <div className="flex flex-wrap gap-4 items-center">
          <span
            className="text-xs font-mono font-semibold px-3 py-1.5 rounded-full"
            style={{ border: "1px solid rgba(212,168,67,0.4)", color: "#D4A843", background: "rgba(212,168,67,0.07)" }}
          >
            Compliance — cGMP
          </span>
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest text-gold"
            style={{ border: "1px solid rgba(212,168,67,0.3)", background: "rgba(212,168,67,0.08)" }}
          >
            <span className="w-2 h-2 rounded-full bg-gold" />
            Eyebrow badge
          </span>
          <span
            className="text-xs font-mono px-4 py-2 rounded-full text-blue-300"
            style={{ border: "1px solid rgba(45,125,210,0.35)" }}
          >
            Instrument tag
          </span>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-8">
          {[
            { value: "30+", label: "Years" },
            { value: "500+", label: "Instruments" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold font-mono text-gold">
                <CountUp value={stat.value} />
              </div>
              <div className="text-xs text-blue-300 uppercase tracking-widest mt-2 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* 9 — Forms */}
      <Section
        id="forms"
        eyebrow="Components"
        title="Form fields"
        bg="light-gray"
        description="Label + input + inline error pattern from ContactForm. Focus ring is steel-blue; errors pair red border, red-50 fill, and red text (never color alone)."
      >
        <div className="bg-white rounded-2xl card-depth border border-gray-100 p-8 max-w-xl space-y-5">
          <div>
            <label className="block text-sm font-medium text-text-dark mb-1.5">
              Full Name<span className="text-red-500 ml-0.5">*</span>
            </label>
            <input
              disabled
              placeholder="John Smith"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-steel-blue"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-dark mb-1.5">
              Email Address<span className="text-red-500 ml-0.5">*</span>
            </label>
            <input
              disabled
              defaultValue="not-an-email"
              className="w-full px-4 py-3 rounded-lg border border-red-400 bg-red-50 text-sm"
            />
            <p className="text-red-500 text-xs mt-1">Please enter a valid email address.</p>
          </div>
          <button disabled className="w-full bg-navy-mid text-white py-3.5 rounded-lg font-semibold text-sm opacity-90">
            Request a Quote
          </button>
        </div>
      </Section>
    </>
  );
}
