import Image from "next/image";
import namelessImage from "../../public/images/nameless/nameless-banner.png";
import styles from "./nameless-about.module.css";

export default function NamelessAbout() {
  return (
    <section className={styles.section} aria-labelledby="nameless-about-title">
      <div className={styles.container}>
        <div className={styles.photo}>
          <Image
            src={namelessImage}
            alt="Nameless Art School poster showing pencil sketches and craft classes"
            fill
            sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1199px) 46vw, 564px"
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h2 id="nameless-about-title">Nameless Art School</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas.
            Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer
            tortor ut diam. Dolor pretium elementum aliquet habitasse cum sed cursus quis. Nam
            suspendisse semper ornare ornare volutpat sed. Elit lacus mauris ferment rhoncus
            ut amet tellus. Vivamus risus turpis mattis eu.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur. Est mattis neque vestibulum maecenas.
            Malesuada tortor arcu semper arcu mi faucibus proin eget. Dictum cras elit integer
            tortor ut diam.
          </p>
        </div>
      </div>
    </section>
  );
}
