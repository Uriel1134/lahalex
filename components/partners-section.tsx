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
  {
    name: "Ministère des Enseignements Maternel et Primaire",
    logo: "/images/partenaires/ministere-enseignements-maternel-primaire.png",
  },
  {
    name: "Ministère des Enseignements Secondaire, Technique et de la Formation Professionnelle",
    logo: "/images/partenaires/ministere-enseignements-secondaire-technique.png",
  },
  { name: "UNICEF", logo: "/images/partenaires/unicef.png", background: "#009FD8" },
  { name: "Vasyvoir Invest", logo: "/images/partenaires/vasyvoir-invest.png" },
  { name: "FilmAfrik", logo: "/images/partenaires/filmafrik.png", background: "#000000" },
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
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-contain"
        />
      </div>
    </div>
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

        {/* flex-wrap + justify-center : une dernière ligne incomplète reste centrée */}
        <div className="flex flex-wrap justify-center gap-4 lg:gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="w-[calc(50%-0.5rem)] lg:w-[calc((100%-6rem)/4)]"
            >
              {partner.href ? (
                <a
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={partner.name}
                >
                  <PartnerLogo partner={partner} />
                </a>
              ) : (
                <PartnerLogo partner={partner} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
