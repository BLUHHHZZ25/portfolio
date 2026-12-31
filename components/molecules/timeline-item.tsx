import type { LucideIcon } from "lucide-react"
import { SurfaceCard } from "@/components/atoms/surface-card"
import { cn } from "@/lib/utils"

type TimelineItemProps = {
  icon: LucideIcon
  title: string
  subtitle: string
  period: string
  highlights?: string[]
  /** `primary` = gradient marker + larger title; `secondary` = tinted marker. */
  variant?: "primary" | "secondary"
}

/** One entry of a vertical timeline. Render inside an `<ol>` with a left border. */
export function TimelineItem({
  icon: Icon,
  title,
  subtitle,
  period,
  highlights,
  variant = "primary",
}: TimelineItemProps) {
  const isPrimary = variant === "primary"

  return (
    <li className="relative pl-6 md:pl-8">
      <span
        aria-hidden="true"
        className={cn(
          "absolute -left-[11px] md:-left-[13px] top-1.5 w-5 h-5 md:w-6 md:h-6 rounded-full ring-4 ring-[var(--background)] flex items-center justify-center",
          isPrimary
            ? "brand-gradient-bg"
            : "bg-[var(--primary)]/10 border border-[var(--primary)]/40",
        )}
      >
        <Icon
          className={cn(
            "w-2.5 h-2.5 md:w-3 md:h-3",
            isPrimary ? "text-white" : "text-[var(--primary)]",
          )}
        />
      </span>

      <SurfaceCard data-reveal padded hover={false}>
        <div
          className={cn(
            "flex flex-wrap items-start justify-between gap-3",
            highlights && "mb-4",
          )}
        >
          <div>
            {/* Size first: tailwind-merge drops a leading-* that precedes a text-* size. */}
            <h3 className={cn(isPrimary ? "text-lg" : "text-base", "font-bold leading-tight")}>
              {title}
            </h3>
            <p className="text-sm font-medium text-[var(--muted-foreground)] mt-0.5">{subtitle}</p>
          </div>
          <span className="text-xs font-mono text-[var(--muted-foreground)] bg-[var(--muted)] px-2.5 py-1 rounded-md whitespace-nowrap">
            {period}
          </span>
        </div>
        {highlights && (
          <ul className="space-y-2">
            {highlights.map(item => (
              <li
                key={item}
                className="flex gap-2 text-sm text-[var(--muted-foreground)] leading-relaxed"
              >
                <span className="text-[var(--primary)] mt-0.5 shrink-0" aria-hidden="true">
                  ▸
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </SurfaceCard>
    </li>
  )
}
