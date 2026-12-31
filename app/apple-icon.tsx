import { ImageResponse } from "next/og"
import { LOGO_ICON_COLORS, LOGO_PATH, LOGO_VIEWBOX } from "@/lib/logo"

// Square corners: iOS applies its own mask.
export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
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
        }}
      >
        <svg width={size.width * 0.56} height={size.height * 0.56} viewBox={LOGO_VIEWBOX}>
          <path d={LOGO_PATH} fill={LOGO_ICON_COLORS.mark} fillRule="evenodd" />
        </svg>
      </div>
    ),
    size,
  )
}
