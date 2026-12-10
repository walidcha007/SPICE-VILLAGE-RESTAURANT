"use client"

import { useMemo } from "react"
import { Phone } from "lucide-react"
import DishOrbitCarousel, { type Dish } from "@/components/ui/dish-orbit-carousel"
import { useLang } from "@/lib/i18n"
import { RESTAURANT, SIGNATURE, formatPrice } from "@/lib/restaurant"

export function SignatureDishes() {
  const { t, lang } = useLang()

  const dishes: Dish[] = useMemo(
    () =>
      SIGNATURE.map((d) => ({
        title: d.title[lang],
        subtitle: d.subtitle[lang],
        label: d.label[lang],
        eyebrow: d.eyebrow[lang],
        image: d.image,
        alt: d.alt[lang],
        price: d.price != null ? formatPrice(d.price, lang) : undefined,
        chef: d.menuName,
        kitchen: "Spice Village · Milano",
        description: d.description[lang],
        ingredients: d.ingredients[lang],
        accent: d.accent,
      })),
    [lang],
  )

  return (
    <section id="piatti" aria-labelledby="piatti-title" className="relative bg-background">
      <div className="mx-auto max-w-6xl px-5 pt-24 md:px-8 md:pt-32">
        <h2 id="piatti-title" className="max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] text-ink">
          {t.dishes.title}
        </h2>
        <p className="mt-4 text-ink-soft">{t.dishes.lead}</p>
      </div>

      <DishOrbitCarousel
        className="sv-dishes"
        dishes={dishes}
        height="calc(100svh - 4rem)"
        loop={false}
        labels={t.carousel}
        orderIcon={<Phone className="size-[13px]" aria-hidden />}
        onOrder={() => {
          window.location.href = RESTAURANT.phoneHref
        }}
        onMenu={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
      />
    </section>
  )
}
