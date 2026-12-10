"use client"

import { useLang } from "@/lib/i18n"
import { MENU, formatPrice } from "@/lib/restaurant"

/** The shopfront awning: a crimson valance with a scalloped hem, hanging into the maroon. */
function Awning() {
  return (
    <div aria-hidden className="relative">
      <div className="h-6 bg-crimson md:h-8" />
      <div className="h-5 bg-[radial-gradient(circle_at_50%_0,var(--color-crimson)_19px,transparent_20px)] bg-[length:40px_20px] bg-repeat-x" />
    </div>
  )
}

export function MenuSection() {
  const { t, lang } = useLang()

  return (
    <section id="menu" aria-labelledby="menu-title" className="grain relative isolate overflow-hidden bg-maroon text-paper">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background:radial-gradient(70%_40%_at_100%_0%,rgb(177_30_54/0.35),transparent_70%),radial-gradient(60%_50%_at_0%_100%,rgb(63_10_23/0.8),transparent_70%)]"
      />
      <Awning />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="menu-title" className="text-[clamp(2.5rem,6vw,4.5rem)]">
              {t.menu.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg text-gold-soft">{t.menu.lead}</p>
          </div>
          <p className="flex items-center gap-2 text-sm text-paper/70">
            <span className="inline-block size-2 rounded-full bg-[#b9cf86]" aria-hidden />
            {t.menu.veg}
          </p>
        </div>

        <div className="mt-14 gap-x-14 sm:columns-2 lg:columns-3">
          {MENU.map((group) => (
            <div key={group.id} className="mb-12 break-inside-avoid">
              <h3 className="border-b border-gold/40 pb-2 text-2xl text-gold">{group.title[lang]}</h3>
              <ul className="mt-3">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-baseline gap-2 py-1.5 text-[0.975rem]">
                    <span className="text-paper">
                      {item.name}
                      {item.veg ? (
                        <>
                          <span className="ml-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-[#b9cf86]" aria-hidden />
                          <span className="sr-only"> ({t.menu.veg})</span>
                        </>
                      ) : null}
                    </span>
                    <span className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-paper/25" aria-hidden />
                    <span className="tabular-nums text-gold-soft">{formatPrice(item.price, lang)}</span>
                  </li>
                ))}
              </ul>
              {group.note ? <p className="mt-3 text-sm text-paper/60">{group.note[lang]}</p> : null}
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm text-paper/60">{t.menu.disclaimer}</p>
      </div>
    </section>
  )
}
