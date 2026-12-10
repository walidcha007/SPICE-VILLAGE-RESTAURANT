"use client"

import { MapPin, Phone } from "lucide-react"
import { useLang } from "@/lib/i18n"
import { RESTAURANT } from "@/lib/restaurant"

export function Visit() {
  const { t } = useLang()

  return (
    <section id="dove-siamo" aria-labelledby="visit-title" className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="visit-title" className="text-[clamp(2.25rem,5vw,4rem)] text-ink">
            {t.visit.title}
          </h2>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-sm text-ink-soft">{t.visit.address}</dt>
              <dd className="mt-1 text-lg text-ink">
                {RESTAURANT.street}
                <br />
                {RESTAURANT.city}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">{t.visit.hours}</dt>
              <dd className="mt-1 text-lg text-ink">{t.visit.hoursValue}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">{t.visit.phone}</dt>
              <dd className="mt-1 text-lg">
                <a href={RESTAURANT.phoneHref} className="link-underline text-ink">
                  {RESTAURANT.phone}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={RESTAURANT.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press wash inline-flex items-center gap-2.5 rounded-full bg-crimson px-6 py-3.5 font-medium text-paper [box-shadow:0_10px_30px_-12px_rgb(177_30_54/0.6)]"
            >
              <MapPin className="size-[1.1rem]" aria-hidden />
              {t.visit.directions}
            </a>
            <a
              href={RESTAURANT.phoneHref}
              className="press wash inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-6 py-3.5 font-medium text-ink"
            >
              <Phone className="size-[1.1rem]" aria-hidden />
              {t.call}
            </a>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-stone-deep [box-shadow:var(--shadow-floating)] lg:col-span-7 lg:min-h-[480px]">
          <iframe
            title={t.visit.mapTitle}
            src={RESTAURANT.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:saturate(0.85)_sepia(0.12)]"
          />
        </div>
      </div>
    </section>
  )
}
