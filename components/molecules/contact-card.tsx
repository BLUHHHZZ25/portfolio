import type { LucideIcon } from "lucide-react"
import { SurfaceCard } from "@/components/atoms/surface-card"

type ContactCardProps = {
  icon: LucideIcon
  label: string
  value: string
  /** Makes the whole card a link when set. */
  href?: string
}

export function ContactCard({ icon: Icon, label, value, href }: ContactCardProps) {
  const card = (
    <SurfaceCard padded className="h-full">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
          <Icon className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-[var(--muted-foreground)]">{label}</p>
          <p className="text-sm font-medium truncate">{value}</p>
        </div>
      </div>
    </SurfaceCard>
  )

  return href ? (
    <a href={href} className="block focus-visible:outline-none">
      {card}
    </a>
  ) : (
    <div>{card}</div>
  )
}
