// About page: company story, founder's career, leadership and working principles
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { QuoteBand } from "@/components/QuoteActions";
import { COUNTRIES } from "@/lib/site";
import home from "../page.module.css";
import styles from "../inner.module.css";

export const metadata: Metadata = {
  title: "About Us | Perfect Calibrations Inc.",
  description:
    "Meet Perfect Calibrations Inc., the Vega Alta, Puerto Rico company founded by Noel Jimenez that calibrates and qualifies equipment for pharmaceutical manufacturers.",
};

// From the founder's professional history (docs/Perfect Calibrations Resume 2020.pdf)
const CAREER = [
  {
    year: "1992",
    title: "SISCO (now Siemens)",
    role: "Instrumentation calibration technician",
    detail: "Six years installing and calibrating process control instruments for manufacturers across Puerto Rico.",
  },
  {
    year: "1998",
    title: "Thomas Engineering Caribe",
    role: "Technical service representative",
    detail: "Ten years leading coating system projects in the US, UK, Ireland, Indonesia, Singapore and Mexico, from installation to IQ/OQ and training.",
  },
  {
    year: "2008",
    title: "Perfect Calibrations Inc.",
    role: "Founded in Vega Alta, Puerto Rico",
    detail: "An independent calibration and process control company with its own NIST-traceable reference equipment.",
  },
  {
    year: "Today",
    title: `${COUNTRIES.length} countries and territories`,
    role: "Calibration, qualification, process control",
    detail: "Supporting Pfizer, Merck, Mylan, AstraZeneca, Patheon, Genentech and others, with 24/7 extended-shift availability.",
  },
];

const PRINCIPLES: [name: string, detail: string][] = [
  ["Precision", "Our calibrations are performed with care, competence and traceability to recognized measurement standards."],
  ["Integrity", "We are open about our methods, results and limitations. Our documentation reflects exactly what was done."],
  ["Compliance", "Every service is designed with regulatory requirements in mind, so your calibration program withstands scrutiny."],
  ["Reliability", "You schedule production and quality operations around us. We plan our work to keep them on time."],
];

export default function AboutPage() {
  return (
    <div className={home.home}>
      <Hero
        title="Built in Puerto Rico, trusted on plant floors abroad"
        lead="Perfect Calibrations was founded in Vega Alta in 2008, on a career in instrumentation and process control that began in 1992."
      />

      <section aria-labelledby="story-heading" className={`site-width ${home.split}`}>
        <h2 id="story-heading">An independent calibration company</h2>
        <div className={styles.prose}>
          <p>
            Noel Jimenez founded the company in July 2008 after more than fifteen years of hands-on
            work, first at SISCO (now Siemens) and then for a decade at Thomas Engineering, leading
            coating system installations in several countries.
          </p>
          <p>
            We operate our own calibration equipment with traceability certification to NIST, and we
            specialize in coating machines and tablet presses: installation, retrofit,
            troubleshooting, calibration, qualification and training.
          </p>
          <p>
            Accurate instruments are the foundation of quality manufacturing. When they perform
            correctly and are properly documented, plants can produce with confidence and patients
            are better protected.
          </p>
        </div>
      </section>

      <section aria-labelledby="career-heading" className={styles.career}>
        <div className={`site-width ${home.section}`}>
          <h2 id="career-heading">Three decades of measurement</h2>
          <ol className={styles.scale}>
            {CAREER.map(({ year, title, role, detail }) => (
              <li key={year}>
                <strong>{year}</strong>
                <h3>{title}</h3>
                <p className={styles.role}>{role}</p>
                <p className={styles.detail}>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="founder-heading" className={home.scope}>
        <div className={`site-width ${home.split}`}>
          <div>
            <h2 id="founder-heading">Noel Jimenez</h2>
            <p className={styles.founder}>Founder &amp; CEO</p>
          </div>
          <div>
            <p className={styles.summary}>
              Noel supports customers on site, by phone and by email, in English and Spanish, and
              travels to plants when the project requires it.
            </p>
            <dl className={styles.facts}>
              <div><dt>Tablet presses</dt><dd>Manesty training in Liverpool, UK; Manesty and Korsch training at Thomas Engineering</dd></div>
              <div><dt>Coating</dt><dd>Coating process training at Thomas Engineering and tablet coating seminars with Colorcon</dd></div>
              <div><dt>Instrumentation</dt><dd>Process control and advanced instrumentation courses</dd></div>
              <div><dt>GMP</dt><dd>Good Manufacturing Practices seminars at pharmaceutical companies</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className={`site-width ${home.split}`}>
        <h2 id="principles-heading">How we work</h2>
        <dl className={`${styles.facts} !mt-0`}>
          {PRINCIPLES.map(([name, detail]) => (
            <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </section>

      <QuoteBand title="Ready to work with us?">
        Tell us what your plant needs calibrated, installed or qualified.
      </QuoteBand>
    </div>
  );
}
