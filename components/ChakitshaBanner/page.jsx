import Image from "next/image";
import chakitshaBanner from "../../public/images/chakitsha/chakitsha-banner.png";
import styles from "./chakitsha-banner.module.css";

export default function ChakitshaBanner() {
  return (
    <section className={styles.banner} aria-labelledby="chakitsha-page-title">
      <Image
        src={chakitshaBanner}
        alt="Chakitsha Clinic + Cafe with tea, snacks and home delivery"
        fill
        preload
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.overlay} aria-hidden="true" />
      <h1 id="chakitsha-page-title" className={styles.title}>Chakitsha</h1>
    </section>
  );
}
