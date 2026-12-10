"use client"

import { Phone } from "lucide-react"
import { useLang } from "@/lib/i18n"
import { RESTAURANT, type Lang } from "@/lib/restaurant"

export function Header() {
  const { t, lang, setLang } = useLang()
  const links = [
    { href: "#piatti", label: t.nav.dishes },
    { href: "#menu", label: t.nav.menu },
    { href: "#recensioni", label: t.nav.reviews },
    { href: "#dove-siamo", label: t.nav.visit },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-stone/85 backdrop-blur-md [box-shadow:var(--shadow-elevated)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" className="press -ml-1 rounded-md p-1" aria-label="Spice Village, home">
          <img src="/logo.svg" alt="Spice Village Milano" width={464} height={116} className="h-9 w-auto md:h-10" />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.9375rem] text-ink-soft">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-underline text-ink [background-size:0_1px] hover:[background-size:100%_1px]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div role="group" aria-label={t.langLabel} className="flex rounded-full bg-stone-deep p-0.5 text-xs font-medium">
            {(["it", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className="press wash rounded-full px-2.5 py-1 uppercase tracking-wide text-ink-soft aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:[box-shadow:var(--shadow-elevated)]"
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href={RESTAURANT.phoneHref}
            className="press wash inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-2 text-sm font-medium text-paper [box-shadow:var(--shadow-elevated)]"
          >
            <Phone className="size-4" aria-hidden />
            {t.call}
          </a>
        </div>
      </div>
    </header>
  )
}
