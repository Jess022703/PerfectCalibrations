import InstrumentExplorer from "@/components/instruments/InstrumentExplorer";
import ClientLogo from "@/components/ClientLogo";
import ServiceScene from "@/components/service-scenes/ServiceScene";
import { Arrow, QuoteBand } from "@/components/QuoteActions";
import type { Content } from "@/content/en";
import home from "@/app/page.module.css";
import styles from "@/app/inner.module.css";

const coatingClients = ["Pfizer", "Merck", "Mylan", "AstraZeneca", "Patheon"];
const pressClients = ["Pfizer", "Mylan"];
const serviceClients: Record<string, string[]> = {
  "coating-machines": coatingClients,
  "maquinas-de-recubrimiento": coatingClients,
  "tablet-presses": pressClients,
  "prensas-de-tabletas": pressClients,
};

export default function ServicesPage({ t }: { t: Content }) {
  const s = t.services;
  return (
    <div className={home.home}>
      <section className={home.hero} aria-labelledby="page-title">
        <div className="site-width">
          <InstrumentExplorer lang={t.lang}>
            <h1 id="page-title">{s.title}</h1>
            <p className={home.lead}>{s.lead}</p>
          </InstrumentExplorer>
        </div>
        <div className={home.track}>
          <nav aria-label={s.index} className={`site-width ${styles.index}`}>
            {s.list.map(({ id, title }) => (
              <a key={id} href={`#${id}`}>{title} <Arrow /></a>
            ))}
          </nav>
        </div>
      </section>

      <div className="site-width">
        {s.list.map(({ id, title, summary, facts }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className={styles.service}>
            <div>
              <h2 id={`${id}-title`}>{title}</h2>
              <ServiceScene id={id} lang={t.lang} />
            </div>
            <div>
              <p className={styles.summary}>{summary}</p>
              <dl className={styles.facts}>
                {facts.map(([label, detail]) => (
                  <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
                ))}
              </dl>
              {serviceClients[id] && (
                <div className={styles.clientMarks} aria-hidden="true">
                  {serviceClients[id].map(name => <ClientLogo key={name} name={name} decorative />)}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <QuoteBand t={t} title={s.ctaTitle} body={s.ctaBody} />
    </div>
  );
}
