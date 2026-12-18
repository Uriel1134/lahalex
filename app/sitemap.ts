import type { MetadataRoute } from "next"

const SITE = "https://www.lahalex.com"
const PAGES = [
  "",
  "assistance-ia-avocat",
  "assistance-ia-commissaire",
  "assistance-ia-notaire",
  "autres-outils-universel",
  "bibliotheque-numerique-universel",
  "conditions-generales",
  "devenir-auteur",
  "essai-gratuit",
  "faq",
  "gestion-cabinet-avocat",
  "gestion-etude-commissaire",
  "gestion-office-notaire",
  "lahalex-avocat",
  "lahalex-commissaire-justice",
  "lahalex-notaire",
  "lahalex-plagix",
  "lahalex-universel",
  "nous-contacter",
  "paiement-abonnements",
  "politique-confidentialite",
  "qui-sommes-nous",
  "recherche-juridique-universel",
  "recrutement",
  "redaction-actes-avocat",
  "redaction-actes-commissaire",
  "redaction-actes-notaire",
  "universel-domaines",
  "veille-juridique-universel"
]

// Plan du site lu par Google : toutes les pages publiques
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: `${SITE}/${page}`,
    changeFrequency: "weekly",
    priority: page === "" ? 1 : page.startsWith("lahalex-") ? 0.9 : 0.7,
  }))
}
