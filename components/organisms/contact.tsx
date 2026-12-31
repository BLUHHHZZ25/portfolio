"use client"

import { useState } from "react"
import Script from "next/script"
import { Calendar, Mail, MapPin, Phone } from "lucide-react"
import { portfolioData } from "@/app/data"
import { Button } from "@/components/atoms/button"
import { ContactCard } from "@/components/molecules/contact-card"
import { SectionHeading } from "@/components/molecules/section-heading"
import { ContactForm } from "@/components/organisms/contact-form"

const { calendly, email, location, phone } = portfolioData

export function Contact() {
  const [showCalendar, setShowCalendar] = useState(false)

  return (
    <section id="contact" className="px-4 py-12 sm:px-8">
      <SectionHeading
        anchor="contact"
        title="Contact"
        description="Open to full-time roles, freelance projects, and collaborations. Let's build something great."
      />

      <div data-reveal className="grid gap-10 md:grid-cols-[minmax(0,1fr)_288px] md:gap-6">
        <ContactForm />
        <div className="space-y-5 md:border-l md:border-border md:pl-6">
          <ContactCard icon={Mail} label="Email" value={email} href={`mailto:${email}`} />
          <ContactCard icon={Phone} label="Phone" value={phone} href={`tel:${phone}`} />
          <ContactCard icon={MapPin} label="Location" value={location} />
          <Button
            type="button"
            variant="outline"
            aria-expanded={showCalendar}
            onClick={() => setShowCalendar(v => !v)}
            className="w-full"
          >
            <Calendar className="size-4" />
            {showCalendar ? "Hide scheduler" : "Book a call"}
          </Button>
        </div>
      </div>

      {showCalendar && (
        <div className="mt-8 overflow-hidden rounded-lg border border-border">
          <div
            className="calendly-inline-widget w-full"
            data-url={calendly}
            style={{ minWidth: "280px", height: "640px" }}
          />
          <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
        </div>
      )}
    </section>
  )
}
