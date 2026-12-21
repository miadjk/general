"use client";

import { useState } from "react";
import { MapPin, Clock, Phone, Mail, Navigation } from "lucide-react";
import cafeConfig from "@/data/cafeConfig";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import { FacebookIcon, InstagramIcon } from "./ui/SocialIcons";

export default function VisitUsSection() {
  const { visit } = cafeConfig;
  const [mapLoaded, setMapLoaded] = useState(false);
  const address = [visit.address?.line1, visit.address?.line2].filter(Boolean);

  return (
    <section id="visit" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Info */}
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={visit.eyebrow} title={visit.title} description={visit.description} />

          <Reveal delay={0.1} className="mt-12">
            <dl className="divide-y divide-ink/10 border-y border-ink/10">
              {address.length > 0 && (
                <InfoRow icon={MapPin} label="Address">
                  <address className="not-italic leading-relaxed">
                    {address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </InfoRow>
              )}

              {visit.hours?.length > 0 && (
                <InfoRow icon={Clock} label="Opening hours">
                  <ul className="space-y-1.5">
                    {visit.hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-6">
                        <span className="text-ink/70">{h.days}</span>
                        <span className="tabular-nums">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </InfoRow>
              )}

              {visit.phone?.display && (
                <InfoRow icon={Phone} label="Call us">
                  <a href={`tel:${visit.phone.tel}`} className="underline-offset-4 transition-colors hover:text-brown hover:underline">
                    {visit.phone.display}
                  </a>
                </InfoRow>
              )}

              {visit.email && (
                <InfoRow icon={Mail} label="Email">
                  <a href={`mailto:${visit.email}`} className="break-all underline-offset-4 transition-colors hover:text-brown hover:underline">
                    {visit.email}
                  </a>
                </InfoRow>
              )}

              {(visit.facebook?.url || visit.instagram?.url) && (
                <InfoRow label="Follow along">
                  <div className="flex flex-wrap gap-2">
                    {visit.facebook?.url && (
                      <SocialPill href={visit.facebook.url} icon={FacebookIcon} label={visit.facebook.label} />
                    )}
                    {visit.instagram?.url && (
                      <SocialPill href={visit.instagram.url} icon={InstagramIcon} label={visit.instagram.label} />
                    )}
                  </div>
                </InfoRow>
              )}
            </dl>
          </Reveal>

          {visit.directionsUrl && (
            <Reveal delay={0.2} className="mt-10">
              <Button href={visit.directionsUrl} target="_blank" rel="noopener noreferrer">
                Get Directions
              </Button>
            </Reveal>
          )}
        </div>

        {/* Map */}
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative h-[420px] overflow-hidden rounded-[2rem] bg-beige shadow-[0_30px_60px_-35px_rgb(0_0_0/0.4)] sm:h-[520px] lg:h-full lg:min-h-[600px]">
            {visit.mapEmbedUrl ? (
              <>
                {!mapLoaded && (
                  <div className="skeleton absolute inset-0 grid place-items-center" aria-hidden>
                    <MapPin className="h-8 w-8 animate-pulse text-brown/50" />
                  </div>
                )}
                <iframe
                  title={`Map showing the location of ${cafeConfig.name}`}
                  src={visit.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                  className={`absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[15%] transition-opacity duration-700 ${
                    mapLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  allowFullScreen
                />
              </>
            ) : (
              <div className="grid h-full place-items-center text-ink/50">Map coming soon</div>
            )}
            {address[0] && (
              <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-cream/95 px-4 py-3 shadow-lg backdrop-blur">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brown text-cream">
                  <Navigation className="h-4 w-4" aria-hidden />
                </span>
                <span className="text-sm">
                  <span className="block font-display font-semibold">{cafeConfig.name}</span>
                  <span className="text-ink/60">{address[0]}</span>
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-beige text-brown">
        {Icon ? <Icon className="h-4 w-4" aria-hidden /> : <span className="font-serif italic">@</span>}
      </span>
      <div>
        <dt className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-latte">{label}</dt>
        <dd className="text-[15px] text-ink">{children}</dd>
      </div>
    </div>
  );
}

function SocialPill({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brown hover:bg-brown hover:text-cream"
    >
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}
