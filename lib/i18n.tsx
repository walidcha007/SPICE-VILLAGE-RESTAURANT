"use client"

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react"
import type { Lang } from "@/lib/restaurant"

export const COPY = {
  it: {
    nav: { dishes: "Piatti", menu: "Menu", reviews: "Recensioni", visit: "Dove siamo" },
    call: "Chiama",
    langLabel: "Lingua",
    hero: {
      title: "Curry, biryani e naan dal tandoor.",
      lead: "Cucina pakistana e indiana, 100% halal, in Via Gaffurio 8 a Milano. Aperti tutti i giorni dalle 11 alle 23.",
      call: "Chiama per prenotare",
      directions: "Indicazioni",
      rating: (r: string, n: number) => `${r} su Google, ${n} recensioni`,
    },
    dishes: {
      title: "I piatti che si ordinano di più",
      lead: "Scorri per girare i piatti, oppure usa le frecce.",
    },
    carousel: {
      region: "Piatti",
      choose: "Scegli un piatto",
      details: "Dettagli del piatto",
      overview: "Descrizione",
      ingredients: "Ingredienti",
      play: "Guarda il video",
      order: "Chiama per ordinare",
      menu: "Vai al menu",
      likes: "mi piace",
      notForMe: "Non fa per me",
      prev: "Piatto precedente",
      next: "Piatto successivo",
      rated: (r: string) => `Voto ${r} su 5`,
      position: (i: number, n: number, name: string) => `Piatto ${i} di ${n}: ${name}`,
    },
    menu: {
      title: "Il menu",
      lead: "Tutto halal, niente alcol. Si mangia da noi, si porta via o te lo consegniamo.",
      veg: "vegetariano",
      disclaimer: "Prezzi dal menu del ristorante: possono variare, chiedi in cassa.",
    },
    about: {
      title: "Una cucina di quartiere, aperta tutto il giorno.",
      body: [
        "Spice Village è in Via Franchino Gaffurio, a Milano. In cucina si fanno i piatti di casa del Pakistan e del Nord dell'India: karahi, biryani, daal e pane cotto nel tandoor.",
        "La carne è solo halal e non serviamo alcol. Al banco caldo trovi i piatti del giorno, pronti da mangiare qui o da portare via.",
      ],
      facts: [
        { k: "Carne", v: "Solo halal" },
        { k: "Alcol", v: "Non servito" },
        { k: "Servizi", v: "Asporto e consegna" },
        { k: "Accesso", v: "In sedia a rotelle" },
      ],
      counterAlt: "Il banco caldo con i piatti del giorno",
      roomAlt: "La sala con le tovaglie rosse",
      storeAlt: "L'insegna rossa di Spice Village in Via Gaffurio",
    },
    reviews: {
      title: "Cosa dicono i clienti",
      summary: (r: string, n: number) => `${r} su 5 da ${n} recensioni su Google`,
      readAll: "Leggi tutte le recensioni",
    },
    visit: {
      title: "Vieni a trovarci",
      address: "Indirizzo",
      hours: "Orari",
      hoursValue: "Tutti i giorni, 11:00 – 23:00",
      phone: "Telefono",
      directions: "Indicazioni stradali",
      mapTitle: "Mappa di Spice Village in Via Franchino Gaffurio 8, Milano",
    },
    footer: {
      tagline: "Cucina pakistana e indiana halal a Milano.",
      credits: "Foto dei clienti da Google Maps.",
    },
  },
  en: {
    nav: { dishes: "Dishes", menu: "Menu", reviews: "Reviews", visit: "Find us" },
    call: "Call",
    langLabel: "Language",
    hero: {
      title: "Curry, biryani and naan from the tandoor.",
      lead: "Pakistani and Indian food, 100% halal, at Via Gaffurio 8 in Milan. Open every day from 11am to 11pm.",
      call: "Call to book",
      directions: "Directions",
      rating: (r: string, n: number) => `${r} on Google, ${n} reviews`,
    },
    dishes: {
      title: "The dishes people order most",
      lead: "Scroll to turn the plates, or use the arrows.",
    },
    carousel: {
      region: "Dishes",
      choose: "Choose a dish",
      details: "Dish details",
      overview: "Overview",
      ingredients: "Ingredients",
      play: "Watch the video",
      order: "Call to order",
      menu: "Go to the menu",
      likes: "likes",
      notForMe: "Not for me",
      prev: "Previous dish",
      next: "Next dish",
      rated: (r: string) => `Rated ${r} out of 5`,
      position: (i: number, n: number, name: string) => `Dish ${i} of ${n}: ${name}`,
    },
    menu: {
      title: "The menu",
      lead: "All halal, no alcohol. Eat in, take away, or have it delivered.",
      veg: "vegetarian",
      disclaimer: "Prices from the restaurant's menu: they may change, so check at the counter.",
    },
    about: {
      title: "A neighbourhood kitchen, open all day.",
      body: [
        "Spice Village is on Via Franchino Gaffurio in Milan. The kitchen cooks the home food of Pakistan and northern India: karahi, biryani, daal and bread baked in the tandoor.",
        "All meat is halal and we don't serve alcohol. The hot counter has the day's dishes, ready to eat here or take away.",
      ],
      facts: [
        { k: "Meat", v: "Halal only" },
        { k: "Alcohol", v: "Not served" },
        { k: "Services", v: "Takeaway & delivery" },
        { k: "Access", v: "Wheelchair accessible" },
      ],
      counterAlt: "The hot counter with the day's dishes",
      roomAlt: "The dining room with red tablecloths",
      storeAlt: "Spice Village's red sign on Via Gaffurio",
    },
    reviews: {
      title: "What guests say",
      summary: (r: string, n: number) => `${r} out of 5 from ${n} Google reviews`,
      readAll: "Read all reviews",
    },
    visit: {
      title: "Come and visit",
      address: "Address",
      hours: "Hours",
      hoursValue: "Every day, 11:00 – 23:00",
      phone: "Phone",
      directions: "Get directions",
      mapTitle: "Map of Spice Village at Via Franchino Gaffurio 8, Milan",
    },
    footer: {
      tagline: "Halal Pakistani and Indian food in Milan.",
      credits: "Guest photos from Google Maps.",
    },
  },
}

export type Copy = (typeof COPY)["it"]

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Copy }
const LangContext = createContext<Ctx | null>(null)
const KEY = "sv-lang"
const EVENT = "sv-lang-change"

// The saved language lives in localStorage; read it as an external store so the
// server render (always Italian) and the first client render agree.
function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}
const getSnapshot = (): Lang => (window.localStorage.getItem(KEY) === "en" ? "en" : "it")
const getServerSnapshot = (): Lang => "it"

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    window.localStorage.setItem(KEY, l)
    window.dispatchEvent(new Event(EVENT))
  }, [])

  return <LangContext.Provider value={{ lang, setLang, t: COPY[lang] }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>")
  return ctx
}
