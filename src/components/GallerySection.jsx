"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import cafeConfig from "@/data/cafeConfig";
import SmartImage from "./ui/SmartImage";
import Reveal from "./ui/Reveal";
import ImageLightbox from "./ImageLightbox";

/*
 * Scrapbook layout recipe for large screens (12-col grid). Cycles if there are
 * more photos than recipes, so any number of gallery images works.
 */
const RECIPES = [
  { span: "lg:col-span-4", aspect: "aspect-[4/5]", rot: -3, shift: "lg:mt-0", tape: "top" },
  { span: "lg:col-span-3", aspect: "aspect-square", rot: 2.5, shift: "lg:mt-20", tape: "corner" },
  { span: "lg:col-span-5", aspect: "aspect-[5/4]", rot: -1.5, shift: "lg:mt-6", tape: "top-alt" },
  { span: "lg:col-span-3", aspect: "aspect-[4/5]", rot: 3, shift: "lg:-mt-4", tape: "corner" },
  { span: "lg:col-span-5", aspect: "aspect-[5/4]", rot: -2, shift: "lg:mt-10", tape: "top" },
  { span: "lg:col-span-4", aspect: "aspect-square", rot: 1.5, shift: "lg:-mt-2", tape: "top-alt" },
  { span: "lg:col-span-4", aspect: "aspect-square", rot: -2.5, shift: "lg:mt-4", tape: "corner" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]", rot: 2, shift: "lg:mt-14", tape: "top" },
  { span: "lg:col-span-4", aspect: "aspect-[5/4]", rot: -1, shift: "lg:mt-0", tape: "top-alt" },
  { span: "lg:col-span-5 lg:col-start-4", aspect: "aspect-[5/4]", rot: 1.5, shift: "lg:mt-6", tape: "corner" },
];

