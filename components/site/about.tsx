"use client"

import { useLang } from "@/lib/i18n"

function Photo({ src, alt, w, h, className = "" }: { src: string; alt: string; w: number; h: number; className?: string }) {
  return (
    <figure className={"relative overflow-hidden rounded-2xl bg-stone-deep [box-shadow:var(--shadow-elevated)] " + className}>
      <img src={src} alt={alt} width={w} height={h} loading="lazy" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-crimson/10 mix-blend-multiply" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" aria-hidden />
    </figure>
  )
}

export function About() {
  const { t } = useLang()

  return (
    <section id="chi-siamo" aria-labelledby="about-title" className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="about-title" className="text-[clamp(2.25rem,4.4vw,3.5rem)] text-ink">
            {t.about.title}
          </h2>
          <div className="mt-6 space-y-4 text-ink-soft">
            {t.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink/15 pt-8">
            {t.about.facts.map((f) => (
              <div key={f.k}>
                <dt className="text-sm text-ink-soft">{f.k}</dt>
                <dd className="mt-1 font-heading text-xl tracking-[-0.01em] text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-2 gap-4 self-center md:gap-5 lg:col-span-7">
          <Photo src="/images/storefront-sign.webp" alt={t.about.storeAlt} w={1024} h={340} className="col-span-2 aspect-[1024/340]" />
          <Photo src="/images/counter.webp" alt={t.about.counterAlt} w={240} h={320} className="aspect-[3/4]" />
          <Photo src="/images/dining-room.webp" alt={t.about.roomAlt} w={234} h={318} className="aspect-[3/4]" />
        </div>
      </div>
    </section>
  )
}
