import { useState } from "react"
import { WINELIST, type CategoryAMangerAvec, type Taste, type Wine } from "../datas/Wine"
import { DISH_EMOJIS, TASTE_EMOJIS, WINE_TYPE_EMOJIS } from "../datas/emojis"
import Button from "./Button"
import WineCard from "./WineCard"

// Les listes d'options viennent des emojis : une seule source pour tout le projet
const WINE_TYPES = Object.keys(WINE_TYPE_EMOJIS) as Wine["type"][]
const TASTES = Object.keys(TASTE_EMOJIS) as Taste[]
const DISHES = Object.keys(DISH_EMOJIS) as CategoryAMangerAvec[]

// "Côté" et "cote" doivent correspondre : on enlève accents et majuscules
function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
}

const fieldClass =
  "h-10 w-full rounded-[10px] border-2 border-wine bg-white px-3 font-title font-bold text-wine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"

type WineListProps = {
  onBack: () => void
}

export default function WineList({ onBack }: WineListProps) {
  const [search, setSearch] = useState("")
  const [type, setType] = useState<Wine["type"] | "">("")
  const [taste, setTaste] = useState<Taste | "">("")
  const [dish, setDish] = useState<CategoryAMangerAvec | "">("")

  const filteredWines = WINELIST.filter(wine =>
    normalize(wine.name).includes(normalize(search.trim())) &&
    (type === "" || wine.type === type) &&
    (taste === "" || (wine.taste ?? []).includes(taste)) &&
    (dish === "" || (wine.servirAvec ?? []).includes(dish))
  )

  return (
    <main className="flex flex-col items-center gap-5 p-5">
      <div className="flex w-full max-w-[516px] flex-col gap-2.5">
        <Button className="self-start" onClick={onBack}>← Accueil</Button>

        <input
          type="search"
          placeholder="Rechercher un vin…"
          aria-label="Rechercher un vin par son nom"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={`${fieldClass} placeholder:text-wine/50`}
        />

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <select aria-label="Type de vin" value={type} onChange={e => setType(e.target.value as Wine["type"] | "")} className={fieldClass}>
            <option value="">Tous les types</option>
            {WINE_TYPES.map(t => (
              <option key={t} value={t}>{WINE_TYPE_EMOJIS[t]} Vin {t.toLowerCase()}</option>
            ))}
          </select>

          <select aria-label="Goût" value={taste} onChange={e => setTaste(e.target.value as Taste | "")} className={fieldClass}>
            <option value="">Tous les goûts</option>
            {TASTES.map(t => (
              <option key={t} value={t}>{TASTE_EMOJIS[t]} {t}</option>
            ))}
          </select>

          <select aria-label="À servir avec" value={dish} onChange={e => setDish(e.target.value as CategoryAMangerAvec | "")} className={fieldClass}>
            <option value="">Tous les plats</option>
            {DISHES.map(d => (
              <option key={d} value={d}>{DISH_EMOJIS[d]} {d}</option>
            ))}
          </select>
        </div>

        <p className="font-title font-bold text-wine" aria-live="polite">
          {filteredWines.length} vin{filteredWines.length > 1 ? "s" : ""}
        </p>
      </div>

      {filteredWines.length === 0 ? (
        <p className="font-title text-xl font-bold text-wine">Aucun vin ne correspond à ta recherche.</p>
      ) : (
        filteredWines.map(wine => (
          <WineCard
            key={wine.name}
            wine={wine}
            matchedDishes={dish ? [dish] : []}
            matchedTastes={taste ? [taste] : []}
          />
        ))
      )}
    </main>
  )
}
