import { useState } from "react"
import { QUESTIONS, type Question } from "../datas/Questions"
import QuestionBox from "./QuestionBox"

export type Answers = Record<number, string[]>

export function QuestionAsker() {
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
    return <pre>{JSON.stringify(answers, null, 2)}</pre>
  }

  // À partir d'ici, on est sûr que la question existe
  const currentQuestion = QUESTIONS[questionNbr]
  const selected = answers[currentQuestion.questionNumber] ?? []
  const canGoNext = currentQuestion.canSelectNothing || selected.length > 0

  return (
    <div>
      <QuestionBox
        question={currentQuestion}
        selected={selected}
        onToggle={optionId => toggleOption(currentQuestion, optionId)}
      />
      <button disabled={!canGoNext} onClick={() => setQuestionNbr(questionNbr + 1)}>
        Question suivante
      </button>
    </div>
  )
}