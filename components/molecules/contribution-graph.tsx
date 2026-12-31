"use client"

import { memo, useLayoutEffect, useRef, useState } from "react"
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

const cellPosition = (slot: number) => ({ x: LEFT + Math.floor(slot / 7) * STEP, y: TOP + (slot % 7) * STEP })

/**
 * The static part of the graph. Memoized so hovering never redraws it, and drawn
 * as one path per color instead of an element per day, which halves the page's DOM.
 * Each day is a 6px square with a 5px round-joined stroke: an 11px rounded cell.
 */
const Heatmap = memo(function Heatmap({ days, firstWeekday, width }: { days: ContributionDay[]; firstWeekday: number; width: number }) {
  const paths = levels.map(() => "")
  // Label a month at its first full week, skipping one that would collide with the previous label.
  const monthLabels: { x: number; text: string }[] = []

  days.forEach((day, index) => {
    const { x, y } = cellPosition(index + firstWeekday)
    paths[levelOf(day.count)] += `M${x + 2.5} ${y + 2.5}h6v6h-6z`

    if (!day.date.endsWith("-01")) return
    const previous = monthLabels[monthLabels.length - 1]
    if ((!previous || x - previous.x >= STEP * 3) && x < width - STEP) {
      monthLabels.push({ x, text: monthFormat.format(utc(day.date)) })
    }
  })

  return (
    <>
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
      {paths.map((d, i) => (
        <path
          key={levels[i].label}
          d={d}
          fill={`var(--graph-${i})`}
          stroke={`var(--graph-${i})`}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      ))}
    </>
  )
})

export function ContributionGraph({ days }: { days: ContributionDay[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)
  const [selected, setSelected] = useState(days.length - 1)

  const firstWeekday = utc(days[0].date).getUTCDay()
  const width = cellPosition(days.length - 1 + firstWeekday).x + CELL
  const height = TOP + 7 * STEP

  // Start narrow screens at the most recent weeks.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    if (scroller) scroller.scrollLeft = scroller.scrollWidth
  }, [])

  function show(index: number) {
    const root = rootRef.current
    const svg = svgRef.current
    if (!root || !svg) return
    const rootBox = root.getBoundingClientRect()
    const box = svg.getBoundingClientRect()
    const scale = box.width / width
    const cell = cellPosition(index + firstWeekday)
    const x = box.left - rootBox.left + (cell.x + CELL / 2) * scale
    setTooltip({
      index,
      x: Math.min(Math.max(x, 84), rootBox.width - 84),
      y: box.top - rootBox.top + cell.y * scale,
    })
  }

  function handlePointer(e: React.PointerEvent) {
    const svg = svgRef.current
    if (!svg) return
    const box = svg.getBoundingClientRect()
    const scale = width / box.width
    // Each cell owns half the gap around it, so there are no dead zones between cells.
    const half = (STEP - CELL) / 2
    const column = Math.floor(((e.clientX - box.left) * scale - LEFT + half) / STEP)
    const row = Math.floor(((e.clientY - box.top) * scale - TOP + half) / STEP)
    const index = column * 7 + row - firstWeekday
    if (column < 0 || row < 0 || row > 6 || !days[index]) setTooltip(null)
    else if (index !== tooltip?.index) show(index)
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

    const scroller = scrollerRef.current
    if (scroller) {
      const left = (cellPosition(next + firstWeekday).x * scroller.scrollWidth) / width
      if (left < scroller.scrollLeft) scroller.scrollLeft = left - STEP
      else if (left + STEP * 2 > scroller.scrollLeft + scroller.clientWidth) {
        scroller.scrollLeft = left + STEP * 2 - scroller.clientWidth
      }
      scroller.scrollIntoView({ block: "nearest" })
    }
    show(next)
  }

  const active = tooltip && days[tooltip.index]
  const activeCell = tooltip && cellPosition(tooltip.index + firstWeekday)

  return (
    <div ref={rootRef} className="relative">
      <div
        ref={scrollerRef}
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
        onPointerDown={handlePointer}
        onPointerMove={handlePointer}
        // A finger "leaves" as soon as it lifts; keep the tooltip so a tap can be read.
        onPointerLeave={e => e.pointerType === "mouse" && setTooltip(null)}
        onScroll={e => (e.currentTarget.matches(":focus-visible") ? show(selected) : setTooltip(null))}
        className="overflow-x-auto rounded-sm"
      >
        <svg ref={svgRef} viewBox={`0 0 ${width} ${height}`} className="block w-full min-w-[680px]" aria-hidden="true">
          <Heatmap days={days} firstWeekday={firstWeekday} width={width} />
          {activeCell && (
            <rect
              x={activeCell.x}
              y={activeCell.y}
              width={CELL}
              height={CELL}
              rx="2.5"
              fill="none"
              stroke="var(--foreground)"
              strokeWidth="1.5"
            />
          )}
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
