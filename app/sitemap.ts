import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site"
import { portfolioData } from "./data"

// Google ignores <priority> and <changefreq>, and only trusts <lastmod> when it
// matches real edits, so this uses the content date rather than the build time.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: portfolioData.updatedAt }]
}
