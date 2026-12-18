import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

const SITE = "https://www.lahalex.com"
const DESCRIPTION =
  "LAHALEX, base de données documentaire numérique : législation, jurisprudence, doctrine et publications scientifiques en droit, santé, économie, agronomie et STIM. Détecteur de plagiat Plagix et logiciels pour avocats, notaires et commissaires de justice."

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "LAHALEX : base de données documentaire juridique et scientifique numérique",
    template: "%s | LAHALEX",
  },
  description: DESCRIPTION,
  keywords: [
    "LAHALEX",
    "base de données documentaire",
    "base de données juridique",
    "bibliothèque numérique",
    "documentation juridique",
    "jurisprudence",
    "législation",
    "doctrine",
    "détecteur de plagiat",
    "logiciel avocat",
    "logiciel notaire",
    "commissaire de justice",
  ],
  applicationName: "LAHALEX",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "LAHALEX",
    url: SITE,
    title: "LAHALEX : base de données documentaire juridique et scientifique numérique",
    description: DESCRIPTION,
    images: [{ url: "/logo.png", width: 250, height: 224, alt: "LAHALEX" }],
  },
  twitter: { card: "summary", title: "LAHALEX", description: DESCRIPTION, images: ["/logo.png"] },
  robots: { index: true, follow: true },
}

// Fiche d'identité lue par Google (nom, logo, site, moteur de recherche interne)
const DONNEES_STRUCTUREES = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organisation`,
      name: "LAHALEX",
      url: SITE,
      logo: `${SITE}/logo.png`,
      description: DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#site`,
      name: "LAHALEX",
      alternateName: "LAHALEX, base de données documentaire numérique",
      url: SITE,
      inLanguage: "fr",
      publisher: { "@id": `${SITE}/#organisation` },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  if (typeof window !== 'undefined') {
    // Log de debug pour vérifier le chargement des polices
    document.fonts?.ready.then(() => {
      const goboldLoaded = document.fonts.check("16px 'Gobold Extra1'") || document.fonts.check("16px 'Gobold_Extra1'")
      const gratelosLoaded = document.fonts.check("16px 'Gratelos'")
      // eslint-disable-next-line no-console
      console.log('[fonts] Gobold Extra1 loaded:', goboldLoaded, '| Gratelos loaded:', gratelosLoaded)
    })
  }
  return (
    <html lang="fr">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(DONNEES_STRUCTUREES) }}
        />
        {children}
      </body>
    </html>
  )
}
