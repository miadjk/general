import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, align = "left", className = "" }) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-latte ${center ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-latte" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">{description}</p>}
    </Reveal>
  );
}
