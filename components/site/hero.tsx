"use client"

import { MapPin, Phone, Star } from "lucide-react"
import { useLang } from "@/lib/i18n"
import { RESTAURANT } from "@/lib/restaurant"

export function Hero() {
  const { t, lang } = useLang()
  const rating = RESTAURANT.rating.toLocaleString(lang === "it" ? "it-IT" : "en-GB", { minimumFractionDigits: 1 })

  return (
    <section id="top" className="grain relative isolate flex min-h-[92svh] items-end overflow-hidden bg-maroon-deep pt-16">
      <img
        src="/images/hero-table.webp"
        alt=""
        width={1440}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_60%]"
      />
      {/* colour treatment, then the legibility gradient, then two soft radial glows for depth */}
      <div className="absolute inset-0 -z-10 bg-[#9a4a2c]/55 mix-blend-multiply" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-black/10" aria-hidden />
      <div
        className="absolute inset-0 -z-10 [background:radial-gradient(60%_50%_at_10%_100%,rgb(63_10_23/0.7),transparent_70%),radial-gradient(40%_35%_at_90%_10%,rgb(217_160_51/0.18),transparent_70%)]"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <h1 className="max-w-[14ch] text-[clamp(2.9rem,7.6vw,6.75rem)] text-paper">{t.hero.title}</h1>
        <p className="mt-6 max-w-[46ch] text-lg text-paper/85 md:text-xl">{t.hero.lead}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={RESTAURANT.phoneHref}
            className="press wash inline-flex items-center gap-2.5 rounded-full bg-crimson px-6 py-3.5 font-medium text-paper [box-shadow:0_10px_30px_-10px_rgb(177_30_54/0.7)]"
          >
            <Phone className="size-[1.1rem]" aria-hidden />
            {t.hero.call}
          </a>
          <a
            href={RESTAURANT.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press wash inline-flex items-center gap-2.5 rounded-full border border-paper/35 px-6 py-3.5 font-medium text-paper backdrop-blur-sm"
          >
            <MapPin className="size-[1.1rem]" aria-hidden />
            {t.hero.directions}
          </a>
        </div>

        <a
          href={RESTAURANT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="press mt-10 inline-flex items-center gap-3 rounded-md text-sm text-paper/80"
        >
          <span className="flex gap-0.5 text-gold" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className={i < 4 ? "size-4" : "size-4 opacity-40"} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span className="link-underline [background-size:100%_1px]">{t.hero.rating(rating, RESTAURANT.reviews)}</span>
        </a>
      </div>
    </section>
  )
}
