import cafeConfig from "@/data/cafeConfig";

/** Small persistent label so the concept is never mistaken for the café's official site. */
export default function DemoBadge() {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 rounded-full border border-ink/10 bg-cream/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ink/60 shadow-sm backdrop-blur">
      Website demo / concept
      {cafeConfig.credits?.developer && <span className="text-ink/40"> · by {cafeConfig.credits.developer}</span>}
    </div>
  );
}
