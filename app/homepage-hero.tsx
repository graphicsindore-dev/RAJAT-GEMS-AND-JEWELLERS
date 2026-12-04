"use client";

import { useEffect, useState } from "react";
import SampleImage from "@/app/components/sample-image";
import { homepageCampaigns } from "@/lib/homepage/campaigns";
import styles from "./home.module.css";

export default function HomepageHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveSlide((current) => (current + 1) % homepageCampaigns.length);
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <section
      className={styles.hero}
      aria-label="Sample jewellery campaign photography"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {homepageCampaigns.map((slide, index) => (
        <SampleImage
          key={slide.id}
          className={index === activeSlide ? styles.heroSlideActive : styles.heroSlide}
          src={slide.image}
          alt={slide.alt}
          objectPosition={slide.position}
          loading={index === 0 ? "eager" : "lazy"}
          ariaHidden={index !== activeSlide}
        />
      ))}
      <div className={styles.heroIndicators} role="group" aria-label="Choose a campaign image">
        {homepageCampaigns.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={"Show campaign image " + (index + 1)}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}
