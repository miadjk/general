"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

/**
 * next/image (fill) with a shimmer skeleton while loading,
 * a soft fade-in when ready, and a graceful fallback if the file is missing.
 * The parent must be `relative` and sized (e.g. with an aspect ratio).
 */
export default function SmartImage({ src, alt, sizes, priority = false, className = "", imgClassName = "" }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-beige text-brown/60 ${className}`}>
        <ImageOff className="h-6 w-6" aria-hidden />
        <span className="text-xs tracking-wide">Photo coming soon</span>
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`object-cover transition-[opacity,transform,filter] duration-700 ease-out ${
          loaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"
        } ${imgClassName}`}
      />
    </div>
  );
}
