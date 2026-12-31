import { SpeedInsights } from "@vercel/speed-insights/next"
import { portfolioData } from "@/app/data"
import { GsapReveal } from "@/components/atoms/gsap-reveal"
import { ReadmePanel } from "@/components/molecules/readme-panel"
import { ScrollToTop } from "@/components/molecules/scroll-to-top"
import { About } from "@/components/organisms/about"
import { Activity } from "@/components/organisms/activity"
import { Contact } from "@/components/organisms/contact"
import { Experience } from "@/components/organisms/experience"
import { Footer } from "@/components/organisms/footer"
import { Navbar } from "@/components/organisms/navbar"
import { ProfileSidebar } from "@/components/organisms/profile-sidebar"
import { Projects } from "@/components/organisms/projects"
import { Skills } from "@/components/organisms/skills"
import { githubLogin } from "@/lib/github"
import { structuredData } from "./structured-data"

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main className="mx-auto grid w-full max-w-[1216px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[256px_minmax(0,1fr)] lg:gap-10 lg:py-0">
        <SpeedInsights />
        <ProfileSidebar />
        <GsapReveal className="min-w-0 lg:py-8">
          <ReadmePanel owner={githubLogin(portfolioData.social.github)}>
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Activity />
            <Contact />
          </ReadmePanel>
        </GsapReveal>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
