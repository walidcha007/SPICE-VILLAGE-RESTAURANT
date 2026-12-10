import type { Metadata, Viewport } from "next"
import { Gloock, Outfit } from "next/font/google"
import "./globals.css"

const gloock = Gloock({
  variable: "--font-gloock",
  weight: "400",
  subsets: ["latin"],
})

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Spice Village Milano · Cucina pakistana e indiana halal",
  description:
    "Curry, biryani e naan dal tandoor in Via Franchino Gaffurio 8, Milano. Cucina pakistana e indiana 100% halal, aperti tutti i giorni dalle 11 alle 23.",
  openGraph: {
    title: "Spice Village Milano",
    description: "Cucina pakistana e indiana 100% halal in Via Gaffurio 8, Milano.",
    images: ["/images/hero-table.webp"],
    locale: "it_IT",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#5e1124",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${gloock.variable} ${outfit.variable} antialiased`}>
      <body className="min-h-svh">{children}</body>
    </html>
  )
}
