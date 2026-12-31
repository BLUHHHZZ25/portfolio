"use client"

import { useState } from "react"
import Image, { type ImageProps } from "next/image"

type FallbackImageProps = Omit<ImageProps, "onError"> & {
  /** Shown in place of the image if it fails to load. */
  fallback: React.ReactNode
}

export function FallbackImage({ fallback, alt, ...props }: FallbackImageProps) {
  const [failed, setFailed] = useState(false)
  if (failed) return fallback
  return <Image alt={alt} {...props} onError={() => setFailed(true)} />
}
