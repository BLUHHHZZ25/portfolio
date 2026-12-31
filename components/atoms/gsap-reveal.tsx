"use client"

import { useEffect, useRef } from "react"

type GsapRevealProps = {
  children: React.ReactNode
  className?: string
  as?: "div" | "section"
}

/**
 * Fades in every descendant marked `data-reveal` as it scrolls into view.
 *
 * GSAP is loaded after the page is idle, so it never delays the first render.
 * Only elements still below the screen are hidden: hiding ones the visitor can
 * already see would make them flash. Without JS, or with reduced motion, nothing
 * is hidden at all.
 */
export function GsapReveal({ children, className, as: As = "div" }: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    let cleanup: (() => void) | undefined

    async function start() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)

      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const below = gsap.utils
          .toArray<HTMLElement>("[data-reveal]", ref.current)
          .filter(el => el.getBoundingClientRect().top > window.innerHeight)
        if (below.length === 0) return

        gsap.set(below, { opacity: 0, y: 12 })
        ScrollTrigger.batch(below, {
          start: "top 96%",
          once: true,
          onEnter: batch =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.3,
              ease: "power2.out",
              stagger: 0.04,
              overwrite: true,
              clearProps: "opacity,transform",
            }),
        })
      })
      cleanup = () => mm.revert()
    }

    // Safari has no requestIdleCallback.
    const hasIdle = "requestIdleCallback" in window
    const handle = hasIdle ? window.requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 300)

    return () => {
      cancelled = true
      if (hasIdle) window.cancelIdleCallback(handle as number)
      else clearTimeout(handle)
      cleanup?.()
    }
  }, [])

  return (
    <As ref={ref as React.RefObject<HTMLDivElement>} className={className}>
      {children}
    </As>
  )
}
