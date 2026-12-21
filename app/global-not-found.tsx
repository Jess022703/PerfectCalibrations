// 404 page. It serves both languages, since the address alone doesn't say which one was meant.
import Link from "next/link";
import SiteDocument, { siteMetadata } from "@/components/SiteDocument";
import { en } from "@/content/en";
import { SITE } from "@/lib/site";
import home from "./page.module.css";
import styles from "./inner.module.css";

export const metadata = {
  ...siteMetadata("en_US"),
  title: "Page not found | Perfect Calibrations Inc.",
};

export default function GlobalNotFound() {
  return (
    <SiteDocument t={en}>
      <section className={`${home.home} ${home.hero}`} aria-labelledby="page-title">
        <div className={`site-width ${styles.header}`}>
          <h1 id="page-title">This page is out of calibration</h1>
          <p className={home.lead}>The page may have moved. Go back to the home page or call us at {SITE.phoneDisplay}.</p>
          <p lang="es" className={`${home.lead} mt-3`}>Es posible que la página se haya movido. Vuelva al inicio o llámenos al {SITE.phoneDisplay}.</p>
          <div className={home.actions}>
            <Link href="/" className={home.quote}>Back to home</Link>
            <Link href="/es" lang="es" className={home.phone}>Ir al inicio en español</Link>
          </div>
        </div>
      </section>
    </SiteDocument>
  );
}
