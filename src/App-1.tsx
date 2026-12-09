import { useState } from "react"
import Home from "./components/Home"
import { QuestionAsker } from "./components/QuestionsAsker"
import WineList from "./components/WineList"

type Screen = "home" | "quiz" | "list"

function App() {
  const [screen, setScreen] = useState<Screen>("home")
  const goHome = () => setScreen("home")

  return (
    <div className="min-h-dvh bg-cream">
      {screen === "home" && (
        <Home onStartQuiz={() => setScreen("quiz")} onShowList={() => setScreen("list")} />
      )}
      {screen === "quiz" && <QuestionAsker onBack={goHome} />}
      {screen === "list" && <WineList onBack={goHome} />}
    </div>
  )
}

export default App
