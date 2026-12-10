"use client"

import { Star } from "lucide-react"
import { useLang } from "@/lib/i18n"
import { RESTAURANT, REVIEWS } from "@/lib/restaurant"

export function Reviews() {
  const { t, lang } = useLang()
  const rating = RESTAURANT.rating.toLocaleString(lang === "it" ? "it-IT" : "en-GB", { minimumFractionDigits: 1 })

  return (
    <section id="recensioni" aria-labelledby="reviews-title" className="relative bg-paper [box-shadow:var(--shadow-elevated)]">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="reviews-title" className="text-[clamp(2.25rem,5vw,4rem)] text-ink">
            {t.reviews.title}
          </h2>
          <div className="flex items-center gap-4">
            <span className="font-heading text-6xl leading-none tracking-[-0.04em] text-crimson">{rating}</span>
            <div className="text-sm text-ink-soft">
              <span className="flex gap-0.5 text-gold" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className={i < 4 ? "size-4" : "size-4 opacity-40"} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <p className="mt-1 leading-snug">{t.reviews.summary(rating, RESTAURANT.reviews)}</p>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex flex-col">
              <span aria-hidden className="font-heading text-7xl leading-[0.6] text-gold">
                &ldquo;
              </span>
              <blockquote lang="en" className="mt-4 font-heading text-[1.6rem] leading-[1.25] tracking-[-0.015em] text-ink">
                {r.quote}
              </blockquote>
              <p className="mt-5 text-sm text-ink-soft">{r.name}, Google</p>
            </li>
          ))}
        </ul>

        <a
          href={RESTAURANT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline mt-14 inline-block font-medium text-crimson"
        >
          {t.reviews.readAll}
        </a>
      </div>
    </section>
  )
}
