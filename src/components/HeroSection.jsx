"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import cafeConfig from "@/data/cafeConfig";
import SmartImage from "./ui/SmartImage";
import Button from "./ui/Button";
import { useAppReady } from "./Preloader";

const ease = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  const { hero, name, nameSuffix, tagline, heroDescription, established } = cafeConfig;
  const ready = useAppReady();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const accentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  const show = (delay = 0, y = 30) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease },
  });

  const badgeText = `${hero.eyebrow} • ${established} • `;

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28">
      {/* soft background shape */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[38rem] w-[38rem] rounded-full bg-beige/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-7">
          <motion.p {...show(0.05, 12)} className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-latte">
            <span className="h-px w-10 bg-latte" aria-hidden />
            {hero.eyebrow}
          </motion.p>

          <h1 className="font-display font-bold leading-[0.85] tracking-[-0.04em] text-ink">
            <span className="block overflow-x-visible overflow-y-clip pb-2">
              <motion.span
                className="block whitespace-nowrap text-[clamp(3.5rem,13vw,9.5rem)]"
                initial={{ y: "105%" }}
                animate={ready ? { y: 0 } : {}}
                transition={{ duration: 1.1, ease }}
              >
                {name}
              </motion.span>
            </span>
            {nameSuffix && (
              <motion.span
                {...show(0.25, 20)}
                className="mt-1 block pl-[0.15em] font-serif text-[clamp(2rem,5vw,3.75rem)] font-normal italic tracking-normal text-brown"
              >
                {nameSuffix}
              </motion.span>
            )}
          </h1>

          <motion.p {...show(0.4)} className="mt-8 max-w-md font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
            {tagline}
          </motion.p>
          <motion.p {...show(0.5)} className="mt-4 max-w-md text-base leading-relaxed text-ink/65">
            {heroDescription}
          </motion.p>

          <motion.div {...show(0.6)} className="mt-10 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>

          <motion.a
            {...show(0.8, 0)}
            href="#menu"
            className="mt-14 hidden w-fit items-center gap-3 text-xs uppercase tracking-[0.25em] text-ink/50 transition-colors hover:text-ink lg:flex"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/15">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden />
            </span>
            Scroll to the menu
          </motion.a>
        </div>

        {/* Images — asymmetrical stack */}
        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 1.04, clipPath: "inset(12% 0% 12% 0% round 999px 999px 24px 24px)" }}
            animate={ready ? { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)" } : {}}
            transition={{ duration: 1.3, delay: 0.15, ease }}
            style={{ y: mainY }}
            className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden rounded-t-full rounded-b-3xl shadow-[0_40px_80px_-40px_rgb(0_0_0/0.45)] sm:w-[70%] lg:w-[92%]"
          >
            <SmartImage src={hero.image.src} alt={hero.image.alt} priority sizes="(min-width: 1024px) 40vw, 80vw" />
          </motion.div>

          {hero.accentImage && (
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -6 }}
              animate={ready ? { opacity: 1, y: 0, rotate: -4 } : {}}
              transition={{ duration: 1.1, delay: 0.55, ease }}
              style={{ y: accentY }}
              className="absolute -bottom-6 left-0 aspect-square w-[42%] overflow-hidden rounded-2xl border-[6px] border-cream shadow-xl sm:left-[8%] sm:w-[34%] lg:-left-10 lg:w-[46%]"
            >
              <SmartImage src={hero.accentImage.src} alt={hero.accentImage.alt} sizes="(min-width: 1024px) 20vw, 40vw" />
            </motion.div>
          )}

          {/* rotating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="absolute -top-6 right-[2%] h-28 w-28 sm:right-[12%] lg:-right-4 lg:-top-8"
            aria-hidden
          >
            <svg viewBox="0 0 100 100" className="h-full w-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none">
              <defs>
                <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <circle cx="50" cy="50" r="49" fill="var(--brand-pink)" />
              <text className="fill-ink font-sans text-[9.5px] uppercase tracking-[0.22em]">
                <textPath href="#circle">{badgeText.repeat(2).slice(0, 52)}</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 grid place-items-center font-serif text-2xl italic text-brown">{hero.badgeSymbol}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
