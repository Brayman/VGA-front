import { Button } from "../components/ui/button"
import type { Rating } from "../lib/api"
import { Pencil, Trash } from "lucide-react"

interface RatingListProps {
  ratings: Rating[]
  onEdit: (rating: Rating) => void
  onDelete: (id: number) => void
}

export function RatingList({ ratings, onEdit, onDelete }: RatingListProps) {
    const sorted = [...ratings].sort((a, b) => b.score - a.score)

    if (sorted.length === 0) {
        return <p className="text-muted-foreground">Пока нет оценённых игр</p>
    }

    return (
    <div className="mt-8 space-y-2">
        {sorted.map((r) => (
            <div
                key={r.id}
                className="flex items-center justify-between border rounded-lg p-3"
            >
                <div>
                    <div className="font-medium">{r.name}</div>
                    <div className="text-sm text-muted-foreground">
                        Оценка: {r.score}
                    </div>
                    {r.background_image && (
                        <img
                            src={r.background_image}
                            alt={`logo ${r.name}`}
                            className="w-10 h-10 object-cover rounded"
                        />
                    )}
                </div>
                <div className="flex gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(r)}
                    >
                        <Pencil/>
                    </Button>
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(r.id)}
                    >
                        <Trash/>
                    </Button>
                </div>
            </div>
        ))}
    </div>
  )
}