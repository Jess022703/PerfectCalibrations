// Any unknown address under /es shows the Spanish 404 page.
import { notFound } from "next/navigation";

export default function Missing() {
  notFound();
}
