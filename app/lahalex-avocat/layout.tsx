import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LAHALEX Avocat : logiciel pour cabinets d'avocats",
  description: "LAHALEX Avocat : gestion de cabinet, base juridique, modèles d'actes, facturation et assistant IA pour avocats.",
  alternates: { canonical: "/lahalex-avocat" },
  openGraph: { title: "LAHALEX Avocat : logiciel pour cabinets d'avocats | LAHALEX", description: "LAHALEX Avocat : gestion de cabinet, base juridique, modèles d'actes, facturation et assistant IA pour avocats.", url: "/lahalex-avocat" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
