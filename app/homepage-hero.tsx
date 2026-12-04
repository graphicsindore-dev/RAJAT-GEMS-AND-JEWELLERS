"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SampleImage from "@/app/components/sample-image";
import { homepageCampaigns } from "@/lib/homepage/campaigns";
import styles from "./home.module.css";

export default function HomepageHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = homepageCampaigns[activeSlide];

  const showSlide = (index: number) => {
    setActiveSlide((index + homepageCampaigns.length) % homepageCampaigns.length);
  };

  return (
    <section
      className={styles.hero + " " + styles[slide.theme]}
      aria-label="Jewellery catalogue preview"
      aria-roledescription="carousel"
    >
      <SampleImage
        key={slide.id}
        className={styles.heroImage}
        src={slide.image}
        alt="Illustrative jewellery campaign artwork, not confirmed Rajat inventory."
        objectPosition={slide.position}
        loading="eager"
      />
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.heroContent}>
        <p className={styles.heroEyebrow}>THE JEWELLERY COLLECTION</p>
        <h1>Jewellery to <i>explore.</i></h1>
        <Link href="#collection" className={styles.heroLink}>
          Browse the collection <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <span className={styles.imageNote}>Sample campaign artwork; not Rajat inventory</span>

      <div className={styles.heroControls}>
        <button type="button" aria-label="Previous sample image" onClick={() => showSlide(activeSlide - 1)}>
          <ArrowLeft size={17} aria-hidden="true" />
        </button>
        <div className={styles.heroDots} role="group" aria-label="Choose a sample image">
          {homepageCampaigns.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={"Show sample image " + (index + 1)}
              aria-pressed={activeSlide === index}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
        <button type="button" aria-label="Next sample image" onClick={() => showSlide(activeSlide + 1)}>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <span className={styles.slideStatus} aria-live="polite">
        Sample image {activeSlide + 1} of {homepageCampaigns.length}
      </span>
    </section>
  );
}
