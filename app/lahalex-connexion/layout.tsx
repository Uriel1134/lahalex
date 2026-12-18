import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Connexion aux plateformes",
  robots: { index: false, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
