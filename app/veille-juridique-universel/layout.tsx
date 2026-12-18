import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Veille juridique quotidienne",
  description: "Veille juridique quotidienne avec alertes personnalisées sur la législation et la jurisprudence.",
  alternates: { canonical: "/veille-juridique-universel" },
  openGraph: { title: "Veille juridique quotidienne | LAHALEX", description: "Veille juridique quotidienne avec alertes personnalisées sur la législation et la jurisprudence.", url: "/veille-juridique-universel" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
