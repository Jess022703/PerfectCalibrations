import Link from "next/link";
import ClientLogo from "@/components/ClientLogo";
import PressureGauge from "@/components/gauge/PressureGauge";
import { Arrow, QuoteActions, QuoteBand } from "@/components/QuoteActions";
import { CLIENTS, SITE } from "@/lib/site";
import { ROUTES } from "@/lib/i18n";
import type { Content } from "@/content/en";
import styles from "@/app/page.module.css";

const measurementIcons = [
  ["pressure", "M3 18a10 10 0 1 1 18 0H3ZM12 6v2m-6 1 1.5 1.5M18 9l-5 5m0 1a1 1 0 1 1-2 0 1 1 0 0 1 2 0"],
  ["temperature", "M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Zm3-5v9m6-13h3m-3 4h2m-2 4h3"],
  ["electrical", "M2 12h4l3-8 5 16 3-8h5"],
  ["dimensions", "m2 16 14-14 6 6-14 14Zm4-4 3 3m0-6 2 2m1-5 3 3"],
  ["mass", "M4 20 7 8h10l3 12ZM9 5a3 3 0 1 1 6 0 3 3 0 1 1-6 0Z"],
  ["other", "M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Zm-3 13a3 3 0 0 0 3 3"],
] as const;

function Introduction({ t }: { t: Content }) {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`site-width ${styles.intro}`}>
        <div className={styles.copy}>
          <p className={styles.location}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            {SITE.location}
          </p>
          <h1 id="home-title">{t.home.title}<span>.</span></h1>
          <p className={styles.lead}>{t.home.lead}</p>
          <QuoteActions t={t} />
        </div>
        <PressureGauge lang={t.lang} />
      </div>
      <div className={styles.track}>
        <ul className={`site-width ${styles.stats}`}>
          {t.home.stats.map(([value, label]) => <li key={value}><strong>{value}</strong> {label}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage({ t }: { t: Content }) {
  const h = t.home;
  return (
    <div className={styles.home}>
      <Introduction t={t} />

      <div className={`site-width ${styles.clients}`}>
        <p>{h.clients}</p>
        <ul>{CLIENTS.slice(0, 6).map((name) => <li key={name}><ClientLogo name={name} /></li>)}</ul>
        <a href="#project-history" className={styles.link}>{h.viewAll} <span className="sr-only">{h.viewAllContext}</span><Arrow /></a>
      </div>

      <section className={styles.scope} aria-labelledby="instruments">
        <div className={`site-width ${styles.split}`}>
          <div>
            <h2 id="instruments">{h.calibrate}</h2>
            <p className={styles.body}>{h.calibrateBody}</p>
            <div className={styles.documentation}>
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M4 2h11l5 5v15H4zM14 2v6h6M8 9h3m-3 4h8m-8 4h8" />
              </svg>
              <div>
                <h3>{h.records}</h3>
                <p>{h.recordsBody}</p>
              </div>
            </div>
          </div>
          <dl className={styles.measurements}>
            {measurementIcons.map(([key, icon]) => (
              <div key={key}>
                <dt>
                  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    <path d={icon} />
                  </svg>
                  {h.measurements[key][0]}
                </dt>
                <dd>{h.measurements[key][1]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`site-width ${styles.section}`} aria-labelledby="equipment">
        <div className={styles.headingRow}>
          <h2 id="equipment">{h.equipment}</h2>
          <Link href={ROUTES.services[t.lang]} className={styles.link}>{h.viewServices} <Arrow /></Link>
        </div>
        <div className={styles.equipment}>
          {h.services.map(([name, description]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <p className={styles.support}>
          <strong>{h.support}</strong>
          {h.supportBody}
        </p>
      </section>

      <section id="project-history" aria-labelledby="clients" className={styles.history}>
        <div className={`site-width ${styles.split}`}>
          <div>
            <h2 id="clients">{h.clients}</h2>
            <p className={styles.body}>{h.history}</p>
            <Link href={ROUTES.about[t.lang]} className={styles.link}>{h.aboutTeam} <Arrow /></Link>
          </div>
          <ul className={styles.directory}>
            {CLIENTS.map((name) => <li key={name}><ClientLogo name={name} /></li>)}
          </ul>
          <div className={styles.countries}>
            <h3>{h.worked}</h3>
            <ul>{t.countries.map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
        </div>
      </section>

      <QuoteBand t={t} title={h.ctaTitle} body={h.ctaBody} />
    </div>
  );
}
