"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Github, Mail, MapPin } from "lucide-react"
import { portfolioData } from "@/app/data"
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/atoms/brand-icons"
import { Button } from "@/components/atoms/button"
import { GradientText } from "@/components/atoms/gradient-text"
import { IconLink } from "@/components/atoms/icon-link"
import { Particles } from "@/components/atoms/particles"
import { StatusDot } from "@/components/atoms/status-dot"
import ProfileCard from "@/components/molecules/profile-card"

gsap.registerPlugin(useGSAP)

const socialLinks = [
  { label: "GitHub", href: portfolioData.social.github, icon: Github },
  { label: "LinkedIn", href: portfolioData.social.linkedin, icon: LinkedInIcon },
  { label: "Facebook", href: portfolioData.social.facebook, icon: FacebookIcon },
  { label: "Instagram", href: portfolioData.social.instagram, icon: InstagramIcon },
]

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // gsap.from runs inside useGSAP's layout effect, so the hidden start
        // state is set before paint (no flash) and content stays visible if JS
        // never runs. Plays once on mount.
        gsap.from("[data-hero]", {
          opacity: 0,
          y: 24,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.15,
        })
      })
    },
    { scope: rootRef },
  )

  return (
    <div className="relative overflow-x-clip">
      <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" aria-hidden="true" />
      <Particles quantity={80}>
        <section id="about" className="min-h-screen flex items-center pt-16">
          <div
            ref={rootRef}
            className="max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-24 w-full flex flex-col md:flex-row gap-10 md:gap-16 lg:gap-24"
          >
            <div className="space-y-6 order-2 md:order-1">
              {/* Availability pill */}
              <div
                data-hero
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--background)]/60 backdrop-blur text-xs text-[var(--muted-foreground)]"
              >
                <StatusDot />
                <span>Open to opportunities</span>
              </div>

              <div className="space-y-1">
                <p data-hero className="text-sm font-mono text-[var(--primary)] tracking-widest uppercase">
                  Hello, I&apos;m
                </p>
                <h1 data-hero className="text-5xl md:text-6xl font-bold tracking-tight">
                  <GradientText
                    className="text-5xl md:text-6xl font-bold tracking-tight"
                    text={portfolioData.name}
                  />
                </h1>
                <p data-hero className="text-2xl md:text-3xl text-[var(--muted-foreground)] font-light">
                  {portfolioData.title}
                </p>
              </div>

              <p data-hero className="text-base text-[var(--muted-foreground)] max-w-xl leading-relaxed">
                {portfolioData.bio}
              </p>

              <div
                data-hero
                className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted-foreground)]"
              >
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {portfolioData.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  {portfolioData.email}
                </span>
              </div>

              <div data-hero className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <a href="#contact">Get in touch</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#experience">View work</a>
                </Button>
              </div>

              <div data-hero className="flex items-center gap-3 pt-1">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <IconLink
                    key={label}
                    href={href}
                    label={label}
                    external
                    className="hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rounded-full p-1"
                  >
                    <Icon className="w-5 h-5" />
                  </IconLink>
                ))}
              </div>
            </div>

            <div data-hero className="order-1 md:order-2 self-center">
              <ProfileCard />
            </div>
          </div>
        </section>
      </Particles>
    </div>
  )
}
