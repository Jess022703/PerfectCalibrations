// Spanish 404 page, shown for unknown addresses under /es.
import Link from "next/link";
import { SITE } from "@/lib/site";
import home from "../../page.module.css";
import styles from "../../inner.module.css";

export const metadata = { title: "Página no encontrada | Perfect Calibrations Inc." };

export default function NotFound() {
  return (
    <section className={`${home.home} ${home.hero}`} aria-labelledby="page-title">
      <div className={`site-width ${styles.header}`}>
        <h1 id="page-title">Esta página está fuera de calibración</h1>
        <p className={home.lead}>Es posible que la página se haya movido. Vuelva al inicio o llámenos al {SITE.phoneDisplay}.</p>
        <div className={home.actions}>
          <Link href="/es" className={home.quote}>Volver al inicio</Link>
          <Link href="/" lang="en" className={home.phone}>English home page</Link>
        </div>
      </div>
    </section>
  );
}
