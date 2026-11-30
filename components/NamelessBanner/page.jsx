import Image from "next/image";
import namelessBanner from "../../public/images/nameless/nameless-banner.png";
import styles from "./nameless-banner.module.css";

export default function NamelessBanner() {
  return (
    <section className={styles.banner} aria-labelledby="nameless-page-title">
      <Image
        src={namelessBanner}
        alt="Nameless Art School poster featuring pencil sketch and craft classes"
        fill
        preload
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.overlay} aria-hidden="true" />
      <h1 id="nameless-page-title" className={styles.title}>Nameless Art School</h1>
    </section>
  );
}
