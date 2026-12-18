import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Devenir auteur",
  description: "Publiez vos ouvrages et articles dans la base documentaire LAHALEX.",
  alternates: { canonical: "/devenir-auteur" },
  openGraph: { title: "Devenir auteur | LAHALEX", description: "Publiez vos ouvrages et articles dans la base documentaire LAHALEX.", url: "/devenir-auteur" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
