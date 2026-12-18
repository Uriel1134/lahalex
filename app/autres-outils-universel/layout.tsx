import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Outils de LAHALEX Universel",
  description: "Les outils de LAHALEX Universel : dictionnaires spécialisés, alertes, rencontres scientifiques et ressources documentaires.",
  alternates: { canonical: "/autres-outils-universel" },
  openGraph: { title: "Outils de LAHALEX Universel | LAHALEX", description: "Les outils de LAHALEX Universel : dictionnaires spécialisés, alertes, rencontres scientifiques et ressources documentaires.", url: "/autres-outils-universel" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
