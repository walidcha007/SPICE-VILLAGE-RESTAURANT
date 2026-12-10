import { LangProvider } from "@/lib/i18n"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { SignatureDishes } from "@/components/site/signature-dishes"
import { MenuSection } from "@/components/site/menu-section"
import { About } from "@/components/site/about"
import { Reviews } from "@/components/site/reviews"
import { Visit } from "@/components/site/visit"
import { Footer } from "@/components/site/footer"

export default function Home() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <SignatureDishes />
        <MenuSection />
        <About />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </LangProvider>
  )
}
