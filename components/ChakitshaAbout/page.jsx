import Image from "next/image";
import Link from "next/link";
import cafeImage from "../../public/images/chakitsha/chakitsha-banner.png";
import styles from "./chakitsha-about.module.css";

export default function ChakitshaAbout() {
  return (
    <section className={styles.section} aria-labelledby="chakitsha-about-title">
      <div className={styles.container}>
        <Image
          src={cafeImage}
          alt="Chakitsha Clinic + Cafe menu with tea, snacks, combo meals and home delivery details"
          sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1199px) 40vw, 466px"
          className={styles.image}
        />
        <div className={styles.content}>
          <h2 id="chakitsha-about-title">চিকিৎসা Clinic + Cafe – The Tea Café by Doctors!☕🍜</h2>
          <p>
            Enjoy delicious tea, rolls, chowmein, snacks and special combo meals at affordable prices.
            We offer home delivery for regular lunch and dinner, along with bulk orders for birthdays,
            anniversaries and other events. Explore our Care-n-Cure Wellness services—all under one roof!
          </p>
          <address className={styles.details}>
            <span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <path d="M12 6c0 3-4 7-4 7S4 9 4 6a4 4 0 1 1 8 0Z" />
                <circle cx="8" cy="6" r="1.3" />
                <path d="M4 14h8" />
              </svg>
              DE-143, BE Block, Street No. 336, Newtown
            </span>
            <a href="tel:+918240773644">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m3 2 3 3-2 2c1 2 3 4 5 5l2-2 3 3-2 2C6 15 1 10 1 4l2-2Z" />
              </svg>
              +91 82407 73644
            </a>
          </address>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.contact}>Get In Touch With Us</Link>
            <a href="/files/Chakitsha_Swiggy_Menu.pdf" download="Chakitsha_Swiggy_Menu.pdf" className={`${styles.contact} ${styles.download}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
              </svg>
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
