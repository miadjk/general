# Café Website Demo (Next.js + Tailwind + Framer Motion)

A reusable, frontend-only coffee shop website concept. It ships with **fictional sample data**:
"Halfmoon Coffee Co." is not a real business. The photos are Unsplash placeholders.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Customizing for a café

Everything lives in **`src/data/cafeConfig.js`**: name, tagline, colors, hero, menu, prices, featured items, gallery, hours, contact, socials and map.

1. Put the café's photos in their own folder: `public/images/<cafe-slug>/`, and set `IMG` at the top of the config.
2. Replace the business info, menu and prices with **verified** details only. Delete any sample entries you don't replace.
3. Map: Google Maps → Share → *Embed a map* → paste the `src` URL into `visit.mapEmbedUrl`. Set `directionsUrl` to the café's Maps link.
4. Set `seo.siteUrl` to wherever the demo is deployed.
5. Leave a field empty (`""`) to hide it, e.g. no phone number or no Instagram.

Keep one config and one image folder for each café, so no café's data or photos end up in another café's demo.

## Structure

```
src/
  app/            layout.js (fonts, metadata, brand CSS vars), page.js, globals.css
  data/           cafeConfig.js  ← edit this
  components/     Navbar, HeroSection, MenuSection, CategoryFilter, ProductCard,
                  FeaturedProducts, GallerySection, VisitUsSection, Footer,
                  ImageLightbox, Preloader, DemoBadge, ui/*
```

The "Website Demo / Concept" label and the footer disclaimer always stay visible. The site also sets `noindex`, so search engines won't list the demo as the café's official site.
