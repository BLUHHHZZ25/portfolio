"use client"

import { useSyncExternalStore } from "react"

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 10_000)
  return () => clearInterval(id)
}

/** Current time in a time zone. Empty on the server, where "now" would be stale. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => new Date().toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" }),
    () => "",
  )
  return <span className="tabular-nums">{time}</span>
}
