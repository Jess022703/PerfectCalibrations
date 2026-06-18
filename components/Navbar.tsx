"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-500"
      style={scrolled ? {
        background: "rgba(15, 35, 64, 0.85)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(212,168,67,0.15)",
        boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
      } : {
        background: "white",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo — full-color brand mark; gains a glow over the dark scrolled bar */}
          <Link href="/" aria-label={`${SITE.name} — Home`}>
            <Image
              src="/logo-optimized.webp" alt={SITE.name}
              width={195} height={53} preload
              className={`h-10 lg:h-12 w-auto transition-all duration-500 ${scrolled ? "logo-glow-soft" : ""}`}
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={href} href={href}
                className="relative text-sm font-medium transition-colors duration-200 group"
                style={{ color: scrolled
                  ? (pathname === href ? "#D4A843" : "rgba(255,255,255,0.75)")
                  : (pathname === href ? "#2D7DD2" : "#1A1A2E")
                }}
              >
                {label}
                {/* Animated underline */}
                <span className="absolute -bottom-1 left-0 h-0.5 bg-[#D4A843] transition-all duration-300"
                  style={{ width: pathname === href ? "100%" : "0%" }} />
                <span className="absolute -bottom-1 left-0 h-0.5 bg-[#D4A843] w-0 group-hover:w-full transition-all duration-300"
                  style={{ display: pathname === href ? "none" : "block" }} />
              </Link>
            ))}
          </div>

          {/* Phone CTA */}
          <motion.a href={SITE.phoneHref} whileHover={{ scale: 1.03 }}
            className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors px-4 py-2 rounded-lg"
            style={scrolled ? {
              color: "#D4A843",
              border: "1px solid rgba(212,168,67,0.3)",
            } : {
              color: "#1E3A5F",
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {SITE.phoneDisplay}
          </motion.a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md transition-colors"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            style={{ color: scrolled ? "white" : "#1E3A5F" }}
          >
            <motion.svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              animate={mobileOpen ? "open" : "closed"}>
              <motion.path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                variants={{
                  closed: { d: "M4 6h16M4 12h16M4 18h16" },
                  open:   { d: "M6 18L18 6M6 6l12 12" },
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.svg>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}
              id="mobile-navigation"
              className="md:hidden overflow-hidden border-t"
              style={{ borderColor: scrolled ? "rgba(212,168,67,0.2)" : "rgba(0,0,0,0.06)" }}
            >
              <div className="flex flex-col gap-1 py-4">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.div key={href}
                    initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}>
                    <Link href={href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 rounded-md text-sm font-medium transition-colors"
                      style={{
                        color: pathname === href
                          ? "#D4A843"
                          : (scrolled ? "rgba(255,255,255,0.8)" : "#1A1A2E"),
                        background: pathname === href ? "rgba(212,168,67,0.08)" : "transparent",
                      }}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
                <a href={SITE.phoneHref}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 text-sm font-semibold"
                  style={{ color: scrolled ? "#D4A843" : "#1E3A5F" }}>
                  {SITE.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
