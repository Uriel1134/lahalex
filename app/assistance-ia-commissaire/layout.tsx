import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Assistant IA pour commissaires de justice",
  description: "Assistant d'intelligence artificielle pour commissaires de justice : actes, recherches et suivi des dossiers avec LAHALEX.",
  alternates: { canonical: "/assistance-ia-commissaire" },
  openGraph: { title: "Assistant IA pour commissaires de justice | LAHALEX", description: "Assistant d'intelligence artificielle pour commissaires de justice : actes, recherches et suivi des dossiers avec LAHALEX.", url: "/assistance-ia-commissaire" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
