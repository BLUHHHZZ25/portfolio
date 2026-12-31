import type { LucideIcon } from "lucide-react"

type ContactCardProps = {
  icon: LucideIcon
  label: string
  value: string
  href?: string
}

/** Icon, label, and value on one row. The value links when `href` is set. */
export function ContactCard({ icon: Icon, label, value, href }: ContactCardProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        {href ? (
          <a href={href} className="inline-block break-words py-1 text-sm font-medium transition-colors hover:text-primary">
            {value}
          </a>
        ) : (
          <p className="py-1 text-sm font-medium">{value}</p>
        )}
      </div>
    </div>
  )
}
