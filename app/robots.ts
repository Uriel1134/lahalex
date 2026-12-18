import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/connexion", "/lahalex-connexion", "/devenir-auteur-form"] },
    sitemap: "https://www.lahalex.com/sitemap.xml",
    host: "https://www.lahalex.com",
  }
}
