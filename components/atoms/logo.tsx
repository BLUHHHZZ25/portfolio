import { cn } from "@/lib/utils"
import { LOGO_PATH, LOGO_VIEWBOX } from "@/lib/logo"

/** The block "R", in the current text color. Decorative: always pair it with a text label. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} aria-hidden="true">
      <path d={LOGO_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

/** Mark + name, used in the navbar. */
export function Logo({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-foreground", className)}>
      <LogoMark className="size-[22px] shrink-0" />
      <span className="text-[15px] font-semibold tracking-tight">{name}</span>
    </span>
  )
}
