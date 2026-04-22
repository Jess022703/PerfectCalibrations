// Footer — dark navy footer with logo, description, navigation links, and contact info.
// Rendered as a server component (no client-side interactivity needed).
import Link from "next/link";
import Image from "next/image";

// Footer navigation links (mirrors the Navbar)
const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E3A5F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ── Branding column ── */}
          <div>
            {/* Logo inverted to white via CSS filter */}
            <Image
              src="/logo.svg"
              alt="Perfect Calibrations Inc."
              width={210}
              height={53}
              className="brightness-0 invert mb-4"
            />
            <p className="text-blue-200 text-sm leading-relaxed">
              Precision instrument calibration and cGMP compliance services for
              Puerto Rico&apos;s pharmaceutical and industrial manufacturing sectors.
            </p>
          </div>

          {/* ── Navigation column ── */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#2D7DD2] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map(({ label, href }) => (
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

              {/* Phone */}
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
                  href="tel:+17874865328"
                  className="hover:text-white transition-colors"
                >
                  (787) 486-5328
                </a>
              </li>

              {/* Location */}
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
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Puerto Rico</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Copyright bar ── */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-blue-300 text-sm">
          © 2025 Perfect Calibrations Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
