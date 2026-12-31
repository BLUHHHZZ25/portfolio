// Single source of truth for the logo, shared by the React <Logo> component and
// the next/og routes (icon, apple-icon, opengraph-image).
//
// A solid block "R" in a 32×32 space: 8-unit stem, slightly thinner horizontals so
// the weight looks even, and a slot for the counter. It is one flat color with no
// thin details, so it stays readable at 16px.
export const LOGO_VIEWBOX = "0 0 32 32"

export const LOGO_PATH =
  "M3 3H19.5A8.5 8.5 0 0 1 23.6 18.95L30 29H20.6L15.2 20H11V29H3ZM11 9.6V14H18.6A2.2 2.2 0 0 0 18.6 9.6Z"

// Icons sit on browser tabs and home screens of any color, so they carry their own background.
export const LOGO_ICON_COLORS = { background: "#0d1117", mark: "#ffffff" } as const
