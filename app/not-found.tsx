import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

const quickLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#0F2340] py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(45,125,210,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(45,125,210,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 30%, rgba(212,168,67,0.16), transparent 34%), linear-gradient(135deg, rgba(15,35,64,0.95), rgba(30,58,95,0.76))",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 font-mono text-sm font-semibold uppercase tracking-widest text-[#D4A843]">
              Error 404
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              This page is out of calibration.
            </h1>
            <p className="mb-9 max-w-xl text-base leading-relaxed text-blue-200 sm:text-lg">
              The page you requested may have moved, or the address may need a quick check.
              You can return home or jump to a key section of {SITE.name}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg bg-[#D4A843] px-7 py-3.5 text-sm font-bold text-[#0F2340] shadow-2xl shadow-[#D4A843]/20 transition-colors hover:bg-[#F0C866]"
              >
                Back to Home
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D4A843]/60 hover:text-[#D4A843]"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/25 backdrop-blur-md sm:p-8">
            <Image
              src="/logo-optimized.webp"
              alt={SITE.name}
              width={550}
              height={150}
              className="logo-glow mb-8 h-auto w-full"
              priority
            />

            <div className="grid gap-3 sm:grid-cols-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg border border-[#2D7DD2]/35 bg-[#071526]/70 px-4 py-3 text-center text-sm font-semibold text-blue-100 transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm leading-relaxed text-blue-200">
                Need urgent calibration support? Call{" "}
                <a href={SITE.phoneHref} className="font-semibold text-[#D4A843] hover:underline">
                  {SITE.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
