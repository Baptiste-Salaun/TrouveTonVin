import { useState } from "react"
import QuestionBox from "./components/QuestionBox"
import { QUESTIONS } from "./datas/Questions"


function App() {
  const [questionNbr,setQuestionNbr] = useState(0)

  return (
    <div>
      <QuestionBox question={QUESTIONS[questionNbr]}/>
      <button onClick={() => setQuestionNbr(questionNbr+1)}>Question Suivante</button>
    </div>
  )
}

export default App
