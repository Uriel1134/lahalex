import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Bibliothèque numérique juridique et scientifique",
  description: "Bibliothèque numérique pluridisciplinaire : livres et revues en droit, santé, économie, agronomie et STIM, consultables en ligne.",
  alternates: { canonical: "/bibliotheque-numerique-universel" },
  openGraph: { title: "Bibliothèque numérique juridique et scientifique | LAHALEX", description: "Bibliothèque numérique pluridisciplinaire : livres et revues en droit, santé, économie, agronomie et STIM, consultables en ligne.", url: "/bibliotheque-numerique-universel" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
