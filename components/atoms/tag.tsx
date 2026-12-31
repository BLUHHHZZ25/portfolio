type TagProps = {
  children: React.ReactNode
}

/** Small outlined label, e.g. a tech-stack entry on a project card. */
export function Tag({ children }: TagProps) {
  return (
    <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
      {children}
    </span>
  )
}
