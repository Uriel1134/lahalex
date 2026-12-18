import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Abonnements et tarifs",
  description: "Formules d'abonnement LAHALEX pour particuliers, institutions et professionnels du droit.",
  alternates: { canonical: "/paiement-abonnements" },
  openGraph: { title: "Abonnements et tarifs | LAHALEX", description: "Formules d'abonnement LAHALEX pour particuliers, institutions et professionnels du droit.", url: "/paiement-abonnements" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
