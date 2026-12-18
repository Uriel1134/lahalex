import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Conditions générales",
  description: "Conditions générales d'utilisation et de vente des services LAHALEX.",
  alternates: { canonical: "/conditions-generales" },
  openGraph: { title: "Conditions générales | LAHALEX", description: "Conditions générales d'utilisation et de vente des services LAHALEX.", url: "/conditions-generales" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
