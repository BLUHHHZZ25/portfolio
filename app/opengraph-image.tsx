import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { images } from "@/public/images"
import { LOGO_ICON_COLORS, LOGO_PATH, LOGO_VIEWBOX } from "@/lib/logo"
import { siteUrl } from "@/lib/site"
import { portfolioData } from "./data"

const { location, name, seo, tagline, title } = portfolioData

export const alt = seo.title
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const PHOTO = 320

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", images.avatar), "base64")

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0d1117",
          color: "#e6edf3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, color: "#9aa5b1" }}>
          <svg width="44" height="44" viewBox={LOGO_VIEWBOX}>
            <path d={LOGO_PATH} fill={LOGO_ICON_COLORS.mark} fillRule="evenodd" />
          </svg>
          {new URL(siteUrl).hostname.replace("www.", "")}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 680 }}>
            <div style={{ fontSize: 64, lineHeight: 1.1, letterSpacing: -2 }}>{name}</div>
            <div style={{ marginTop: 20, fontSize: 40, color: "#6ea8ff" }}>{title}</div>
            <div style={{ marginTop: 16, fontSize: 28, lineHeight: 1.4, color: "#9aa5b1" }}>{tagline}</div>
          </div>
          <img
            src={`data:image/jpeg;base64,${photo}`}
            alt=""
            width={PHOTO}
            height={PHOTO}
            style={{ borderRadius: PHOTO / 2 }}
          />
        </div>

        <div style={{ display: "flex", paddingTop: 28, borderTop: "1px solid #2d3640", fontSize: 26, color: "#9aa5b1" }}>
          {location}
        </div>
      </div>
    ),
    size,
  )
}
