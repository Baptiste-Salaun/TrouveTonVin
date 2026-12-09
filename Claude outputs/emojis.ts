import type { CategoryAMangerAvec, Taste } from "./Wine"

// Emojis des étiquettes de la carte Wine.
// Record<...> oblige à en mettre un pour chaque valeur : si tu ajoutes
// une catégorie dans Wine.ts, TypeScript signalera qu'il manque son emoji ici.
// "" = pas d'emoji (comme "Sec" sur la maquette).

export const DISH_EMOJIS: Record<CategoryAMangerAvec, string> = {
  "Apéritif": "🫒",
  "Foie Gras": "🦆",
  "Poisson blanc": "🐠",
  "Poisson en sauce": "🥘",
  "Saumon": "🐟",
  "Fruits de mer": "🦀",
  "Fromage": "🧀",
  "Volaille": "🍗",
  "Salade": "🥗",
  "Plat en sauce": "🍲",
  "Viande rouge": "🥩",
  "Agneau": "🐑",
  "Charcuterie": "🥓",
  "Dessert": "🍰",
  "Plats asiatiques": "🥢",
}

export const TASTE_EMOJIS: Record<Taste, string> = {
  "Sec": "",
  "Corsé": "🔥",
  "Léger": "🪶",
  "Minéral": "🪨",
  "Doux": "🍯",
  "Frais": "❄️",
  "Acide": "🍏",
  "Sucré": "🍬",
  "Fruité": "🍇",
  "Amer": "☕",
  "Boisé": "🪵",
  "Épicé": "🌶️",
  "Agrumes": "🍋",
}

export const CHEESE_EMOJI = "🧀"
