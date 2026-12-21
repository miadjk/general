"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Fades + lifts children into view once, when scrolled into the viewport. */
export default function Reveal({ children, delay = 0, y = 28, className = "", as = "div", amount = 0.25 }) {
  const reduce = useReducedMotion();
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
