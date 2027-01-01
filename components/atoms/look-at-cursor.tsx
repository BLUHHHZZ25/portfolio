"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

const MAX_TILT = 26 // degrees
const MAX_SHIFT = 6 // percent of the photo
const REACH = 260 // px from the photo's center at which it has turned halfway

/**
 * Turns its children toward the mouse, as a flat card would turn. Writes the
 * transform straight to the element and lets a CSS transition smooth it, so
 * moving the mouse never re-renders React or keeps an animation loop running.
 *
 * Off for touch screens and reduced motion. The parent needs `overflow-hidden`.
 */
export function LookAtCursor({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const frame = el?.parentElement
    if (!el || !frame) return

    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    )
    let request = 0
    let mouseX = 0
    let mouseY = 0

    const turn = () => {
      request = 0
      const box = frame.getBoundingClientRect()
      const dx = mouseX - (box.left + box.width / 2)
      const dy = mouseY - (box.top + box.height / 2)
      const reach = Math.hypot(dx, dy) + REACH
      const x = dx / reach
      const y = dy / reach
      el.style.transform = `perspective(500px) translate(${x * MAX_SHIFT}%, ${y * MAX_SHIFT}%) rotateX(${-y * MAX_TILT}deg) rotateY(${x * MAX_TILT}deg)`
    }
    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX
      mouseY = event.clientY
      request ||= requestAnimationFrame(turn)
    }
    const faceForward = () => {
      cancelAnimationFrame(request)
      request = 0
      el.style.transform = ""
    }
    const stop = () => {
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", faceForward)
      faceForward()
    }
    const sync = () => {
      stop()
      if (!allowed.matches) return
      window.addEventListener("pointermove", onMove, { passive: true })
      document.documentElement.addEventListener("pointerleave", faceForward)
    }

    sync()
    allowed.addEventListener("change", sync)
    return () => {
      allowed.removeEventListener("change", sync)
      stop()
    }
  }, [])

  return (
    <div ref={ref} className={cn("transition-transform duration-300 ease-out motion-reduce:transition-none", className)}>
      {children}
    </div>
  )
}
