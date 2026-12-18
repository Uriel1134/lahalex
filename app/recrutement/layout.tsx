import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Recrutement",
  description: "Rejoignez LAHALEX : offres d'emploi et de stage.",
  alternates: { canonical: "/recrutement" },
  openGraph: { title: "Recrutement | LAHALEX", description: "Rejoignez LAHALEX : offres d'emploi et de stage.", url: "/recrutement" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
