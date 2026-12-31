import { cn } from "@/lib/utils"

type TagProps = {
  children: React.ReactNode
  size?: "sm" | "md"
}

/** Small outlined label, e.g. a tech-stack entry on a project card. */
export function Tag({ children, size = "sm" }: TagProps) {
  return (
    <span
      className={cn(
        "font-medium rounded-full border border-[var(--border)] bg-[var(--muted)]/50 text-[var(--muted-foreground)]",
        size === "sm" ? "text-[10px] px-2 py-0.5" : "text-[11px] px-2.5 py-1",
      )}
    >
      {children}
    </span>
  )
}
