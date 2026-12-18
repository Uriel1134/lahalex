import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LAHALEX Commissaire de justice",
  description: "LAHALEX pour commissaires de justice : gestion de l'étude, rédaction d'actes, base juridique et facturation.",
  alternates: { canonical: "/lahalex-commissaire-justice" },
  openGraph: { title: "LAHALEX Commissaire de justice | LAHALEX", description: "LAHALEX pour commissaires de justice : gestion de l'étude, rédaction d'actes, base juridique et facturation.", url: "/lahalex-commissaire-justice" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
