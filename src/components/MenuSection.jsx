"use client";

import { useMemo, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee } from "lucide-react";
import cafeConfig, { formatPrice } from "@/data/cafeConfig";
import SectionHeading from "./ui/SectionHeading";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";
import ImageLightbox from "./ImageLightbox";

const ALL = "all";

export default function MenuSection() {
  const { categories, products, menuIntro } = cafeConfig;
  const [active, setActive] = useState(ALL);
  const [lightbox, setLightbox] = useState(null);
  const [, startTransition] = useTransition();

  const catLabel = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.label])), [categories]);

  const tabs = useMemo(() => [{ id: ALL, label: "All" }, ...categories], [categories]);
  const counts = useMemo(() => {
    const c = { [ALL]: products.length };
    categories.forEach((cat) => (c[cat.id] = products.filter((p) => p.category === cat.id).length));
    return c;
  }, [categories, products]);

  const visible = useMemo(
    () => (active === ALL ? products : products.filter((p) => p.category === active)),
    [active, products]
  );

  const lightboxItems = useMemo(
    () =>
      visible.map((p) => ({
        src: p.image,
        alt: p.name,
        title: p.name,
        caption: p.description,
        meta: formatPrice(p.price),
      })),
    [visible]
  );

  return (
    <section id="menu" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={menuIntro.eyebrow} title={menuIntro.title} description={menuIntro.description} />
          <p className="hidden max-w-[14rem] font-serif text-lg italic leading-snug text-ink/50 lg:block">
            Tap any photo to take a closer look.
          </p>
        </div>

        <div className="sticky top-16 z-20 -mx-5 mt-12 bg-paper/90 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8">
          <CategoryFilter
            categories={tabs}
            active={active}
            counts={counts}
            onChange={(id) => startTransition(() => setActive(id))}
          />
        </div>

        <motion.div id="menu-grid" role="tabpanel" layout className="mt-8">
          {visible.length === 0 ? (
            <EmptyState />
          ) : (
            <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {visible.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={i}
                    categoryLabel={active === ALL ? catLabel[product.category] : null}
                    onOpen={() => setLightbox(i)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.div>
      </div>

      <ImageLightbox items={lightboxItems} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-ink/15 py-20 text-center"
    >
      <Coffee className="h-8 w-8 text-latte" aria-hidden />
      <p className="mt-4 font-display text-xl font-semibold">Nothing here just yet</p>
      <p className="mt-1 text-sm text-ink/60">New items for this category are coming soon.</p>
    </motion.div>
  );
}
