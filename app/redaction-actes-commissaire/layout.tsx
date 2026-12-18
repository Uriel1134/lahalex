import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rédaction d'actes pour commissaires de justice",
  description: "Modèles d'actes conformes et mis à jour pour les commissaires de justice, avec LAHALEX.",
  alternates: { canonical: "/redaction-actes-commissaire" },
  openGraph: { title: "Rédaction d'actes pour commissaires de justice | LAHALEX", description: "Modèles d'actes conformes et mis à jour pour les commissaires de justice, avec LAHALEX.", url: "/redaction-actes-commissaire" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
