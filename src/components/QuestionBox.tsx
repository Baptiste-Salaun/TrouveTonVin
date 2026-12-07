import { useState } from "react"
import type { Question } from "../datas/Questions"

/*
La QuestionBox affiche un texte de question et les différentes possibilités de réponses 
*/

type PropQuestionBox = {
    question : Question
}

export default function QuestionBox({question} : PropQuestionBox) {
    return(
        <div>
            <label>{question.questionText}</label>
            {question.options.map(o => (
                <ChoiceButton key={o} texte={o} />
            ))}
        </div>
    )
}

type PropsChoiceButton = {texte : string}

function ChoiceButton({texte} : PropsChoiceButton) {
    const [isChecked,setIsChecked] = useState(false)
    return(
        <>
        <input type="checkbox" checked={isChecked} onClick={() => setIsChecked(!isChecked)}/><label>{texte}</label>
        </>
    )
}