import Link from "next/link";
import { SITE } from "@/lib/site";
import { PAGES, ROUTES } from "@/lib/i18n";
import type { Content } from "@/content/en";

export default function Footer({ t }: { t: Content }) {
  const f = t.footer;
  return (
    <footer className="bg-navy-deep text-white">
      <div className="site-width py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr] lg:gap-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-xl font-bold tracking-tight">{SITE.name}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-blue-100">
              {f.description}
            </p>
          </div>
          <nav aria-label={t.nav.footer} className="flex flex-col items-start text-sm text-blue-100">
            <h2 className="mb-2 text-base font-semibold text-white">{f.navigation}</h2>
            {PAGES.map((page) => (
              <Link key={page} href={ROUTES[page][t.lang]} className="flex min-h-11 min-w-11 items-center hover:underline">
                {t.nav[page]}
              </Link>
            ))}
          </nav>
          <div>
            <h2 className="mb-2 font-semibold">{f.contact}</h2>
            <address className="flex flex-col items-start text-sm not-italic text-blue-100">
              <a className="flex min-h-11 items-center hover:underline" href={SITE.phoneHref}>{f.cell}: {SITE.phoneDisplay}</a>
              <a className="flex min-h-11 items-center hover:underline" href={SITE.officeHref}>{f.office}: {SITE.officeDisplay}</a>
              <a className="flex min-h-11 items-center break-all hover:underline" href={SITE.emailHref}>{SITE.email}</a>
              <p className="mt-2 leading-6">{SITE.addressLine1}<br />{SITE.addressLine2}</p>
            </address>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/20 pt-5 text-sm text-blue-200">
          <p>© {new Date().getFullYear()} {SITE.name} {f.rights}</p>
          <p>{f.credit} <a href="https://apixelfromjess.com/" className="inline-flex min-h-11 items-center underline hover:text-white">Jesiel N. Jiménez</a></p>
        </div>
      </div>
    </footer>
  );
}
