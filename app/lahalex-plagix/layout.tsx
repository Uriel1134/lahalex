import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Plagix : détecteur de plagiat académique",
  description: "Plagix, détecteur de plagiat de LAHALEX : analyse des mémoires, thèses et articles, paraphrases, textes traduits et rapports certifiés.",
  alternates: { canonical: "/lahalex-plagix" },
  openGraph: { title: "Plagix : détecteur de plagiat académique | LAHALEX", description: "Plagix, détecteur de plagiat de LAHALEX : analyse des mémoires, thèses et articles, paraphrases, textes traduits et rapports certifiés.", url: "/lahalex-plagix" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
