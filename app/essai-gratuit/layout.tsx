import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Essai gratuit",
  description: "Essayez gratuitement LAHALEX : base de données documentaire, détecteur de plagiat et logiciels pour professionnels du droit.",
  alternates: { canonical: "/essai-gratuit" },
  openGraph: { title: "Essai gratuit | LAHALEX", description: "Essayez gratuitement LAHALEX : base de données documentaire, détecteur de plagiat et logiciels pour professionnels du droit.", url: "/essai-gratuit" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
