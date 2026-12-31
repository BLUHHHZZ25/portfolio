import { Github, Linkedin, Mail, ArrowUp } from "lucide-react"
import { portfolioData } from "@/app/data"
import { IconLink } from "@/components/atoms/icon-link"
import { Logo } from "@/components/atoms/logo"
import { navLinks } from "@/lib/nav-links"

const iconLinkStyles = "p-2 rounded-md hover:text-[var(--foreground)] hover:bg-[var(--muted)]"

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--muted)]/20">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
          <div className="space-y-2">
            <Logo />
            <p className="text-xs text-[var(--muted-foreground)]">
              © {year} {portfolioData.name}. Built with Next.js, Tailwind, and shadcn/ui.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <IconLink href={portfolioData.social.github} label="GitHub" external className={iconLinkStyles}>
              <Github className="w-4 h-4" />
            </IconLink>
            <IconLink href={portfolioData.social.linkedin} label="LinkedIn" external className={iconLinkStyles}>
              <Linkedin className="w-4 h-4" />
            </IconLink>
            <IconLink href={`mailto:${portfolioData.email}`} label="Email" className={iconLinkStyles}>
              <Mail className="w-4 h-4" />
            </IconLink>
            <IconLink href="#about" label="Back to top" className={iconLinkStyles}>
              <ArrowUp className="w-4 h-4" />
            </IconLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
