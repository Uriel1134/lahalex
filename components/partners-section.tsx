import Image from "next/image"

const BRAND_BG = "#FFFFFF"
const BRAND_TEXT = "#000000"
const BRAND_ACCENT_LIGHT = "rgba(212, 200, 154, 0.25)"

type Partner = {
  name: string
  logo: string
  href?: string
  /** Couleur de fond de la carte, pour les logos qui ne sont pas sur fond blanc */
  background?: string
}

// Logos dans /public/images/partenaires/
const partners: Partner[] = [
  { name: "Université d'Abomey-Calavi", logo: "/images/partenaires/uac.png" },
  { name: "Université Nationale d'Agriculture", logo: "/images/partenaires/una.png" },
  {
    name: "Université Nationale des Sciences, Technologies, Ingénierie et Mathématiques (UNSTIM)",
    logo: "/images/partenaires/unstim.png",
  },
  { name: "Université de Parakou", logo: "/images/partenaires/universite-parakou.png" },
]

function PartnerLogo({ partner }: { partner: Partner }) {
  return (
    <div
      className="w-full h-32 lg:h-40 rounded-[20px] p-4 transition-shadow hover:shadow-md"
      style={{
        backgroundColor: partner.background ?? "#FFFFFF",
        border: `2px solid ${BRAND_ACCENT_LIGHT}`,
      }}
      title={partner.name}
    >
      <div className="relative w-full h-full">
        <Image
          src={partner.logo}
          alt={partner.name}
          fill
          sizes="(min-width: 1024px) 288px, (min-width: 768px) 240px, 176px"
          className="object-contain"
        />
      </div>
    </div>
  )
}

/** Une série complète de logos. La copie sert uniquement à boucler sans coupure. */
function PartnerRow({ isCopy = false }: { isCopy?: boolean }) {
  return (
    <ul
      aria-hidden={isCopy || undefined}
      className={`flex w-max ${isCopy ? "absolute left-full top-0 motion-reduce:hidden" : ""}`}
    >
      {partners.map((partner) => (
        <li
          key={partner.name}
          className="shrink-0 w-44 md:w-60 lg:w-72 mr-4 lg:mr-8"
        >
          {partner.href ? (
            <a
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={partner.name}
              tabIndex={isCopy ? -1 : undefined}
            >
              <PartnerLogo partner={partner} />
            </a>
          ) : (
            <PartnerLogo partner={partner} />
          )}
        </li>
      ))}
    </ul>
  )
}

export function PartnersSection() {
  if (partners.length === 0) return null

  return (
    <section
      className="w-full pb-8 md:pb-16 pt-0"
      style={{ backgroundColor: BRAND_BG }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2
          className="text-[24px] md:text-[36px] font-normal leading-[1.2] font-['Gobold_Extra1'] mb-8 md:mb-16 uppercase"
          style={{ color: BRAND_TEXT }}
        >
          NOS PARTENAIRES
        </h2>

        {/* Défilement continu : la piste avance de sa propre largeur (une série), puis
            la copie placée juste à droite prend le relais. Une série doit donc rester
            au moins aussi large que le conteneur (4 logos minimum avec ces largeurs). */}
        <div className="overflow-hidden motion-reduce:overflow-x-auto -my-2 py-2">
          <div className="carousel-slide relative w-max">
            <PartnerRow />
            <PartnerRow isCopy />
          </div>
        </div>
      </div>
    </section>
  )
}
