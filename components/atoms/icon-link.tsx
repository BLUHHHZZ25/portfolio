import { cn } from "@/lib/utils"

type IconLinkProps = {
  href: string
  /** Accessible name — the link's only content is an icon. */
  label: string
  /** Open in a new tab. */
  external?: boolean
  className?: string
  children: React.ReactNode
}

/** Icon-only link. Hover color, padding, and focus styles come from `className`. */
export function IconLink({ href, label, external = false, className, children }: IconLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className={cn("text-[var(--muted-foreground)] transition-colors", className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  )
}
