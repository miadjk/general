"use client";

import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { formatPrice } from "@/data/cafeConfig";
import SmartImage from "./ui/SmartImage";

export default function ProductCard({ product, categoryLabel, onOpen, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Enlarge photo of ${product.name}`}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-beige"
      >
        <SmartImage
          src={product.image}
          alt={product.name}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
          imgClassName="group-hover:scale-[1.06]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-cream/90 text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="h-4 w-4" aria-hidden />
        </span>
        {categoryLabel && (
          <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ink/70 backdrop-blur">
            {categoryLabel}
          </span>
        )}
      </button>

      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="font-display text-lg font-semibold leading-tight tracking-tight text-ink">{product.name}</h3>
        <p className="shrink-0 font-serif text-lg italic text-brown">{formatPrice(product.price)}</p>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{product.description}</p>
    </motion.article>
  );
}
