import home from "@/app/page.module.css";
import styles from "@/app/inner.module.css";

// Compact page header: same blueprint surface and ruler as the home page
export default function Hero({ title, lead, children }: {
  title: string;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={home.hero} aria-labelledby="page-title">
      <div className={`site-width ${styles.header} ${children ? styles.withAside : ""}`}>
        <div>
          <h1 id="page-title">{title}</h1>
          <p className={home.lead}>{lead}</p>
        </div>
        {children}
      </div>
      <div className={`${home.track} ${styles.ruler}`} aria-hidden="true" />
    </section>
  );
}
