"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import cafeConfig from "@/data/cafeConfig";

/** Resolves true once the intro loader has lifted, so entrance animations play on cue. */
export function useAppReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__appReady) return setReady(true);
    const on = () => setReady(true);
    window.addEventListener("app:ready", on);
    return () => window.removeEventListener("app:ready", on);
  }, []);
  return ready;
}

/** Branded intro loader: wordmark reveal + progress line, then lifts away. */
export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("preloader-seen");
    const wait = reduce || seen ? 350 : 1900;
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => {
      setDone(true);
      sessionStorage.setItem("preloader-seen", "1");
      window.__appReady = true;
      window.dispatchEvent(new Event("app:ready"));
      document.documentElement.style.overflow = "";
    }, wait);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const letters = cafeConfig.name.split("");

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          role="status"
          aria-label={`Loading ${cafeConfig.name}`}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-cream [animation:preloader-failsafe_0.4s_5s_forwards]"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <style>{`@keyframes preloader-failsafe{to{opacity:0;visibility:hidden}}`}</style>
          <div className="overflow-hidden">
            <h1 className="flex font-display text-5xl font-semibold tracking-tight text-ink sm:text-7xl" aria-hidden>
              {letters.map((l, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {l === " " ? "\u00A0" : l}
                </motion.span>
              ))}
            </h1>
          </div>
          {cafeConfig.nameSuffix && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-2 font-serif text-xl italic text-brown sm:text-2xl"
            >
              {cafeConfig.nameSuffix}
            </motion.p>
          )}
          <div className="mt-10 h-px w-40 overflow-hidden bg-beige">
            <motion.div
              className="h-full bg-brown"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{ originX: 0 }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-[10px] uppercase tracking-[0.35em] text-ink/50"
          >
            Brewing…
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
