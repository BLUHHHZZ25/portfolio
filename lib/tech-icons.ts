import { svgs } from "@/public/svgs"

type TechIcon = {
  src: string
  /** Near-black mark that has to be inverted in dark mode. */
  mono?: boolean
}

const icons: Record<string, TechIcon> = {
  javascript: { src: svgs.javascript },
  typescript: { src: svgs.typescript },
  python: { src: svgs.python },
  php: { src: svgs.php },
  react: { src: svgs.react },
  reactnative: { src: svgs.react },
  "next.js": { src: svgs.nextjs, mono: true },
  html5: { src: svgs.html5 },
  html: { src: svgs.html5 },
  css: { src: svgs.css3 },
  tailwindcss: { src: svgs.tailwindcss },
  bootstrap: { src: svgs.bootstrap },
  jquery: { src: svgs.jquery },
  "node.js": { src: svgs.nodejs },
  "express.js": { src: svgs.express, mono: true },
  fastapi: { src: svgs.fastapi },
  postgresql: { src: svgs.postgresql },
  mysql: { src: svgs.mysql },
  supabase: { src: svgs.supabase },
  firebase: { src: svgs.firebase },
  jest: { src: svgs.jest },
  redux: { src: svgs.redux },
  zustand: { src: svgs.zustand },
  cloudflare: { src: svgs.cloudflare },
  wordpress: { src: "/brand/wordpress.svg", mono: true },
  elementor: { src: "/brand/elementor.svg", mono: true },
  webflow: { src: svgs.webflow },
}

/** Logo for a technology name. Ignores case and spaces ("Tailwind CSS" = "TailwindCSS"). */
export function getTechIcon(name: string): TechIcon | undefined {
  return icons[name.toLowerCase().replace(/\s+/g, "")]
}
