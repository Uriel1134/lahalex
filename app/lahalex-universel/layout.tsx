import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LAHALEX Universel : base de données documentaire juridique",
  description: "LAHALEX Universel : base de données documentaire numérique en législation, jurisprudence, doctrine et publications scientifiques.",
  alternates: { canonical: "/lahalex-universel" },
  openGraph: { title: "LAHALEX Universel : base de données documentaire juridique | LAHALEX", description: "LAHALEX Universel : base de données documentaire numérique en législation, jurisprudence, doctrine et publications scientifiques.", url: "/lahalex-universel" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
