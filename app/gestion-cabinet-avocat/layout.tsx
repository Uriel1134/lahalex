import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Logiciel de gestion de cabinet d'avocat",
  description: "Gérez votre cabinet d'avocat : dossiers, clients, délais, facturation et comptabilité avec LAHALEX Avocat.",
  alternates: { canonical: "/gestion-cabinet-avocat" },
  openGraph: { title: "Logiciel de gestion de cabinet d'avocat | LAHALEX", description: "Gérez votre cabinet d'avocat : dossiers, clients, délais, facturation et comptabilité avec LAHALEX Avocat.", url: "/gestion-cabinet-avocat" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