function useIsDesktop() {
  const [is, setIs] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setIs(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return is;
}

export default function GallerySection() {
  const { gallery, visit, name } = cafeConfig;
  const [lightbox, setLightbox] = useState(null);
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const images = gallery.images ?? [];

  const lightboxItems = images.map((g) => ({ src: g.src, alt: g.alt, caption: g.caption }));

  return (
    <section id="gallery" className="paper-texture relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="mb-3 font-hand text-2xl text-brown">our coffee journal —</p>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              {gallery.title}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg">{gallery.subtitle}</p>
          </Reveal>
          <Stamp label={name} sub={cafeConfig.established} />
        </div>

        {/* Photos */}
        {images.length === 0 ? (
          <p className="mt-16 rounded-2xl border border-dashed border-ink/20 py-16 text-center font-hand text-2xl text-ink/60">
            photos coming soon…
          </p>
        ) : (
          <ul className="relative mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
            {images.map((img, i) => {
              const r = RECIPES[i % RECIPES.length];
              const rot = desktop ? r.rot : i % 2 ? 1.8 : -1.8;
              return (
                <motion.li
                  key={img.src + i}
                  className={`${r.span} ${r.shift} relative`}
                  initial={{ opacity: 0, y: 50, rotate: rot * 2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: rot }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* gentle float */}
                  <motion.div
                    animate={reduce ? {} : { y: [0, -5, 0] }}
                    transition={{ duration: 6 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  >
                    <Polaroid
                      img={img}
                      recipe={r}
                      onOpen={() => setLightbox(i)}
                      priorityTilt={rot}
                    />
                  </motion.div>
                </motion.li>
              );
            })}

            {/* Desktop-only doodles, kept sparse */}
            <Doodles />
          </ul>
        )}

        {/* footer note */}
        {visit.instagram?.url && gallery.note && (
          <Reveal className="mt-16 flex justify-center lg:justify-end">
            <a
              href={visit.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-hand text-2xl text-brown underline decoration-pink decoration-wavy decoration-2 underline-offset-8 transition-colors hover:text-ink"
            >
              {gallery.note}
            </a>
          </Reveal>
        )}
      </div>

      <ImageLightbox
        items={lightboxItems}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
        variant="scrapbook"
      />
    </section>
  );
}

function Polaroid({ img, recipe, onOpen, priorityTilt }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`Open photo: ${img.caption || img.alt}`}
      whileHover={{ rotate: -priorityTilt * 0.6, y: -8, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group relative block w-full bg-paper p-3 pb-3 text-left shadow-[0_18px_40px_-20px_rgb(41_37_34/0.45),0_2px_6px_rgb(41_37_34/0.08)] transition-shadow hover:shadow-[0_30px_60px_-24px_rgb(41_37_34/0.55)] sm:p-3.5"
    >
      <Tape kind={recipe.tape} />
      <span className={`relative block w-full overflow-hidden ${recipe.aspect}`}>
        <SmartImage
          src={img.src}
          alt={img.alt}
          sizes="(min-width: 1024px) 34vw, (min-width: 640px) 45vw, 90vw"
          imgClassName="group-hover:scale-105 saturate-[0.95] contrast-[1.02]"
        />
      </span>
      {img.caption && (
        <span className="block px-1 pt-3 pb-1 font-hand text-[1.35rem] leading-tight text-ink/80">{img.caption}</span>
      )}
    </motion.button>
  );
}

function Tape({ kind }) {
  if (kind === "corner") {
    return (
      <>
        <span aria-hidden className="tape absolute -left-4 top-2 z-10 h-6 w-16 -rotate-[38deg]" />
        <span aria-hidden className="tape tape-alt absolute -right-4 bottom-10 z-10 h-6 w-16 -rotate-[38deg]" />
      </>
    );
  }
  return (
    <span
      aria-hidden
      className={`tape absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 ${kind === "top-alt" ? "tape-alt rotate-[4deg]" : "-rotate-[3deg]"}`}
    />
  );
}

function Stamp({ label, sub }) {
  return (
    <Reveal delay={0.2} className="shrink-0 self-start md:self-end">
      <div className="relative grid h-32 w-32 rotate-[-10deg] place-items-center rounded-full border-2 border-dashed border-brown/60 text-center text-brown">
        <div className="grid h-[104px] w-[104px] place-items-center rounded-full border border-brown/50">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em]">Freshly</p>
            <p className="font-display text-base font-bold uppercase leading-none tracking-tight">{label}</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em]">Brewed</p>
            {sub && <p className="mt-1 font-hand text-sm normal-case">{sub}</p>}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Doodles() {
  return (
    <li aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      {/* arrow + note */}
      <div className="absolute -top-14 left-[42%] flex flex-row-reverse rotate-3 items-start gap-1 text-brown">
        <svg width="70" height="48" viewBox="0 0 70 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M4 6 C 26 2, 48 12, 60 38" />
          <path d="M52 32 L60 40 L66 30" />
        </svg>
        <span className="mt-[-6px] font-hand text-xl">fave spot!</span>
      </div>

      {/* star */}
      <svg className="absolute right-[2%] top-[46%] text-pink" width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.4 6.9H22l-6 4.6 2.3 7L12 16.3 5.7 20.5 8 13.5 2 8.9h7.6z" />
      </svg>

      {/* coffee ring */}
      <svg className="absolute left-[-1%] top-[58%] text-latte/40" width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="46" strokeWidth="6" strokeDasharray="210 18 40 22" />
        <circle cx="60" cy="60" r="40" strokeWidth="1.5" strokeDasharray="4 10" />
      </svg>

      {/* little heart squiggle */}
      <svg className="absolute bottom-[6%] right-[8%] text-brown/70" width="60" height="40" viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M2 30 C 12 10, 22 38, 30 20 S 44 4, 50 16" />
        <path d="M50 16 c -3 -6 -10 -2 -6 3 l 6 6 l 6 -6 c 4 -5 -3 -9 -6 -3" />
      </svg>
    </li>
  );
}
