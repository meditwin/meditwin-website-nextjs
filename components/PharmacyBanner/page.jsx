import Image from "next/image";
import pharmacyBanner from "../../public/images/pharmacy/pharmacy-banner.png";
import styles from "./pharmacy-banner.module.css";

export default function PharmacyBanner() {
  return (
    <section className={styles.banner} aria-labelledby="pharmacy-page-title">
      <Image
        src={pharmacyBanner}
        alt="Customers and staff inside the Care-n-Cure pharmacy"
        fill
        preload
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.overlay} aria-hidden="true" />
      <h1 id="pharmacy-page-title" className={styles.title}>Pharmacy</h1>
    </section>
  );
}
