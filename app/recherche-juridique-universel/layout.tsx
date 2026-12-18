import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Recherche juridique : législation, jurisprudence, doctrine",
  description: "Recherche juridique avancée dans la législation, la jurisprudence et la doctrine avec LAHALEX Universel.",
  alternates: { canonical: "/recherche-juridique-universel" },
  openGraph: { title: "Recherche juridique : législation, jurisprudence, doctrine | LAHALEX", description: "Recherche juridique avancée dans la législation, la jurisprudence et la doctrine avec LAHALEX Universel.", url: "/recherche-juridique-universel" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
