import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Logiciel de gestion d'étude de commissaire de justice",
  description: "Gérez votre étude de commissaire de justice : dossiers, actes, clients et facturation avec LAHALEX.",
  alternates: { canonical: "/gestion-etude-commissaire" },
  openGraph: { title: "Logiciel de gestion d'étude de commissaire de justice | LAHALEX", description: "Gérez votre étude de commissaire de justice : dossiers, actes, clients et facturation avec LAHALEX.", url: "/gestion-etude-commissaire" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
