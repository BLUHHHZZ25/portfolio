import Image from "next/image"
import { getTechIcon } from "@/lib/tech-icons"

type TechIconProps = {
  name: string
  size?: number
}

/** Decorative logo for a technology. Renders nothing when there is no logo for it. */
export function TechIcon({ name, size = 18 }: TechIconProps) {
  const icon = getTechIcon(name)
  if (!icon) return null
  return (
    <Image
      src={icon.src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      className={icon.mono ? "badge-mono-logo" : undefined}
    />
  )
}
