import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Qui sommes-nous",
  description: "LAHALEX : expertise en bases de données documentaires et logiciels métiers pour le droit et les sciences.",
  alternates: { canonical: "/qui-sommes-nous" },
  openGraph: { title: "Qui sommes-nous | LAHALEX", description: "LAHALEX : expertise en bases de données documentaires et logiciels métiers pour le droit et les sciences.", url: "/qui-sommes-nous" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
