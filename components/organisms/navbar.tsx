"use client"

import { useEffect, useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { portfolioData } from "@/app/data"
import { Logo } from "@/components/atoms/logo"
import { ThemeToggle } from "@/components/molecules/theme-toggle"
import { navLinks } from "@/lib/nav-links"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>("about")

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // Scroll-spy
  useEffect(() => {
    const sections = navLinks
      .map(l => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    // Fires when a section crosses a line 45% down the screen. The active section
    // is then read from positions, so jumping past several at once stays correct.
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.45
        const current = sections.findLast(s => s.getBoundingClientRect().top <= line)
        setActiveId((current ?? sections[0]).id)
      },
      { rootMargin: "-45% 0px -54% 0px" },
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1216px] items-center gap-8 px-4 sm:px-6">
        <a href="#top" aria-label={`${portfolioData.shortName}, home`} className="inline-flex rounded-md">
          <Logo name={portfolioData.shortName} />
        </a>

        {/* Desktop links */}
        <ul className="hidden h-full items-center gap-1 md:flex">
          {navLinks.map(link => {
            const isActive = activeId === link.id
            return (
              <li key={link.href} className="flex h-full items-center">
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-accent",
                    isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-[11px] h-0.5 bg-primary" />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {navLinks.map(link => {
            const isActive = activeId === link.id
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block rounded-md px-3 py-2.5 text-base transition-colors",
                    isActive ? "bg-accent font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
          <li>
            <a
              href={portfolioData.resume}
              download
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-md border border-border px-3 py-2.5 text-base font-medium"
            >
              <Download className="size-4 shrink-0" />
              Download résumé
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}
