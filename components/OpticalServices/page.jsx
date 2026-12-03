"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import glassesImage from "../../public/images/testing/spectacle.png";
import contactLensImage from "../../public/images/testing/Contact_lense.webp";
import uvEyewearImage from "../../public/images/testing/uv-glass.jpg";
import styles from "./optical-services.module.css";

const services = [
  {
    slug: "prescription-glasses-and-exams",
    tab: "Prescription Glasses",
    title: "Prescription Glasses & Exams",
    description: "Dr. Ghosh tests your vision using a digital phoropter. We measure the exact curve of your eye and your reading distance. You pick a frame from our shop downstairs. We cut the prescription lenses and fit them into your chosen frames before you leave.",
    image: glassesImage,
    imageAlt: "Prescription spectacles and frames",
    benefits: [
      "Corrects nearsightedness and farsightedness.",
      "Fixes blurred vision from severe astigmatism.",
      "Stops daily headaches from harsh screen glare.",
      "Offers a large selection of durable frames.",
      "Saves you a trip to an outside glasses store.",
    ],
  },
  {
    slug: "contact-lens-fitting",
    tab: "Contact Lens Fitting",
    title: "Contact Lens Fitting",
    description: "We measure your cornea using a keratometer to find the exact base curve. Dr. Ghosh checks your tear film to prevent severe dry eyes. We place trial lenses on your eyes to check the fit. We then teach you how to insert and remove them safely.",
    image: contactLensImage,
    imageAlt: "Contact lenses for daily wear",
    benefits: [
      "Measures your exact eye curve for a safe fit.",
      "Checks your tear film to stop severe dryness.",
      "Finds the right daily or monthly disposable brand.",
      "Teaches you safe ways to insert and remove contacts.",
      "Prevents painful cornea scratches and hidden eye infections.",
    ],
  },
  {
    slug: "polarized-uv-eyewear",
    tab: "Polarized UV Eyewear",
    title: "Polarized UV Eyewear",
    description: "We check your daily outdoor habits and light sensitivity. You try on different frames in our optical store. We test the lenses to confirm they block complete UV radiation. We can also add your exact vision prescription directly into the tinted sunglass lenses.",
    image: uvEyewearImage,
    imageAlt: "UV protective sunglasses",
    benefits: [
      "Blocks dangerous UV rays from hitting your retina.",
      "Cuts severe glare while you drive a car.",
      "Prevents early cataracts caused by direct sun exposure.",
      "Fits your exact vision prescription into the dark lenses.",
      "Protects the skin around your eyes from burning.",
    ],
  },
];

export default function OpticalServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  function handleTabKeyDown(event, index) {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % services.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + services.length) % services.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = services.length - 1;
    else return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section className={styles.section} aria-labelledby="optical-services-title">
      <div className={styles.container}>
        <h2 id="optical-services-title" className={styles.heading}>Our Services or Products</h2>
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Optical services">
          {services.map((service, index) => (
            <button
              key={service.slug}
              id={`optical-tab-${service.slug}`}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls={`optical-panel-${service.slug}`}
              tabIndex={activeIndex === index ? 0 : -1}
              className={`${styles.tab}${activeIndex === index ? ` ${styles.activeTab}` : ""}`}
              ref={(node) => { tabRefs.current[index] = node; }}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {service.tab}
            </button>
          ))}
          </div>
          <a href="/files/CRP%202026.pdf" download="CRP 2026.pdf" className={styles.download}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
            </svg>
            Download PDF
          </a>
        </div>
        {services.map((service, index) => (
          <div
            key={service.slug}
            id={`optical-panel-${service.slug}`}
            role="tabpanel"
            aria-labelledby={`optical-tab-${service.slug}`}
            hidden={activeIndex !== index}
            tabIndex={0}
            className={styles.panel}
          >
            <div className={styles.photo}>
              <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1199px) 55vw, 660px" className={styles.image} />
            </div>
            <div className={styles.content}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className={styles.benefits}>
                {service.benefits.map((benefit) => (
                  <li key={benefit}>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                      <path d="M13.5 7.3A5.5 5.5 0 1 1 10 2.9" />
                      <path d="m5 7.5 2.5 2.5L14 3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className={styles.learnMore} aria-label={`Learn more about ${service.title}`}>Learn More</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
