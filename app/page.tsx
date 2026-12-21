import Link from "next/link";
import { CLIENTS, COUNTRIES, SITE } from "@/lib/site";
import styles from "./page.module.css";

const measurements = [
  {
    name: "Pressure",
    scope: "Gauges, switches, pressure transmitters and differential pressure transmitters",
    icon: "M3 18a10 10 0 1 1 18 0H3ZM12 6v2m-6 1 1.5 1.5M18 9l-5 5m0 1a1 1 0 1 1-2 0 1 1 0 0 1 2 0",
  },
  {
    name: "Temperature",
    scope: "RTDs and thermocouples",
    icon: "M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Zm3-5v9m6-13h3m-3 4h2m-2 4h3",
  },
  {
    name: "Electrical",
    scope: "Digital multimeters, current (mA), voltage (Vdc, Vac), resistance and frequency (Hz)",
    icon: "M2 12h4l3-8 5 16 3-8h5",
  },
  {
    name: "Dimensions",
    scope: "Micrometers for measurements to 0.001 mm accuracy",
    icon: "m2 16 14-14 6 6-14 14Zm4-4 3 3m0-6 2 2m1-5 3 3",
  },
  {
    name: "Mass",
    scope: "Weight instruments and analytical balances with 0.0001 g resolution",
    icon: "M4 20 7 8h10l3 12ZM9 5a3 3 0 1 1 6 0 3 3 0 1 1-6 0Z",
  },
  {
    name: "Other parameters",
    scope: "Humidity, rotational speed (RPM) and gas instruments",
    icon: "M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Zm-3 13a3 3 0 0 0 3 3",
  },
];

const services = [
  {
    name: "Equipment qualification",
    description: "Factory and site acceptance testing (FAT/SAT), commissioning and IQ/OQ/PQ protocols, with summary reports for quality review.",
  },
  {
    name: "Coating machines",
    description: "Installation, retrofits, calibration, qualification, troubleshooting and training for Accela-Cota, Compulab and Manesty systems.",
  },
  {
    name: "Tablet presses",
    description: "Calibration, troubleshooting and operator training for Manesty, Korsch and GPM presses, including TTS2 controls.",
  },
  {
    name: "Process control",
    description: "Installation, troubleshooting and repair of electronic, pneumatic and computerized controls for production equipment.",
  },
];

function Arrow() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 10h15m-6-6 6 6-6 6" />
    </svg>
  );
}

function QuoteActions() {
  return (
    <div className={styles.actions}>
      <Link href="/contact" className={styles.quote}>Request a Quote <Arrow /></Link>
      <a href={SITE.phoneHref} className={styles.phone}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3l2 6-3 2a14 14 0 0 0 6 6l2-3 6 2v3a2 2 0 0 1-2 2C10 21 3 14 3 5Z" />
        </svg>
        {SITE.phoneDisplay}
      </a>
    </div>
  );
}

function Introduction() {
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
          <h1 id="home-title">Calibration for pharmaceutical manufacturing<span>.</span></h1>
          <p className={styles.lead}>
            From pressure gauges to tablet presses, we provide NIST-traceable
            calibration and equipment qualification. Every calibration includes a certificate.
          </p>
          <QuoteActions />
        </div>
        <div aria-hidden="true" className={styles.gauge} />
      </div>
      <div className={styles.track}>
        <ul className={`site-width ${styles.stats}`}>
          <li><strong>30+ years</strong> of experience</li>
          <li><strong>500+</strong> instruments calibrated</li>
          <li><strong>{COUNTRIES.length}</strong> countries and territories</li>
          <li><strong>24/7</strong> extended-shift support</li>
        </ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className={styles.home}>
      <Introduction />

      <div className={`site-width ${styles.clients}`}>
        <p>Clients &amp; partners</p>
        <ul>{CLIENTS.slice(0, 6).map((name) => <li key={name}>{name}</li>)}</ul>
        <a href="#project-history" className={styles.link}>View all <span className="sr-only">clients and partners</span><Arrow /></a>
      </div>

      <section className={styles.scope} aria-labelledby="instruments">
        <div className={`site-width ${styles.split}`}>
          <div>
            <h2 id="instruments">What we calibrate</h2>
            <p className={styles.body}>
              We test and adjust instruments against NIST-traceable reference
              standards and document the results for your quality team.
            </p>
            <div className={styles.documentation}>
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M4 2h11l5 5v15H4zM14 2v6h6M8 9h3m-3 4h8m-8 4h8" />
              </svg>
              <div>
                <h3>Calibration records</h3>
                <p>Each instrument comes with a certificate of calibration and supporting documentation for FDA inspections and internal audits.</p>
              </div>
            </div>
          </div>
          <dl className={styles.measurements}>
            {measurements.map(({ name, scope, icon }) => (
              <div key={name}>
                <dt>
                  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    <path d={icon} />
                  </svg>
                  {name}
                </dt>
                <dd>{scope}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`site-width ${styles.section}`} aria-labelledby="equipment">
        <div className={styles.headingRow}>
          <h2 id="equipment">Production equipment &amp; controls</h2>
          <Link href="/services" className={styles.link}>View all services <Arrow /></Link>
        </div>
        <div className={styles.equipment}>
          {services.map(({ name, description }) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <p className={styles.support}>
          <strong>cGMP-focused support</strong>
          We also help maintain calibration schedules, instrument master lists and out-of-tolerance procedures.
        </p>
      </section>

      <section id="project-history" aria-labelledby="clients" className={styles.history}>
        <div className={`site-width ${styles.split}`}>
          <div>
            <h2 id="clients">Clients &amp; partners</h2>
            <p className={styles.body}>Our team works from {SITE.location}, with on-site projects across the Americas, Europe and Asia.</p>
            <Link href="/about" className={styles.link}>About our team <Arrow /></Link>
          </div>
          <ul className={styles.directory}>
            {CLIENTS.map((name) => <li key={name}>{name}</li>)}
          </ul>
          <div className={styles.countries}>
            <h3>Where we’ve worked</h3>
            <ul>{COUNTRIES.map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="quote-heading">
        <div className={`site-width ${styles.headingRow}`}>
          <div>
            <h2 id="quote-heading">What does your plant need?</h2>
            <p>Tell us which instruments or machines you need serviced, your site location and your preferred dates.</p>
          </div>
          <QuoteActions />
        </div>
      </section>
    </div>
  );
}
