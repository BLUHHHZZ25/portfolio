import { ImageResponse } from "next/og"
import { LOGO_ICON_COLORS, LOGO_PATH, LOGO_VIEWBOX } from "@/lib/logo"

// Google Search asks for a favicon larger than 48px; browsers scale it down for tabs.
export const size = { width: 96, height: 96 }
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: LOGO_ICON_COLORS.background,
          borderRadius: 18,
        }}
      >
        <svg width={size.width * 0.72} height={size.height * 0.72} viewBox={LOGO_VIEWBOX}>
          <path d={LOGO_PATH} fill={LOGO_ICON_COLORS.mark} fillRule="evenodd" />
        </svg>
      </div>
    ),
    size,
  )
}
