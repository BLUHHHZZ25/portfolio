// Abstract street map with a delivery route, used as banner artwork. Streets are
// the gaps between blocks, so the route is built from the same offsets and always
// runs down the middle of a street.

const GAP = 10
const COLUMNS = [84, 62, 104, 70, 92, 58, 110, 76, 66, 98, 72, 88, 60, 102, 78]
const ROWS = [54, 40, 62, 46, 58, 42, 56, 48]
const ORIGIN = { x: -120, y: -110 }

function offsets(sizes: number[], start: number) {
  const starts: number[] = []
  let at = start
  for (const size of sizes) {
    starts.push(at)
    at += size + GAP
  }
  return starts
}

const xs = offsets(COLUMNS, ORIGIN.x)
const ys = offsets(ROWS, ORIGIN.y)

/** Centre of the street to the left of a column / above a row. */
const streetX = (column: number) => xs[column] - GAP / 2
const streetY = (row: number) => ys[row] - GAP / 2

const PARK = { column: 9, row: 2 }

const route = [
  [7, 5],
  [9, 5],
  [9, 4],
  [10, 4],
  [10, 3],
].map(([column, row]) => ({ x: streetX(column), y: streetY(row) }))

const start = route[0]
const end = route[route.length - 1]

export function RouteMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 880 240"
      preserveAspectRatio="xMaxYMid slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="880" height="240" fill="var(--map-street)" />
      <g transform="rotate(-9 640 120)">
        {ROWS.map((height, row) =>
          COLUMNS.map((width, column) => (
            <rect
              key={`${column}-${row}`}
              x={xs[column]}
              y={ys[row]}
              width={width}
              height={height}
              rx="4"
              fill={column === PARK.column && row === PARK.row ? "var(--map-park)" : "var(--map-block)"}
            />
          )),
        )}
        <polyline
          points={route.map(p => `${p.x},${p.y}`).join(" ")}
          pathLength="1"
          className="route-line"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={start.x} cy={start.y} r="7" fill="var(--background)" stroke="var(--primary)" strokeWidth="4" />
        <circle cx={end.x} cy={end.y} r="16" fill="var(--primary)" opacity="0.2" />
        <circle cx={end.x} cy={end.y} r="7.5" fill="var(--primary)" stroke="var(--background)" strokeWidth="2.5" />
      </g>
    </svg>
  )
}
