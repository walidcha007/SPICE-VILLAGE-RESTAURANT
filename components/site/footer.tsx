"use client"

import { useLang } from "@/lib/i18n"
import { RESTAURANT } from "@/lib/restaurant"

export function Footer() {
  const { t } = useLang()

  return (
    <footer className="grain relative isolate overflow-hidden bg-maroon-deep text-paper/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <img src="/logo-light.svg" alt="Spice Village Milano" width={464} height={116} className="h-14 w-auto" />
          <p className="mt-4 max-w-[34ch]">{t.footer.tagline}</p>
        </div>
        <div className="text-sm leading-relaxed md:text-right">
          <p>
            {RESTAURANT.street}, {RESTAURANT.city}
          </p>
          <p>
            <a href={RESTAURANT.phoneHref} className="link-underline">
              {RESTAURANT.phone}
            </a>
          </p>
          <p className="mt-4 text-paper/50">
            © Spice Village Milano · {t.footer.credits}
          </p>
        </div>
      </div>
    </footer>
  )
}
