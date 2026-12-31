type TimelineItemProps = {
  title: string
  subtitle: string
  period: string
  highlights?: string[]
}

/** One dated entry: period in a left rail, details on the right. Render inside an `<ol>`. */
export function TimelineItem({ title, subtitle, period, highlights }: TimelineItemProps) {
  return (
    <li
      data-reveal
      className="grid gap-x-6 gap-y-1 border-t border-border py-6 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[148px_minmax(0,1fr)]"
    >
      <p className="font-mono text-xs leading-6 text-muted-foreground">{period}</p>
      <div>
        <h3 className="text-base font-semibold leading-6">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
        {highlights && (
          <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed marker:text-muted-foreground">
            {highlights.map(item => (
              <li key={item} className="max-w-[72ch] pl-1">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}
