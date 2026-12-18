import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Logiciel de gestion d'office notarial",
  description: "Gérez votre office notarial : dossiers, actes, clients, pièces et facturation avec LAHALEX Notaire.",
  alternates: { canonical: "/gestion-office-notaire" },
  openGraph: { title: "Logiciel de gestion d'office notarial | LAHALEX", description: "Gérez votre office notarial : dossiers, actes, clients, pièces et facturation avec LAHALEX Notaire.", url: "/gestion-office-notaire" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
