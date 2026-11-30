import Image from "next/image";
import opticalBanner from "../../public/images/optical/optical-banner.png";
import styles from "./optical-banner.module.css";

export default function OpticalBanner() {
  return (
    <section className={styles.banner} aria-labelledby="optical-page-title">
      <Image
        src={opticalBanner}
        alt="Glasses displays and seating inside the optical store"
        fill
        preload
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.overlay} aria-hidden="true" />
      <h1 id="optical-page-title" className={styles.title}>Optical</h1>
    </section>
  );
}
