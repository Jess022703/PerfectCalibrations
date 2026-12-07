// Footer — dark navy footer with logo, description, navigation links, and contact info.
// Rendered as a server component (no client-side interactivity needed).
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#1E3A5F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ── Branding column ── */}
          <div>
            {/* Full-color logo with a soft glow so it reads on the dark footer */}
            <Image
              src="/logo-optimized.webp"
              alt={SITE.name}
              width={210}
              height={57}
              className="logo-glow-soft mb-4 h-12 w-auto"
            />
            <p className="text-blue-200 text-sm leading-relaxed">
              {SITE.tagline}. NIST-traceable calibration, equipment qualification,
              and process control support for pharmaceutical and industrial
              manufacturing — based in {SITE.location}, serving clients worldwide.
            </p>
          </div>

          {/* ── Navigation column ── */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#2D7DD2] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-blue-200 text-sm hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact column ── */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#2D7DD2] mb-5">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-blue-200">

              {/* Cell phone */}
              <li className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 text-[#2D7DD2] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href={SITE.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  Cell: {SITE.phoneDisplay}
                </a>
              </li>

              {/* Office phone */}
              <li className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 text-[#2D7DD2] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 21V5a2 2 0 012-2h6a2 2 0 012 2v16M3 21h18M13 21h6V11a2 2 0 00-2-2h-4M7 7h2m-2 4h2m-2 4h2"
                  />
                </svg>
                <a
                  href={SITE.officeHref}
                  className="hover:text-white transition-colors"
                >
                  Office: {SITE.officeDisplay}
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 text-[#2D7DD2] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href={SITE.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE.email}
                </a>
              </li>

              {/* Address */}
              <li className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 text-[#2D7DD2] flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Copyright bar ── */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-blue-300 text-sm">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          <span className="block mt-2">Website by <a href="https://apixelfromjess.com/" className="underline hover:text-white">Jesiel N. Jiménez</a></span>
        </div>
      </div>
    </footer>
  );
}
