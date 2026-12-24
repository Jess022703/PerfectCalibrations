import Image from "next/image";
import styles from "./clientLogo.module.css";

export default function ClientLogo({ name, decorative = false }: { name: string; decorative?: boolean }) {
  // The project history does not disambiguate the two historical Schering brands.
  if (name === "Schering") return <span>{name}</span>;
  const slug = name.toLowerCase().replaceAll(" ", "-");
  return (
    <Image className={styles.logo} src={`/clients/${slug}.webp`}
      alt={decorative ? "" : name} width={140} height={44} unoptimized />
  );
}
