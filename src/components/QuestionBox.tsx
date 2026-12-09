import type { Question } from "../datas/Questions"

type PropQuestionBox = {
  question: Question
  selected: string[]
  onToggle: (optionId: string) => void
  variant?: "checkbox" | "label"
}

export default function QuestionBox({ question, selected, onToggle, variant = "checkbox" }: PropQuestionBox) {
  const inputType = question.multipleOptionSelection ? "checkbox" : "radio"
  const isLabel = variant === "label"

  return (
    <div
      className={`flex min-h-[300px] max-w-full flex-col gap-2.5 rounded-[20px] bg-wine p-5 text-xl text-cream ${
        isLabel ? "w-[351px] min-w-[300px] items-center" : "w-[200px] justify-center"
      }`}
    >
      <p className="font-title font-extrabold">
        Question : {question.questionText}
      </p>

      {isLabel ? (
        <div className="flex w-full flex-wrap gap-2.5 font-title font-bold">
          {question.options.map(o => (
            <label
              key={o.id}
              className="flex h-10 cursor-pointer items-center gap-[5px] rounded-[5px] border-2 border-white pr-5 pl-2.5 text-white has-checked:border-transparent has-checked:bg-cream has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cream"
            >
              <input
                className="sr-only"
                type={inputType}
                name={`question-${question.questionNumber}`}
                checked={selected.includes(o.id)}
                onChange={() => onToggle(o.id)}
              />
              {o.emoji && <span aria-hidden="true">{o.emoji}</span>}
              <span>{o.text}</span>
            </label>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {question.options.map(o => (
            <label key={o.id} className="flex cursor-pointer items-center gap-2.5 font-mono font-semibold has-checked:font-bold">
              <input
                className="peer sr-only"
                type={inputType}
                name={`question-${question.questionNumber}`}
                checked={selected.includes(o.id)}
                onChange={() => onToggle(o.id)}
              />
              <span className="relative size-[30px] shrink-0 rounded-[5px] border-2 border-cream peer-checked:bg-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cream" />
              {o.emoji && `${o.emoji} `}{o.text}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}