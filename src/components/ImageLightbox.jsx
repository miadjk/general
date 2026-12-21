"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/**
 * Accessible image lightbox.
 * items: [{ src, alt, title?, caption?, meta? }]
 * index: number | null (null = closed)
 * variant: "editorial" | "scrapbook" — controls caption styling
 */
export default function ImageLightbox({ items, index, onClose, onChange, variant = "editorial" }) {
  const open = index !== null && index !== undefined && items[index];
  const closeRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [dir, setDir] = useState(0);

  useEffect(() => setMounted(true), []);
  useEffect(() => setLoaded(false), [index]);

  const go = useCallback(
    (step) => {
      if (!items.length) return;
      setDir(step);
      onChange((index + step + items.length) % items.length);
    },
    [index, items.length, onChange]
  );

  const isOpen = Boolean(open);

  // Focus + scroll lock for the lifetime of the open dialog
  useEffect(() => {
    if (!isOpen) return;
    const prevFocus = document.activeElement;
    const t = setTimeout(() => closeRef.current?.focus(), 30);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, go, onClose]);

  if (!mounted) return null;
  const item = open ? items[index] : null;
  const multiple = items.length > 1;

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.title || item.alt}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream transition hover:rotate-90 hover:bg-cream/20"
          >
            <X className="h-5 w-5" />
          </button>

          {multiple && (
            <>
              <NavButton side="left" onClick={(e) => (e.stopPropagation(), go(-1))} />
              <NavButton side="right" onClick={(e) => (e.stopPropagation(), go(1))} />
            </>
          )}

          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -40, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`flex max-h-full w-full max-w-4xl flex-col ${
                variant === "scrapbook" ? "rotate-[-1deg] bg-paper p-3 pb-4 shadow-2xl sm:p-4 sm:pb-5" : ""
              }`}
            >
              <div className="relative h-[62vh] w-full overflow-hidden rounded-sm sm:h-[70vh]">
                {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 900px, 100vw"
                  onLoad={() => setLoaded(true)}
                  className={`object-contain transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${
                    variant === "scrapbook" ? "object-cover" : ""
                  }`}
                />
              </div>
              <figcaption
                className={`mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 ${
                  variant === "scrapbook" ? "px-1 font-hand text-2xl text-ink/80" : "text-cream"
                }`}
              >
                <span>
                  {item.title && <span className="font-display text-xl font-semibold">{item.title}</span>}
                  {item.caption && (
                    <span className={variant === "scrapbook" ? "" : "ml-0 block text-sm text-cream/70 sm:ml-3 sm:inline"}>
                      {item.caption}
                    </span>
                  )}
                </span>
                <span className="flex items-baseline gap-4">
                  {item.meta && <span className="font-serif text-lg italic">{item.meta}</span>}
                  {multiple && (
                    <span className={`text-xs tracking-widest ${variant === "scrapbook" ? "font-sans text-ink/40" : "text-cream/50"}`}>
                      {index + 1} / {items.length}
                    </span>
                  )}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function NavButton({ side, onClick }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={`absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/25 ${
        side === "left" ? "left-2 sm:left-6" : "right-2 sm:right-6"
      }`}
    >
      <Icon className="h-6 w-6" />
    </button>
  );
}
