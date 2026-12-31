"use client"

import { useRef, useState } from "react"
import type { ContributionDay } from "@/lib/github"

const CELL = 11
const STEP = 14
const LEFT = 30
const TOP = 20

// Upper bounds chosen from the real spread of active days (roughly its quartiles).
const levels = [
  { label: "0", max: 0 },
  { label: "1–9", max: 9 },
  { label: "10–24", max: 24 },
  { label: "25–59", max: 59 },
  { label: "60+", max: Infinity },
]
const levelOf = (count: number) => levels.findIndex(level => count <= level.max)

const utc = (date: string) => new Date(`${date}T00:00:00Z`)
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" })
const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})
const describe = ({ count }: ContributionDay) =>
  `${count.toLocaleString("en-US")} ${count === 1 ? "contribution" : "contributions"}`

type Tooltip = { index: number; x: number; y: number }

export function ContributionGraph({ days }: { days: ContributionDay[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)
  const [selected, setSelected] = useState(days.length - 1)

  const firstWeekday = utc(days[0].date).getUTCDay()
  const cells = days.map((day, index) => ({
    day,
    x: LEFT + Math.floor((index + firstWeekday) / 7) * STEP,
    y: TOP + ((index + firstWeekday) % 7) * STEP,
  }))
  const width = cells[cells.length - 1].x + CELL
  const height = TOP + 7 * STEP

  // Label a month at its first full week, skipping one that would collide with the previous label.
  const monthLabels: { x: number; text: string }[] = []
  for (const { day, x } of cells) {
    if (!day.date.endsWith("-01")) continue
    const previous = monthLabels[monthLabels.length - 1]
    if ((!previous || x - previous.x >= STEP * 3) && x < width - STEP) {
      monthLabels.push({ x, text: monthFormat.format(utc(day.date)) })
    }
  }

  function show(index: number) {
    const root = rootRef.current
    const cell = root?.querySelector(`[data-index="${index}"]`)
    if (!root || !cell) return
    const rootBox = root.getBoundingClientRect()
    const box = cell.getBoundingClientRect()
    const x = box.left + box.width / 2 - rootBox.left
    setTooltip({
      index,
      x: Math.min(Math.max(x, 84), rootBox.width - 84),
      y: box.top - rootBox.top,
    })
  }

  function handlePointerMove(e: React.PointerEvent) {
    const index = (e.target as Element).getAttribute("data-index")
    if (index) show(Number(index))
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    const move = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key]
    let next = selected
    if (move) next = selected + move
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = days.length - 1
    else return
    e.preventDefault()
    next = Math.min(Math.max(next, 0), days.length - 1)
    setSelected(next)
    rootRef.current?.querySelector(`[data-index="${next}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" })
    show(next)
  }

  const active = tooltip && days[tooltip.index]

  return (
    <div ref={rootRef} className="relative">
      <div
        // Start narrow screens at the most recent weeks.
        ref={el => {
          if (el) el.scrollLeft = el.scrollWidth
        }}
        role="slider"
        tabIndex={0}
        aria-label="Contributions by day. Arrow keys move between days."
        aria-valuemin={0}
        aria-valuemax={days.length - 1}
        aria-valuenow={selected}
        aria-valuetext={`${describe(days[selected])} on ${dayFormat.format(utc(days[selected].date))}`}
        onKeyDown={handleKeyDown}
        onFocus={e => e.target.matches(":focus-visible") && show(selected)}
        onBlur={() => setTooltip(null)}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTooltip(null)}
        onScroll={() => setTooltip(null)}
        className="overflow-x-auto rounded-sm"
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="block w-full min-w-[680px]" aria-hidden="true">
          <g className="fill-muted-foreground text-[10px]">
            {monthLabels.map(label => (
              <text key={label.x} x={label.x} y="10">
                {label.text}
              </text>
            ))}
            {["Mon", "Wed", "Fri"].map((name, i) => (
              <text key={name} x="0" y={TOP + (i * 2 + 1) * STEP + 9}>
                {name}
              </text>
            ))}
          </g>
          {cells.map(({ day, x, y }, index) => (
            <g key={day.date}>
              <rect
                x={x}
                y={y}
                width={CELL}
                height={CELL}
                rx="2.5"
                fill={`var(--graph-${levelOf(day.count)})`}
                stroke={tooltip?.index === index ? "var(--foreground)" : "none"}
                strokeWidth="1.5"
              />
              {/* Hit area includes the gap, so there are no dead zones between cells. */}
              <rect
                data-index={index}
                x={x - (STEP - CELL) / 2}
                y={y - (STEP - CELL) / 2}
                width={STEP}
                height={STEP}
                fill="transparent"
              />
            </g>
          ))}
        </svg>
      </div>

      {active && (
        <div
          role="presentation"
          style={{ left: tooltip.x, top: tooltip.y }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+6px)] whitespace-nowrap rounded-md border border-border bg-background px-2.5 py-1.5 text-xs shadow-md"
        >
          <span className="font-semibold">{describe(active)}</span>
          <span className="text-muted-foreground"> · {dayFormat.format(utc(active.date))}</span>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span>Contributions per day</span>
        {levels.map((level, i) => (
          <span key={level.label} className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-[11px] rounded-[2.5px]"
              style={{ background: `var(--graph-${i})` }}
            />
            {level.label}
          </span>
        ))}
      </div>
    </div>
  )
}
