import { useId, useState } from "react"
import type { Wine } from "../datas/Wine"
import { CHEESE_EMOJI, DISH_EMOJIS, TASTE_EMOJIS } from "../datas/emojis"

type LabelProps = {
  text: string
  emoji?: string
  highlighted?: boolean
}

// Composant Figma "Label" : beige, ou rouge quand il correspond à la recherche
function Label({ text, emoji, highlighted = false }: LabelProps) {
  return (
    <li
      className={`flex h-10 items-center gap-[5px] rounded-[5px] pr-5 pl-2.5 whitespace-nowrap ${
        highlighted ? "bg-red text-white" : "bg-cream text-black"
      }`}
    >
      {emoji && <span aria-hidden="true">{emoji}</span>}
      <span>{text}</span>
    </li>
  )
}

type LabelSectionProps = {
  title: string
  children: React.ReactNode
}

function LabelSection({ title, children }: LabelSectionProps) {
  return (
    <section className="flex flex-col gap-[13px]">
      <h3>{title}</h3>
      <ul className="flex flex-wrap gap-2.5">{children}</ul>
    </section>
  )
}

type WineCardProps = {
  wine: Wine
  matchedDishes?: string[]  // plats à mettre en rouge (choix du quiz ou filtre)
  matchedTastes?: string[]  // goûts à mettre en rouge
}

// Composant Figma "Wine" : replié par défaut (Variant2), étendu après "Plus d'info +" (Default)
export default function WineCard({ wine, matchedDishes = [], matchedTastes = [] }: WineCardProps) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()

  const typeLine = `Vin ${wine.type.toLowerCase()}${wine.pétillant ? " / Pétillant" : ""}`
  const dishes = wine.servirAvec ?? []
  const tastes = wine.taste ?? []
  const cheeses = wine.fromageAdapté ?? []

  return (
    <article className="flex w-full max-w-[516px] min-w-[300px] flex-col gap-2.5 rounded-[20px] bg-wine pt-[15px] pr-[15px] pb-5 pl-[17px] font-title text-xl font-bold text-white">
      {/* En-tête : image + nom, prix, type */}
      <div className="flex items-center gap-2.5">
        {wine.image ? (
          <img src={wine.image} alt={wine.name} className="size-[100px] shrink-0 object-cover" />
        ) : (
          <div className="size-[100px] shrink-0" aria-hidden="true" />
        )}
        <div className="flex min-w-0 flex-col gap-2.5">
          <h2>{wine.name}</h2>
          <p>{wine.price.toFixed(2)}€</p>
          <p>{typeLine}</p>
        </div>
      </div>

      {/* Version étendue */}
      {expanded && (
        <div id={detailsId} className="flex flex-col gap-2.5">
          {wine.description && (
            <div>
              <p>Description :</p>
              <p>{wine.description}</p>
            </div>
          )}

          {dishes.length > 0 && (
            <LabelSection title="À faire avec :">
              {dishes.map(dish => (
                <Label key={dish} text={dish} emoji={DISH_EMOJIS[dish]} highlighted={matchedDishes.includes(dish)} />
              ))}
            </LabelSection>
          )}

          {tastes.length > 0 && (
            <LabelSection title="Caractéristiques :">
              {tastes.map(taste => (
                <Label key={taste} text={taste} emoji={TASTE_EMOJIS[taste]} highlighted={matchedTastes.includes(taste)} />
              ))}
            </LabelSection>
          )}

          {cheeses.length > 0 && (
            <LabelSection title="S'accorde avec ces fromages :">
              {cheeses.map(cheese => (
                <Label key={cheese} text={cheese} emoji={CHEESE_EMOJI} />
              ))}
            </LabelSection>
          )}
        </div>
      )}

      {/* Trait blanc + bouton */}
      <button
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded(!expanded)}
        className="w-full cursor-pointer border-t-[3px] border-white pt-2.5 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
      >
        {expanded ? "Moins d’info −" : "Plus d’info +"}
      </button>
    </article>
  )
}