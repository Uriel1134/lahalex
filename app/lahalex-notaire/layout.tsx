import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LAHALEX Notaire : logiciel pour offices notariaux",
  description: "LAHALEX Notaire : gestion de l'office, rédaction d'actes, vérification des pièces et base juridique.",
  alternates: { canonical: "/lahalex-notaire" },
  openGraph: { title: "LAHALEX Notaire : logiciel pour offices notariaux | LAHALEX", description: "LAHALEX Notaire : gestion de l'office, rédaction d'actes, vérification des pièces et base juridique.", url: "/lahalex-notaire" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
