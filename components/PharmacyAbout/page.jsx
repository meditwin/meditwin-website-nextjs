import Image from "next/image";
import Link from "next/link";
import pharmacyImage from "../../public/images/pharmacy/side-img.png";
import styles from "./pharmacy-about.module.css";

const benefits = [
  "Genuine Medicines",
  "Best Discounts",
  "Blood Pressure Checks",
  "Weight Assessments",
];

export default function PharmacyAbout() {
  return (
    <section className={styles.section} aria-labelledby="pharmacy-about-title">
      <div className={styles.container}>
        <div className={styles.copy}>
          <h2 id="pharmacy-about-title">We’re the Largest Retail Pharmacy Chain in Kolkata</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas.
            Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer
            tortor ut diam. Dolor pretium elementum aliquet habitasse cum sed cursus quis. Nam
            suspendisse semper ornare ornare volutpat sed. Elit lacus mauris ferment rhoncus
            ut amet tellus. Vivamus risus turpis mattis eu.
          </p>
          <ul className={styles.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <circle cx="8" cy="8" r="6" />
                  <path d="m5 8 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {benefit}
              </li>
            ))}
          </ul>
          <Link href="/contact" className={styles.contact}>Contact Us</Link>
        </div>
        <div className={styles.photo}>
          <Image
            src={pharmacyImage}
            alt="Pharmacy staff working beside shelves of medicines"
            fill
            sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1199px) 46vw, 564px"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
