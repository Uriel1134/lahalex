import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment LAHALEX collecte, utilise et protège vos données personnelles.",
  alternates: { canonical: "/politique-confidentialite" },
  openGraph: { title: "Politique de confidentialité | LAHALEX", description: "Comment LAHALEX collecte, utilise et protège vos données personnelles.", url: "/politique-confidentialite" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
