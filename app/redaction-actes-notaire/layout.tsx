import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rédaction d'actes notariés",
  description: "Modèles d'actes notariés conformes et mis à jour, avec LAHALEX Notaire.",
  alternates: { canonical: "/redaction-actes-notaire" },
  openGraph: { title: "Rédaction d'actes notariés | LAHALEX", description: "Modèles d'actes notariés conformes et mis à jour, avec LAHALEX Notaire.", url: "/redaction-actes-notaire" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
