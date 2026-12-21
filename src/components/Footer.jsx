import cafeConfig, { fullName } from "@/data/cafeConfig";
import { FacebookIcon, InstagramIcon } from "./ui/SocialIcons";

export default function Footer() {
  const { name, nameSuffix, tagline, nav, visit, footer, credits } = cafeConfig;
  const developer = credits?.developer
    ? credits.url
      ? <a href={credits.url} target="_blank" rel="noopener noreferrer" className="font-medium text-cream underline-offset-4 hover:underline">{credits.developer}</a>
      : <span className="font-medium text-cream">{credits.developer}</span>
    : null;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold tracking-tight">{name}</span>
              {nameSuffix && <span className="font-serif text-xl italic text-latte">{nameSuffix}</span>}
            </a>
            <p className="mt-4 font-serif text-xl italic text-cream/80">{tagline}</p>
            {footer?.blurb && <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/50">{footer.blurb}</p>}
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-latte">Explore</p>
            <ul className="space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-cream/70 transition-colors hover:text-cream">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-latte">Find us</p>
            <address className="text-sm not-italic leading-relaxed text-cream/70">
              {visit.address?.line1}
              <br />
              {visit.address?.line2}
            </address>
            <div className="mt-3 space-y-1 text-sm">
              {visit.phone?.display && (
                <a href={`tel:${visit.phone.tel}`} className="block text-cream/70 transition-colors hover:text-cream">
                  {visit.phone.display}
                </a>
              )}
              {visit.email && (
                <a href={`mailto:${visit.email}`} className="block break-all text-cream/70 transition-colors hover:text-cream">
                  {visit.email}
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-latte">Social</p>
            <div className="flex gap-2">
              {visit.facebook?.url && (
                <a
                  href={visit.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-ink"
                >
                  <FacebookIcon />
                </a>
              )}
              {visit.instagram?.url && (
                <a
                  href={visit.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-ink"
                >
                  <InstagramIcon />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Demo disclaimer — keep this visible on every concept site */}
        <div className="mt-16 flex flex-col gap-4 rounded-2xl border border-cream/15 bg-cream/[0.04] p-5 sm:flex-row sm:items-center sm:gap-6">
          <span className="w-fit shrink-0 rounded-full bg-pink px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink">
            Website Demo / Concept
          </span>
          <p className="text-sm leading-relaxed text-cream/70">
            Unofficial website concept created for presentation purposes only. This is not the official website of{" "}
            {fullName.replace(/\.$/, "")}.
            {developer && (
              <span className="mt-1 block">
                {credits.label} {developer}
              </span>
            )}
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row">
          <p>
            © {year} {fullName.replace(/\.$/, "")}. All rights reserved.
          </p>
          <p>
            {developer && (
              <>
                {credits.label} {developer}
                <span className="mx-2" aria-hidden>·</span>
              </>
            )}
            {credits?.photoCredit}
          </p>
        </div>
      </div>
    </footer>
  );
}
