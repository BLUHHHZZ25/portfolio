/** Pulsing green "available" indicator. */
export function StatusDot() {
  return (
    <span className="relative flex w-2 h-2">
      <span className="absolute inset-0 rounded-full bg-emerald-400 pulse-dot" />
      <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
    </span>
  )
}
