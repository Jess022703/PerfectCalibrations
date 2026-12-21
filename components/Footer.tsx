import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="site-width py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr] lg:gap-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-xl font-bold tracking-tight">{SITE.name}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-blue-100">
              {SITE.tagline}. NIST-traceable calibration, equipment qualification,
              and process control support for pharmaceutical and industrial
              manufacturing — based in {SITE.location}, serving clients worldwide.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start text-sm text-blue-100">
            <h2 className="mb-2 text-base font-semibold text-white">Navigation</h2>
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={href} href={href} className="flex min-h-11 min-w-11 items-center hover:underline">
                {label}
              </Link>
            ))}
          </nav>
          <div>
            <h2 className="mb-2 font-semibold">Contact</h2>
            <address className="flex flex-col items-start text-sm not-italic text-blue-100">
              <a className="flex min-h-11 items-center hover:underline" href={SITE.phoneHref}>Cell: {SITE.phoneDisplay}</a>
              <a className="flex min-h-11 items-center hover:underline" href={SITE.officeHref}>Office: {SITE.officeDisplay}</a>
              <a className="flex min-h-11 items-center break-all hover:underline" href={SITE.emailHref}>{SITE.email}</a>
              <p className="mt-2 leading-6">{SITE.addressLine1}<br />{SITE.addressLine2}</p>
            </address>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/20 pt-5 text-sm text-blue-200">
          <p>© {new Date().getFullYear()} {SITE.name} All rights reserved.</p>
          <p>Website by <a href="https://apixelfromjess.com/" className="inline-flex min-h-11 items-center underline hover:text-white">Jesiel N. Jiménez</a></p>
        </div>
      </div>
    </footer>
  );
}
