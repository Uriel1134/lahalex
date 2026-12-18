import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Domaines couverts par LAHALEX Universel",
  description: "Droit, santé, économie et gestion, agronomie, STIM : les domaines de la base documentaire LAHALEX Universel.",
  alternates: { canonical: "/universel-domaines" },
  openGraph: { title: "Domaines couverts par LAHALEX Universel | LAHALEX", description: "Droit, santé, économie et gestion, agronomie, STIM : les domaines de la base documentaire LAHALEX Universel.", url: "/universel-domaines" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
