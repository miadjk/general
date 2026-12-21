"use client";

import { motion } from "framer-motion";

export default function CategoryFilter({ categories, active, onChange, counts }) {
  return (
    <div className="relative -mx-5 sm:mx-0">
      <div
        role="tablist"
        aria-label="Menu categories"
        className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-2 sm:flex-wrap sm:px-0"
      >
        {categories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls="menu-grid"
              onClick={() => onChange(cat.id)}
              className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 ${
                isActive ? "border-brown text-cream" : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-brown"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                {cat.label}
                {counts?.[cat.id] !== undefined && (
                  <span className={`text-[11px] tabular-nums ${isActive ? "text-cream/70" : "text-ink/40"}`}>
                    {counts[cat.id]}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
