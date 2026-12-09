import Button from "./Button"

type HomeProps = {
  onStartQuiz: () => void
  onShowList: () => void
}

export default function Home({ onStartQuiz, onShowList }: HomeProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2.5 px-5">
      <h1 className="mb-5 font-title text-3xl font-extrabold text-wine">Trouve ton vin</h1>
      <Button className="w-64" onClick={onStartQuiz}>
        Trouver son vin (Quiz)
      </Button>
      <Button className="w-64" onClick={onShowList}>
        Voir la liste des vins
      </Button>
    </main>
  )
}
