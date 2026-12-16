import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useState } from "react";
import { Input } from "../components/ui/input";
import { RatingSelector } from "../components/RatingSelector";
import { saveRating } from "../lib/api";

export default function RateGamePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const game = location.state?.game
  const currentScore = location.state?.currentScore ?? 0

  const [score, setScore] = useState(currentScore)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await saveRating({
        id: game.id,
        name: game.name,
        score,
        released: game.released,
        background_image: game.background_image,
      })
      navigate("/")
    } catch (err) {
      console.error(err)
      alert("Ошибка сохранения")
    } finally {
      setSaving(false)
    }
  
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