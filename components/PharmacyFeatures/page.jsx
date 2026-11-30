import styles from "./pharmacy-features.module.css";

const features = [
  {
    title: "Genuine Medicines",
    description: "Our branches are open 365 days, ensuring that whenever you need us, we're here to provide genuine medicines with the best discounts.",
    icon: "M4 13 13 4a5 5 0 0 1 7 7l-9 9a5 5 0 0 1-7-7ZM8 9l7 7M19 17h8a5 5 0 0 1 0 10h-8a5 5 0 0 1 0-10ZM23 17v10",
  },
  {
    title: "Upto 25% Discount",
    description: "With a customer base exceeding 12,000 daily we are motivated to continue delivering the best medicines and healthcare supplies at a great discount.",
    icon: "m16 2 4 3 5-1 1 5 4 3-3 4 1 5-5 1-3 4-4-3-5 1-1-5-4-3 3-4-1-5 5-1ZM11 21l10-10M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM20 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  },
  {
    title: "Free Home Delivery",
    description: "For your convenience, we offer free home delivery services, bringing your essential healthcare needs right to your doorstep.",
    icon: "M2 8h18v16H2ZM20 14h5l5 6v4H20M21 17h4l3 4h-7ZM5 24a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM22 24a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM7 5h8M9 2h4",
    label: "FREE",
  },
  {
    title: "Sample Collection",
    description: "Our team of experienced pharmacists is always ready to assist you with expert advice and blood sample collection from your doorstep.",
    icon: "M3 3h8v4H3ZM5 7v16a2 2 0 0 0 4 0V7M5 13h4M13 3h8v4h-8ZM15 7v16a2 2 0 0 0 4 0V7M15 16h4M23 3h6v4h-6ZM24 7v16a2 2 0 0 0 4 0V7M24 12h4M2 29h28M3 9v20M29 9v20M2 9h28",
  },
  {
    title: "Doctor’s Appointment",
    description: "We provide comprehensive healthcare solution from doctor's appointment to taking medicine delivery at the easy of your convenience.",
    icon: "M20 27H4V6h23v12M4 12h23M9 3v6M22 3v6M8 16h3v3H8ZM15 16h3v3h-3ZM8 22h3v3H8ZM24 19a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM24 22v3l2 1",
  },
];

export default function PharmacyFeatures() {
  return (
    <section className={styles.section} aria-labelledby="pharmacy-features-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="pharmacy-features-title">Our Pharmacy Features</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur. Lacinia urna at in sed a nullam amet.
            Quisque morbi elit nisl blandit morbi tristique felis aliquet. Rhoncus consectetur
            pulvinar arcu pellentesque ac congue tincidunt congue.
          </p>
        </header>
        <div className={styles.cards}>
          {features.map(({ title, description, icon, label }) => (
            <article className={styles.card} key={title}>
              <svg className={styles.icon} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icon} />
                {label && <text x="4" y="18" fill="currentColor" stroke="none" fontSize="5.5" fontWeight="600">{label}</text>}
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
