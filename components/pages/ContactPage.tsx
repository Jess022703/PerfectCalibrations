// Contact page: quote form alongside company contact details
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";
import type { Content } from "@/content/en";
import home from "@/app/page.module.css";
import styles from "@/app/inner.module.css";

export default function ContactPage({ t }: { t: Content }) {
  const c = t.contact;
  return (
    <div className={home.home}>
      <Hero title={c.title} lead={c.lead} />

      <div className={`site-width ${styles.contact}`}>
        <section aria-labelledby="form-heading">
          <h2 id="form-heading">{c.formTitle}</h2>
          <p className={styles.summary}>{c.response}</p>
          <ContactForm t={t.form} />
        </section>

        <section aria-labelledby="direct-heading">
          <h2 id="direct-heading">{c.directTitle}</h2>
          <dl className={styles.details}>
            <div><dt>{c.cell}</dt><dd><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></dd></div>
            <div><dt>{c.office}</dt><dd><a href={SITE.officeHref}>{SITE.officeDisplay}</a></dd></div>
            <div><dt>{c.email}</dt><dd><a href={SITE.emailHref}>{SITE.email}</a></dd></div>
            <div><dt>{c.address}</dt><dd>{SITE.addressLine1}<br />{SITE.addressLine2}</dd></div>
          </dl>
          <p className={styles.response}>{c.urgent}</p>
        </section>
      </div>
    </div>
  );
}
