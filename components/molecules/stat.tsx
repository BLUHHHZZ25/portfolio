type StatProps = {
  label: string
  value: string
  detail?: string
}

/** One headline number. Render inside a `<dl>`. */
export function Stat({ label, value, detail }: StatProps) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-2xl font-semibold tracking-tight">{value}</dd>
      {detail && <dd className="text-xs text-muted-foreground">{detail}</dd>}
    </div>
  )
}
