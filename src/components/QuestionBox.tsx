import type { Question } from "../datas/Questions"

/*
La QuestionBox affiche un texte de question et les différentes possibilités de réponses 
*/

type PropQuestionBox = {
  question: Question
  selected: string[]
  onToggle: (option: string) => void
}

export default function QuestionBox({question,selected,onToggle} : PropQuestionBox) {
    const inputType = question.multipleOptionSelection ? "checkbox" : "radio"
    
    return(
        <div>
            <p>{question.questionText}</p>
            {question.options.map(o => (
            <label key={o.id}>
            <input
              type={inputType}
              name={`question-${question.questionNumber}`}
              checked={selected.includes(o.id)}
              onChange={() => onToggle(o.id)}
            />
            {o.emoji} {o.text}
            </label>
            ))}
        </div>
    )
}