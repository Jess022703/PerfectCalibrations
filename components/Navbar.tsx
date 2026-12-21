"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const links = NAV_LINKS.map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className="flex min-h-11 min-w-11 items-center text-[0.9375rem] font-medium hover:text-steel-blue-dark aria-current:font-semibold aria-current:underline decoration-gold decoration-2 underline-offset-8"
    >
      {label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 bg-white text-navy shadow-[0_1px_0_#0f23401a]">
      <nav aria-label="Main navigation" className="site-width flex h-[4.5rem] items-center justify-between gap-2 lg:h-21">
        <Link href="/" aria-label={`${SITE.name} — Home`} className="flex min-h-11 items-center">
          <Image
            src="/logo-optimized.webp"
            alt={SITE.name}
            width={195}
            height={53}
            preload
            className="h-auto w-[clamp(7rem,36vw,10rem)] lg:w-48"
          />
        </Link>

        <div className="hidden items-center gap-6 md:flex lg:gap-10">{links}</div>
        <Link href="/contact" className="ml-auto inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-navy px-3 text-[0.8125rem] font-semibold text-white hover:bg-steel-blue-dark sm:px-5 sm:text-sm md:ml-0 lg:min-h-12">
          Request a Quote
          <svg aria-hidden="true" viewBox="0 0 20 20" className="hidden size-4 sm:block" stroke="currentColor" fill="none" strokeWidth="1.8">
            <path d="M3 10h14m-6-6 6 6-6 6" />
          </svg>
        </Link>

        <details
          key={pathname}
          className="group md:hidden"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
          }}
        >
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden" aria-label="Menu">
            <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path className="group-open:hidden" d="M2 5h20M2 12h20M2 19h20" />
              <path className="hidden group-open:block" d="M4 4l16 16M4 20 20 4" />
            </svg>
          </summary>
          <div
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-3 shadow-xl"
            onClick={(event) => {
              if (event.target instanceof Element && event.target.closest("a")) {
                event.currentTarget.closest("details")!.open = false;
              }
            }}
          >
            {links}
            <a href={SITE.phoneHref} className="flex min-h-11 items-center font-semibold text-steel-blue-dark">
              {SITE.phoneDisplay}
            </a>
          </div>
        </details>
      </nav>
    </header>
  );
}
