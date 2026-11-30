"use client";

import { useEffect, useRef, useState } from "react";
import poster from "../../public/images/nameless/nameless-banner.png";
import styles from "./nameless-gallery.module.css";

// View each artwork directly from the original poster without changing the image.
const artworks = [
  { title: "Pencil sketch of a riverside landscape", heading: "Pencil Sketch / পেন্সিল স্কেচ", description: "Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas. Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer tortor ut diam. Dolor pretium elementum aliquet habitasse cum sed cursus quis. Nam suspendisse semper ornare ornare volutpat sed. Elit lacus mauris fermentum rhoncus ut amet tellus. Vivamus risus turpis mattis eu.", crop: "32 237 326 193" },
  { title: "Paper craft with colorful flowers", heading: "Craft / ক্রাফট", description: "Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas. Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer tortor ut diam. Dolor pretium elementum aliquet habitasse cum sed cursus quis. Nam suspendisse semper ornare ornare volutpat sed. Elit lacus mauris fermentum rhoncus ut amet tellus. Vivamus risus turpis mattis eu.", crop: "406 238 314 192" },
  { title: "Colorful oil painting", heading: "Oil Paint / তেল রং", description: "Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas. Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer tortor ut diam. Dolor pretium elementum aliquet habitasse cum sed cursus quis. Nam suspendisse semper ornare ornare volutpat sed. Elit lacus mauris fermentum rhoncus ut amet tellus. Vivamus risus turpis mattis eu.", crop: "32 484 325 190" },
  { title: "Watercolor landscape painting", heading: "Water Colour / জল রং", description: "Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas. Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer tortor ut diam. Dolor pretium elementum aliquet habitasse cum sed cursus quis. Nam suspendisse semper ornare ornare volutpat sed. Elit lacus mauris fermentum rhoncus ut amet tellus. Vivamus risus turpis mattis eu.", crop: "405 484 314 191" },
  { title: "Decorative fabric and boutique print", heading: "Boutique Print / বুটিক প্রিন্ট", description: "Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas. Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer tortor ut diam. Dolor pretium elementum aliquet habitasse cum sed cursus quis. Nam suspendisse semper ornare ornare volutpat sed. Elit lacus mauris fermentum rhoncus ut amet tellus. Vivamus risus turpis mattis eu.", crop: "32 737 325 187" },
];

export default function NamelessGallery() {
  const viewportRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    if (!selectedArtwork) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [selectedArtwork]);

  function openArtwork(artwork, trigger) {
    triggerRef.current = trigger;
    setSelectedArtwork(artwork);
    dialogRef.current.showModal();
  }

  function slide(direction) {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const step = viewport.firstElementChild.getBoundingClientRect().width
      + parseFloat(window.getComputedStyle(viewport).columnGap);
    const end = viewport.scrollWidth - viewport.clientWidth;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

    if (direction > 0 && viewport.scrollLeft >= end - 2) {
      viewport.scrollTo({ left: 0, behavior });
    } else if (direction < 0 && viewport.scrollLeft <= 2) {
      viewport.scrollTo({ left: end, behavior });
    } else {
      viewport.scrollBy({ left: direction * step, behavior });
    }
  }

  return (
    <section className={styles.section} aria-labelledby="nameless-gallery-title">
      <div className={styles.container}>
        <h2 id="nameless-gallery-title">Art School Gallery</h2>
        <div className={styles.slider} role="region" aria-roledescription="carousel" aria-label="Art school artwork">
          <button type="button" className={styles.arrow} onClick={() => slide(-1)} aria-label="Previous artwork" aria-controls="nameless-gallery-slides">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m14 7-5 5 5 5" /></svg>
          </button>
          <div
            id="nameless-gallery-slides"
            className={styles.viewport}
            ref={viewportRef}
            tabIndex={0}
            role="group"
            aria-label="Gallery images; use left and right arrow keys to slide"
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              slide(event.key === "ArrowRight" ? 1 : -1);
            }}
          >
            {artworks.map((artwork, index) => (
              <div className={styles.card} key={artwork.title} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${artworks.length}`}>
                <button type="button" className={styles.openImage} onClick={(event) => openArtwork(artwork, event.currentTarget)} aria-label={`View ${artwork.title}`} aria-haspopup="dialog">
                  <svg className={styles.artwork} viewBox={artwork.crop} preserveAspectRatio="xMidYMid slice" role="img" aria-label={artwork.title}>
                    <image href={poster.src} width={poster.width} height={poster.height} />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          <button type="button" className={styles.arrow} onClick={() => slide(1)} aria-label="Next artwork" aria-controls="nameless-gallery-slides">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m10 7 5 5-5 5" /></svg>
          </button>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="nameless-artwork-title"
        aria-describedby="nameless-artwork-description"
        onClose={() => {
          setSelectedArtwork(null);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
            dialogRef.current.close();
          }
        }}
      >
        <button type="button" className={styles.close} onClick={() => dialogRef.current.close()} aria-label="Close artwork preview">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>
        </button>
        {selectedArtwork && (
          <>
            <div className={styles.preview}>
              <svg viewBox={selectedArtwork.crop} preserveAspectRatio="xMidYMid slice" role="img" aria-label={selectedArtwork.title}>
                <image href={poster.src} width={poster.width} height={poster.height} />
              </svg>
            </div>
            <h3 id="nameless-artwork-title" className={styles.previewTitle}>{selectedArtwork.heading}</h3>
            <p id="nameless-artwork-description" className={styles.description}>{selectedArtwork.description}</p>
          </>
        )}
      </dialog>
    </section>
  );
}
