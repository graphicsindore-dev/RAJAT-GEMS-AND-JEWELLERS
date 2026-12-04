"use client";

import { useState } from "react";
import styles from "./sample-image.module.css";

type SampleImageProps = {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: "eager" | "lazy";
  ariaHidden?: boolean;
};

export default function SampleImage({
  src,
  alt,
  className,
  objectPosition = "center",
  loading = "lazy",
  ariaHidden = false,
}: SampleImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={[styles.frame, className].filter(Boolean).join(" ")} aria-hidden={ariaHidden || undefined}>
      {failed ? (
        <div className={styles.fallback} role="img" aria-label={alt + " Image unavailable; replacement pending."}>
          <span>Image pending</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          style={{ objectPosition }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
