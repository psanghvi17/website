import type { MetadataRoute } from "next"
import { site } from "@/lib/profile"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/` }, { url: `${site.url}/resume/` }, { url: `${site.url}/teaching/` }]
}
