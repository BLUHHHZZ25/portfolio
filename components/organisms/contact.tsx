"use client"

import { useState } from "react"
import Script from "next/script"
import { Calendar, Mail, MapPin, Phone } from "lucide-react"
import { portfolioData } from "@/app/data"
import { SurfaceCard } from "@/components/atoms/surface-card"
import { ContactCard } from "@/components/molecules/contact-card"
import { SectionHeading } from "@/components/molecules/section-heading"
import { ContactForm } from "@/components/organisms/contact-form"

export function Contact() {
  const [showCalendar, setShowCalendar] = useState(false)

  const contactItems = [
    { icon: Mail, label: "Email", value: portfolioData.email, href: `mailto:${portfolioData.email}` },
    { icon: Phone, label: "Phone", value: portfolioData.phone, href: `tel:${portfolioData.phone}` },
    { icon: MapPin, label: "Location", value: portfolioData.location, href: undefined },
  ]

  return (
    <section id="contact" className="py-24 bg-[var(--muted)]/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <SectionHeading
          eyebrow="Reach out"
          title="Contact"
          description="Open to full-time roles, freelance projects, and collaborations. Let's build something great."
        />

        {/* Contact rail */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {contactItems.map(item => (
            <ContactCard key={item.label} {...item} />
          ))}
        </div>

        {/* Form */}
        <SurfaceCard padded hover={false} className="p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <p className="text-xs font-mono text-[var(--primary)] tracking-widest uppercase">
              Send a message
            </p>
            <button
              type="button"
              onClick={() => setShowCalendar(v => !v)}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              {showCalendar ? "Hide scheduler" : "Prefer a call? Book a time"}
            </button>
          </div>

          <ContactForm />
        </SurfaceCard>

        {/* Collapsible calendar */}
        {showCalendar && (
          <div className="mt-6">
            <SurfaceCard hover={false} className="p-2">
              <div
                className="calendly-inline-widget rounded-xl overflow-hidden w-full"
                data-url={portfolioData.calendly}
                style={{ minWidth: "280px", height: "640px" }}
              />
              <Script
                src="https://assets.calendly.com/assets/external/widget.js"
                strategy="lazyOnload"
              />
            </SurfaceCard>
          </div>
        )}
      </div>
    </section>
  )
}
