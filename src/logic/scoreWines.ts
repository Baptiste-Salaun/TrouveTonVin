import { QUESTIONS } from "../datas/Questions"
import { WINELIST, type Wine } from "../datas/Wine"
import type { Answers } from "../components/QuestionsAsker"

// Poids de chaque critère dans la note sur 10
const POIDS_PLAT = 8
const POIDS_GOUT = 2

export type ScoredWine = {
  wine: Wine
  score: number            // note sur 10, avec une décimale
  matchedDishes: string[]  // plats choisis avec lesquels le vin s'accorde
  matchedTastes: string[]  // goûts choisis que le vin possède
}

// Transforme les id cochés ("viande_rouge") en textes ("Viande rouge"),
// qui sont les valeurs utilisées dans Wine.ts
function getSelectedTexts(answers: Answers, questionNumber: number): string[] {
  const question = QUESTIONS.find(q => q.questionNumber === questionNumber)
  if (!question) return []
  const selectedIds = answers[questionNumber] ?? []
  return question.options
    .filter(option => selectedIds.includes(option.id))
    .map(option => option.text)
}

// Part des éléments choisis que le vin possède, entre 0 et 1
function matchRatio(chosen: string[], matched: string[]): number {
  if (chosen.length === 0) return 0
  return matched.length / chosen.length
}

export function scoreWines(answers: Answers): ScoredWine[] {
  const chosenTypes = getSelectedTexts(answers, 1)
  const chosenDishes = getSelectedTexts(answers, 2)
  const chosenTastes = getSelectedTexts(answers, 3)

  // Question 1 : on ne garde que les types de vin choisis
  const candidates = WINELIST.filter(wine => chosenTypes.includes(wine.type))

  const scored = candidates.map(wine => {
    const wineDishes: string[] = wine.servirAvec ?? []
    const wineTastes: string[] = wine.taste ?? []

    const matchedDishes = chosenDishes.filter(dish => wineDishes.includes(dish))
    const matchedTastes = chosenTastes.filter(taste => wineTastes.includes(taste))

    let rawScore: number
    if (chosenTastes.length === 0) {
      // Aucun goût choisi (question 3 passée) : le plat compte pour toute la note
      rawScore = matchRatio(chosenDishes, matchedDishes) * 10
    } else {
      // Question 2 : critère principal / Question 3 : pour départager
      rawScore =
        matchRatio(chosenDishes, matchedDishes) * POIDS_PLAT +
        matchRatio(chosenTastes, matchedTastes) * POIDS_GOUT
    }

    return {
      wine,
      score: Math.round(rawScore * 10) / 10,
      matchedDishes,
      matchedTastes,
    }
  })

  // Du meilleur au moins bon
  return scored.sort((a, b) => b.score - a.score)
}