import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useState } from "react";
import { Input } from "../components/ui/input";
import { RatingSelector } from "../components/RatingSelector";

export default function RateGamePage() {
    const location = useLocation()
    const navigate = useNavigate()
    const game = location.state?.game

    const [score, setScore] = useState(0)

    const handleSave = () => {
    const numScore = score
    if (isNaN(numScore) || numScore < 1 || numScore > 10) {
      alert("Оценка должна быть от 1 до 10")
      return
    }

    // Пока просто выводим. Позже сохраним в JSON
    console.log("Сохраняем:", {
      id: game.id,
      name: game.name,
      score: numScore,
    })

    alert(`Оценка ${numScore} для «${game.name}» сохранена`)
    navigate("/")
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Оценить игру</h1>
      <p className="text-lg mb-6">{game.name}</p>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-3 block">
            Оценка: {score > 0 ? score : "—"}
          </label>
          <RatingSelector value={score} onChange={setScore} />
        </div>

        <div className="flex gap-2">
          <Button onClick={handleSave} disabled={score === 0}>
            Сохранить
          </Button>
          <Button variant="outline" onClick={() => navigate("/")}>
            Отмена
          </Button>
        </div>
      </div>
    </div>
  )
}