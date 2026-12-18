import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Assistant IA pour notaires",
  description: "Assistant d'intelligence artificielle pour notaires : actes, recherches et suivi des dossiers avec LAHALEX Notaire.",
  alternates: { canonical: "/assistance-ia-notaire" },
  openGraph: { title: "Assistant IA pour notaires | LAHALEX", description: "Assistant d'intelligence artificielle pour notaires : actes, recherches et suivi des dossiers avec LAHALEX Notaire.", url: "/assistance-ia-notaire" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
