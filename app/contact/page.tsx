// Contact page: quote form alongside company contact details
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";
import home from "../page.module.css";
import styles from "../inner.module.css";

export const metadata: Metadata = {
  title: "Contact & Quotes | Perfect Calibrations Inc.",
  description:
    "Request a quote for instrument calibration or equipment qualification. Call (787) 486-3112 or send us a message from Vega Alta, Puerto Rico.",
};

export default function ContactPage() {
  return (
    <div className={home.home}>
      <Hero
        title="Request a quote"
        lead="Tell us which instruments or machines you need serviced, your site location and your preferred dates."
      />

      <div className={`site-width ${styles.contact}`}>
        <section aria-labelledby="form-heading">
          <h2 id="form-heading">Send us the details</h2>
          <p className={styles.summary}>We aim to respond within one business day.</p>
          <ContactForm />
        </section>

        <section aria-labelledby="direct-heading">
          <h2 id="direct-heading">Contact us directly</h2>
          <dl className={styles.details}>
            <div><dt>Cell</dt><dd><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></dd></div>
            <div><dt>Office</dt><dd><a href={SITE.officeHref}>{SITE.officeDisplay}</a></dd></div>
            <div><dt>Email</dt><dd><a href={SITE.emailHref}>{SITE.email}</a></dd></div>
            <div><dt>Address</dt><dd>{SITE.addressLine1}<br />{SITE.addressLine2}</dd></div>
          </dl>
          <p className={styles.response}>
            For urgent calibration or compliance needs, please call. We answer in English and Spanish.
          </p>
        </section>
      </div>
    </div>
  );
}
