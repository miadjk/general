"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import cafeConfig, { formatPrice, getProduct } from "@/data/cafeConfig";
import SmartImage from "./ui/SmartImage";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ImageLightbox from "./ImageLightbox";

export default function FeaturedProducts() {
  const { featured } = cafeConfig;
  const [lightbox, setLightbox] = useState(null);

  const items = useMemo(
    () =>
      featured.items
        .map((f) => ({ ...getProduct(f.productId), note: f.note }))
        .filter((p) => p && p.id),
    [featured.items]
  );

  if (!items.length) return null;
  const [lead, ...rest] = items;

  const lightboxItems = items.map((p) => ({
    src: p.image,
    alt: p.name,
    title: p.name,
    caption: p.note,
    meta: formatPrice(p.price),
  }));

  return (
    <section aria-labelledby="featured-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="featured-title">
          <SectionHeading eyebrow={featured.eyebrow} title={featured.title} />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Lead feature */}
          <Reveal className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setLightbox(0)}
              aria-label={`Enlarge photo of ${lead.name}`}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[2rem] text-left"
            >
              <SmartImage
                src={lead.image}
                alt={lead.name}
                sizes="(min-width: 1024px) 45vw, 100vw"
                imgClassName="group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
              <span className="absolute left-6 top-6 font-serif text-6xl italic text-cream/90">01</span>
              <span className="absolute inset-x-6 bottom-6 text-cream sm:inset-x-8 sm:bottom-8">
                <span className="flex items-end justify-between gap-4">
                  <span className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{lead.name}</span>
                  <span className="font-serif text-2xl italic">{formatPrice(lead.price)}</span>
                </span>
                <span className="mt-3 block max-w-md text-sm leading-relaxed text-cream/80 sm:text-base">{lead.note}</span>
              </span>
            </button>
          </Reveal>

          {/* Numbered list */}
          <ol className="flex flex-col justify-center divide-y divide-ink/10 lg:col-span-6">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.id} delay={0.1 * (i + 1)} className="py-6 first:pt-0 last:pb-0">
                <motion.div whileHover="hover" className="group grid grid-cols-[7rem_1fr] items-center gap-5 sm:grid-cols-[9rem_1fr] sm:gap-7">
                  <button
                    type="button"
                    onClick={() => setLightbox(i + 1)}
                    aria-label={`Enlarge photo of ${p.name}`}
                    className={`relative aspect-square overflow-hidden ${i % 2 ? "rounded-full" : "rounded-2xl"}`}
                  >
                    <SmartImage src={p.image} alt={p.name} sizes="160px" imgClassName="group-hover:scale-110" />
                  </button>
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-sm italic text-latte">0{i + 2}</span>
                      <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{p.name}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.note}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="font-serif text-lg italic text-brown">{formatPrice(p.price)}</span>
                      <motion.span
                        variants={{ hover: { x: 4, opacity: 1 } }}
                        initial={{ opacity: 0.4 }}
                        className="text-brown"
                        aria-hidden
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>

      <ImageLightbox items={lightboxItems} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>
  );
}
