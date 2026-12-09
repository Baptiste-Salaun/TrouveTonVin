import { useState } from "react"
import { QUESTIONS, type Question } from "../datas/Questions"
import { scoreWines } from "../logic/scoreWines"
import QuestionBox from "./QuestionBox"
import WineCard from "./WineCard"
import Button from "./Button"


export type Answers = Record<number, string[]>

type QuestionAskerProps = {
  onBack: () => void
}

export function QuestionAsker({ onBack }: QuestionAskerProps) {
  const [questionNbr, setQuestionNbr] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const isFinished = questionNbr >= QUESTIONS.length

  function toggleOption(question: Question, optionId: string) {
    setAnswers(prev => {
      const current = prev[question.questionNumber] ?? []
      let updated: string[]

      if (current.includes(optionId)) {
        updated = current.filter(id => id !== optionId)   // décocher
      } else if (question.multipleOptionSelection) {
        updated = [...current, optionId]                  // ajouter
      } else {
        updated = [optionId]                              // remplacer (choix unique)
      }
      return { ...prev, [question.questionNumber]: updated }
    })
  }

  if (isFinished) {
    const results = scoreWines(answers)
    return (
      <main className="flex flex-col items-center gap-5 p-5">
        <div className="w-full max-w-[516px]">
          <Button onClick={onBack}>← Accueil</Button>
        </div>
        {results.map(r => (
          <WineCard
            key={r.wine.name}
            wine={r.wine}
            matchedDishes={r.matchedDishes}
            matchedTastes={r.matchedTastes}
          />
        ))}
      </main>
    )
  }

  // À partir d'ici, on est sûr que la question existe
  const currentQuestion = QUESTIONS[questionNbr]
  const selected = answers[currentQuestion.questionNumber] ?? []
  const canGoNext = currentQuestion.canSelectNothing || selected.length > 0

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2.5 px-5">
      <QuestionBox
        variant="label"
        question={currentQuestion}
        selected={selected}
        onToggle={optionId => toggleOption(currentQuestion, optionId)}
      />
      <Button disabled={!canGoNext} onClick={() => setQuestionNbr(questionNbr + 1)}>
        Suivant →
      </Button>
    </main>
  )
}