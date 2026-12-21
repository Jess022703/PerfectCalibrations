// Services page: one entry per service, with an index in the header
import Hero from "@/components/Hero";
import { Arrow, QuoteBand } from "@/components/QuoteActions";
import type { Content } from "@/content/en";
import home from "@/app/page.module.css";
import styles from "@/app/inner.module.css";

export default function ServicesPage({ t }: { t: Content }) {
  const s = t.services;
  return (
    <div className={home.home}>
      <Hero title={s.title} lead={s.lead}>
        <nav aria-label={s.index} className={styles.index}>
          {s.list.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>{title} <Arrow /></a>
          ))}
        </nav>
      </Hero>

      <div className="site-width">
        {s.list.map(({ id, title, summary, facts }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className={styles.service}>
            <h2 id={`${id}-title`}>{title}</h2>
            <div>
              <p className={styles.summary}>{summary}</p>
              <dl className={styles.facts}>
                {facts.map(([label, detail]) => (
                  <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
                ))}
              </dl>
            </div>
          </section>
        ))}
      </div>

      <QuoteBand t={t} title={s.ctaTitle} body={s.ctaBody} />
    </div>
  );
}
