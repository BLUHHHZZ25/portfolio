import { BookOpen } from "lucide-react"

type ReadmePanelProps = {
  owner: string
  children: React.ReactNode
}

/** Bordered page panel with an "owner / README.md" title bar. */
export function ReadmePanel({ owner, children }: ReadmePanelProps) {
  return (
    <div className="min-w-0 rounded-xl border border-border">
      <p className="flex items-center gap-2 border-b border-border px-4 py-3 font-mono text-xs sm:px-8">
        <BookOpen className="size-4 text-muted-foreground" aria-hidden="true" />
        <span>
          {owner}
          <span className="text-muted-foreground"> / </span>
          README
          <span className="text-muted-foreground">.md</span>
        </span>
      </p>
      {children}
    </div>
  )
}
