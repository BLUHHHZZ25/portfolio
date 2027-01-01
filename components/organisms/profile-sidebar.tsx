import Image from "next/image"
import { Briefcase, Calendar, Clock, Download, Github, Mail, MapPin, Phone } from "lucide-react"
import { portfolioData } from "@/app/data"
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/atoms/brand-icons"
import { Button } from "@/components/atoms/button"
import { IconLink } from "@/components/atoms/icon-link"
import { LocalTime } from "@/components/atoms/local-time"
import { LookAtCursor } from "@/components/atoms/look-at-cursor"
import { StatusDot } from "@/components/atoms/status-dot"
import { githubLogin } from "@/lib/github"
import { images } from "@/public/images"

const { calendly, email, experience, location, name, phone, resume, social, timeZone, title } =
  portfolioData

const links = [
  { label: email, href: `mailto:${email}`, icon: Mail },
  { label: phone, href: `tel:${phone}`, icon: Phone },
  { label: "Book a call", href: calendly, icon: Calendar, external: true },
]

const socialLinks = [
  { label: "GitHub", href: social.github, icon: Github },
  { label: "LinkedIn", href: social.linkedin, icon: LinkedInIcon },
  { label: "Facebook", href: social.facebook, icon: FacebookIcon },
  { label: "Instagram", href: social.instagram, icon: InstagramIcon },
]

export function ProfileSidebar() {
  return (
    <aside
      aria-label="Profile"
      className="lg:sticky lg:top-14 lg:max-h-[calc(100dvh-3.5rem)] lg:-mx-1 lg:self-start lg:overflow-y-auto lg:px-1 lg:py-8 lg:[scrollbar-width:thin]"
    >
      <div className="flex items-center gap-4 lg:block">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-full border border-border bg-[var(--primary-solid)] sm:size-28 lg:size-56 [@media(max-height:860px)]:lg:size-36">
          {/* A little wider than the circle, so turning the photo never shows its bottom edge. */}
          <LookAtCursor className="absolute -inset-x-[5%] top-0 aspect-square">
            <Image
              src={images.avatar}
              alt={`Portrait of ${name}`}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 1023px) 124px, 247px"
              className="object-cover"
            />
          </LookAtCursor>
        </div>
        <div className="min-w-0 lg:mt-5">
          <h1 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl">{name}</h1>
          <p className="mt-1 font-mono text-sm text-muted-foreground">{githubLogin(social.github)}</p>
          <p className="mt-2 text-base lg:mt-3">{title}</p>
        </div>
      </div>

      <p className="mt-4 inline-flex items-center gap-2 text-sm">
        <StatusDot />
        Open to opportunities
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button asChild>
          <a href="#contact">Get in touch</a>
        </Button>
        <Button variant="outline" asChild>
          <a href={resume} download>
            <Download className="size-4" />
            Résumé
          </a>
        </Button>
      </div>

      <ul className="mt-3 grid gap-x-6 text-sm lg:gap-y-2 sm:grid-cols-2 lg:grid-cols-1">
        <li className="flex min-h-11 items-center gap-2.5 lg:min-h-6 lg:items-start">
          <Briefcase className="size-4 shrink-0 text-muted-foreground lg:mt-0.5" aria-hidden="true" />
          {experience[0].company}
        </li>
        <li className="flex min-h-11 items-center gap-2.5 lg:min-h-6 lg:items-start">
          <MapPin className="size-4 shrink-0 text-muted-foreground lg:mt-0.5" aria-hidden="true" />
          {location}
        </li>
        <li className="flex min-h-11 items-center gap-2.5 lg:min-h-6 lg:items-start">
          <Clock className="size-4 shrink-0 text-muted-foreground lg:mt-0.5" aria-hidden="true" />
          <span>
            <LocalTime timeZone={timeZone} /> <span className="text-muted-foreground">(UTC+8)</span>
          </span>
        </li>
        {links.map(({ label, href, icon: Icon, external }) => (
          <li key={label} className="min-w-0">
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="group inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-sm transition-colors hover:text-primary lg:min-h-6"
            >
              <span className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary">
                <Icon className="size-4" />
              </span>
              <span className="truncate">{label}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex gap-2 border-t border-border pt-5 lg:mt-5">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <IconLink
            key={label}
            href={href}
            label={label}
            external
            className="inline-flex size-11 items-center justify-center rounded-md border border-border hover:border-primary hover:text-primary lg:size-10"
          >
            <Icon className="size-4" />
          </IconLink>
        ))}
      </div>
    </aside>
  )
}
