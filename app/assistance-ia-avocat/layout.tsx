import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Assistant IA pour avocats",
  description: "Assistant d'intelligence artificielle pour avocats : recherche juridique, rédaction et suivi des dossiers avec LAHALEX Avocat.",
  alternates: { canonical: "/assistance-ia-avocat" },
  openGraph: { title: "Assistant IA pour avocats | LAHALEX", description: "Assistant d'intelligence artificielle pour avocats : recherche juridique, rédaction et suivi des dossiers avec LAHALEX Avocat.", url: "/assistance-ia-avocat" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
