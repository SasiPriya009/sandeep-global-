"use client";

import Image from "next/image";
import { useState } from "react";

export default function ImageWithFallback({
  src,
  fallbackSrc,
  alt,
  sizes,
}: {
  src: string | null;
  fallbackSrc: string;
  alt: string;
  sizes: string;
}) {
  const [useFallback, setUseFallback] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const imageSrc = useFallback ? fallbackSrc : src;

  if (!imageSrc || fallbackFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-amber-900"
      />
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={/^https?:\/\//i.test(imageSrc)}
      className="object-cover"
      onError={() => {
        if (useFallback) {
          setFallbackFailed(true);
        } else {
          setUseFallback(true);
        }
      }}
    />
  );
}
