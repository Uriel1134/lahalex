import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rédaction d'actes pour avocats",
  description: "Plus de 1000 modèles d'actes conformes et mis à jour pour les avocats, avec LAHALEX Avocat.",
  alternates: { canonical: "/redaction-actes-avocat" },
  openGraph: { title: "Rédaction d'actes pour avocats | LAHALEX", description: "Plus de 1000 modèles d'actes conformes et mis à jour pour les avocats, avec LAHALEX Avocat.", url: "/redaction-actes-avocat" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
