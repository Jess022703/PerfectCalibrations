"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SITE } from "@/lib/site";
import { PAGES, ROUTES, type Lang } from "@/lib/i18n";
import type { Content } from "@/content/en";

export default function Navbar({ lang, nav }: { lang: Lang; nav: Content["nav"] }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) {
        menu.current.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  const other: Lang = lang === "en" ? "es" : "en";
  const current = PAGES.find((page) => ROUTES[page][lang] === pathname) ?? "home";
  const contact = ROUTES.contact[lang];
  // Goes to the same page in the other language
  const languageLink = (
    <Link
      href={ROUTES[current][other]}
      lang={other}
      hrefLang={other}
      className="flex min-h-11 min-w-11 items-center gap-1.5 text-[0.9375rem] font-medium text-steel-blue-dark hover:underline underline-offset-8"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[1.125rem]" stroke="currentColor" fill="none" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19M12 2.5c3 3 4 6 4 9.5s-1 6.5-4 9.5c-3-3-4-6-4-9.5s1-6.5 4-9.5Z" />
      </svg>
      {other === "es" ? "Español" : "English"}
    </Link>
  );
  const links = PAGES.map((page) => ({ label: nav[page], href: ROUTES[page][lang] })).map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className="flex min-h-11 min-w-11 items-center text-[0.9375rem] font-medium hover:text-steel-blue-dark aria-[current=page]:font-semibold aria-[current=page]:underline decoration-gold decoration-2 underline-offset-8"
    >
      {label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 bg-white text-navy shadow-[0_1px_0_#0f23401a]">
      <nav aria-label={nav.main} className="site-width flex h-[4.5rem] items-center justify-between gap-2 lg:h-21">
        <Link href={ROUTES.home[lang]} aria-label={`${SITE.name} — ${nav.home}`} className="flex min-h-11 min-w-0 items-center">
          <Image
            src={SITE.logo}
            alt={SITE.name}
            width={1100}
            height={300}
            preload
            unoptimized
            className="h-auto w-[min(46vw,11rem)] lg:w-48"
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-10">{links}{languageLink}</div>
        <Link href={contact} className="ml-auto inline-flex min-h-11 shrink-0 items-center justify-center gap-3 rounded-lg bg-navy px-3 text-[0.8125rem] font-semibold text-white hover:bg-steel-blue-dark sm:px-5 sm:text-sm lg:ml-0 lg:min-h-12">
          <span className="max-[410px]:hidden">{nav.quote}</span>
          <span className="min-[410px]:hidden">{lang === "es" ? "Cotizar" : "Get a quote"}</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="hidden size-4 sm:block" stroke="currentColor" fill="none" strokeWidth="1.8">
            <path d="M3 10h14m-6-6 6 6-6 6" />
          </svg>
        </Link>

        <details
          key={pathname}
          ref={menu}
          className="group lg:hidden"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              event.currentTarget.open = false;
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
          onBlur={(event) => {
            // WebKit can blur the summary with no focus target before a link receives its tap.
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
              event.currentTarget.open = false;
            }
          }}
        >
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden" aria-label={nav.menu}>
            <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path className="group-open:hidden" d="M2 5h20M2 12h20M2 19h20" />
              <path className="hidden group-open:block" d="M4 4l16 16M4 20 20 4" />
            </svg>
          </summary>
          <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-3 shadow-xl">
            {links}
            {languageLink}
            <a href={SITE.phoneHref} className="flex min-h-11 items-center font-semibold text-steel-blue-dark">
              {SITE.phoneDisplay}
            </a>
          </div>
        </details>
      </nav>
    </header>
  );
}
