import { Link2 } from "lucide-react"

type SectionHeadingProps = {
  /** id of the section this heading belongs to; makes the title a permalink. */
  anchor: string
  title: string
  description?: string
}

/** README-style heading: title over a full-width rule, with a permalink on hover. */
export function SectionHeading({ anchor, title, description }: SectionHeadingProps) {
  return (
    <div data-reveal className="mb-6">
      <h2 className="border-b border-border pb-2 text-2xl font-semibold tracking-tight">
        <a href={`#${anchor}`} className="group inline-flex items-center gap-2 rounded-sm">
          {title}
          <Link2
            aria-hidden="true"
            className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        </a>
      </h2>
      {description && (
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}
