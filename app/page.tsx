import { SpeedInsights } from "@vercel/speed-insights/next"
import { GsapReveal } from "@/components/atoms/gsap-reveal"
import { ScrollToTop } from "@/components/molecules/scroll-to-top"
import { Contact } from "@/components/organisms/contact"
import { Experience } from "@/components/organisms/experience"
import { Footer } from "@/components/organisms/footer"
import { Hero } from "@/components/organisms/hero"
import { Navbar } from "@/components/organisms/navbar"
import { Projects } from "@/components/organisms/projects"
import { Skills } from "@/components/organisms/skills"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <SpeedInsights />
        <Hero />
        <GsapReveal><Experience /></GsapReveal>
        <GsapReveal><Skills /></GsapReveal>
        <GsapReveal><Projects /></GsapReveal>
        <GsapReveal><Contact /></GsapReveal>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
