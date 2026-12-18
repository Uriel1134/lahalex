import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: "Réponses aux questions fréquentes sur LAHALEX, ses abonnements et ses plateformes.",
  alternates: { canonical: "/faq" },
  openGraph: { title: "Questions fréquentes | LAHALEX", description: "Réponses aux questions fréquentes sur LAHALEX, ses abonnements et ses plateformes.", url: "/faq" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
