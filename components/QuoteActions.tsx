import Link from "next/link";
import { SITE } from "@/lib/site";
import { ROUTES } from "@/lib/i18n";
import type { Content } from "@/content/en";
import styles from "@/app/page.module.css";

export function Arrow() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 10h15m-6-6 6 6-6 6" />
    </svg>
  );
}

export function QuoteActions({ t }: { t: Content }) {
  return (
    <div className={styles.actions}>
      <Link href={ROUTES.contact[t.lang]} className={styles.quote}>{t.nav.quote} <Arrow /></Link>
      <a href={SITE.phoneHref} className={styles.phone}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3l2 6-3 2a14 14 0 0 0 6 6l2-3 6 2v3a2 2 0 0 1-2 2C10 21 3 14 3 5Z" />
        </svg>
        {SITE.phoneDisplay}
      </a>
    </div>
  );
}

// Closing band shared by the home, services and about pages
export function QuoteBand({ t, title, body }: { t: Content; title: string; body: string }) {
  return (
    <section className={styles.cta} aria-labelledby="quote-heading">
      <div className={`site-width ${styles.headingRow}`}>
        <div>
          <h2 id="quote-heading">{title}</h2>
          <p>{body}</p>
        </div>
        <QuoteActions t={t} />
      </div>
    </section>
  );
}
