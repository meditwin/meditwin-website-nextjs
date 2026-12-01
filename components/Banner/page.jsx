"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import Link from "next/link";
import Swal from "sweetalert2";
import bannerImage from "../../public/images/banner/banner3.webp";
import "./banner.css";

const bannerHeadingFont = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const bannerCards = [
  {
    title: "Pharmacy",
    description: "Convenient access to medicines at our in-house pharmacy.",
    href: "/pharmacy",
    icon: "M4 21V8h16v13M2 21h20M8 21v-6h8v6M9 3h6v5H9zM10 11h4M12 9v4M6 5h2M16 5h2",
  },
  {
    title: "Optical",
    description: "Explore prescription glasses, lenses and optical care.",
    href: "/optical",
    icon: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M3 4l3 3M18 17l3 3M3 20l3-3M18 7l3-3",
  },
  {
    title: "Chakitsha",
    description: "Checkout our new cafe.",
    href: "/chakitsha",
    icon: "M5 10h14a7 7 0 0 1-14 0zM8 21h8M12 17v4M9 3c-3 3 3 3 0 6M15 2c-3 3 3 3 0 6M19 11h2a2 2 0 0 1 0 4h-3",
  },
  {
    title: "Nameless Art School",
    description: "Explore your creativity with art and craft classes.",
    href: "/nameless",
    icon: "M3 21h18M5 21V10h14v11M3 10l9-7 9 7M9 21v-6h6v6M8 12h1M15 12h1M12 3V1h5v3h-5M2 21V14h3M22 21V14h-3",
  },
];

export default function Banner({ storyUrl }) {
  function showStoryNotice() {
    Swal.fire({
      title: "Our story",
      text: "Our clinic story video will be available soon.",
      icon: "info",
      confirmButtonText: "Got it",
      confirmButtonColor: "#003eaa",
    });
  }

  return (
    <section className="medi-banner" aria-labelledby="medi-banner-title">
      <div className="medi-banner-background" aria-hidden="true">
        <Image src={bannerImage} alt="" fill preload sizes="100vw" className="medi-banner-image" />
      </div>
      <div className="medi-banner-overlay" aria-hidden="true" />
      <div className=  "container-xxl  medi-banner-content">
        <h1 id="medi-banner-title" className={`medi-banner-title ${bannerHeadingFont.className}`}>
          <span className="medi-banner-title-line">Trusted</span>
          <span className="medi-banner-title-line medi-banner-title-highlight">Eye Care &amp; Women’s Health Care</span>
          <span className="medi-banner-title-line">in Newtown</span>
        </h1>
        <p className="medi-banner-description">
          Dr. Sayantan Ghosh (Eye Surgeon) and Dr. Arunima Haldar (Gynecologist) provide specialized medical care in Action Area I.<br />Visit our local New Town clinic for comprehensive eye care, women's health consultations, and clinical treatments.
        </p>
        <div className="d-flex justify-content-center flex-wrap medi-banner-actions">
          <Link href="/login" className="btn medi-banner-appointment">
            Book Appointment
          </Link>
          {storyUrl ? (
            <a href="#" className="btn medi-banner-story">Watch Our Story</a>
          ) : (
            <button type="button" className="btn medi-banner-story" onClick={showStoryNotice}>
              Watch Our Story
            </button>
          )}
        </div>
        <div className="medi-banner-cards">
          {bannerCards.map(({ title, description, href, icon }) => (
            <article className="medi-banner-card" key={title}>
              <svg className="medi-banner-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icon} />
              </svg>
              <h2>{title}</h2>
              <p>{description}</p>
              <Link href={href} className="medi-banner-card-link" aria-label={`View details about ${title}`}>
                View Details <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
