import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nous contacter",
  description: "Contactez l'équipe LAHALEX pour une démonstration, un abonnement ou une question.",
  alternates: { canonical: "/nous-contacter" },
  openGraph: { title: "Nous contacter | LAHALEX", description: "Contactez l'équipe LAHALEX pour une démonstration, un abonnement ou une question.", url: "/nous-contacter" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
