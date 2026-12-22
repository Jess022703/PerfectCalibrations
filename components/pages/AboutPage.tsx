// About page: company story, founder's career, leadership and working principles
import Hero from "@/components/Hero";
import { QuoteBand } from "@/components/QuoteActions";
import type { Content } from "@/content/en";
import home from "@/app/page.module.css";
import styles from "@/app/inner.module.css";

export default function AboutPage({ t }: { t: Content }) {
  const a = t.about;
  return (
    <div className={home.home}>
      <Hero title={a.title} lead={a.lead} />

      <section aria-labelledby="story-heading" className={`site-width ${home.split}`}>
        <h2 id="story-heading">{a.storyTitle}</h2>
        <div className={styles.prose}>
          {a.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section aria-labelledby="career-heading" className={styles.career}>
        <div className={`site-width ${home.section}`}>
          <h2 id="career-heading">{a.careerTitle}</h2>
          <ol className={styles.scale}>
            {a.career.map(({ year, title, role, detail }) => (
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
            <h2 id="founder-heading">Noel Jiménez</h2>
            <p className={styles.founder}>{a.founderRole}</p>
          </div>
          <div>
            <p className={styles.summary}>{a.founderSummary}</p>
            <dl className={styles.facts}>
              {a.training.map(([name, detail]) => (
                <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className={`site-width ${home.split}`}>
        <h2 id="principles-heading">{a.principlesTitle}</h2>
        <dl className={`${styles.facts} !mt-0`}>
          {a.principles.map(([name, detail]) => (
            <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </section>

      <QuoteBand t={t} title={a.ctaTitle} body={a.ctaBody} />
    </div>
  );
}
