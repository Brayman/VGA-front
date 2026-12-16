import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { ButtonGroup } from "../components/ui/button-group";
import { Pencil, Search, Trash } from "lucide-react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "../components/ui/command"
import { Input } from "../components/ui/input";
import { searchGames } from "../lib/rawg";
import { useEffect, useState } from "react"
import { getRatings, deleteRating, type Rating } from "../lib/api"
import { RatingList } from "../components/RatingList";

type Game = {
    id: number,
    name: string,
    released?: string,

} 

export default function HomePage() {
    const navigate = useNavigate()
    const [query, setQuery] = useState("")
    const [results, setResults] = useState<Game[]>([])
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const [ratings, setRatings] = useState<Rating[]>([])

    useEffect(() => {
  getRatings().then(setRatings).catch(console.error)
}, [])

const handleDelete = async (id: number) => {
  await deleteRating(id)
  setRatings((prev) => prev.filter((r) => r.id !== id))
}

const handleEdit = (rating: Rating) => {
    navigate("/rate", {
      state: {
        game: {
          id: rating.id,
          name: rating.name,
          released: rating.released,
          background_image: rating.background_image,
        },
        currentScore: rating.score,
      },
    })
  }

    const handleSearch = async () => {
        if (!query.trim()) return
        setLoading(true)
        try {
            const games = await searchGames(query)
            setResults(games)
            setOpen(true)
        } catch (error) {
            console.error(error)
            setResults([])
        } finally {
            setLoading(false)
        }
    }

    const handleSelect = (game: Game) => {
        setOpen(false)
        setQuery('')
        navigate("/rate", { state: { game } })
    }

    return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Мой рейтинг</h1>
      </div>

      {/* Поиск на всю ширину */}
      <div className="relative mb-6">
        <ButtonGroup className="w-full">
          <Input
            placeholder="Найти игру..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1"
          />
          <Button onClick={handleSearch} disabled={loading}>
            <Search className="mr-2 h-4 w-4" />
            {loading ? "Поиск..." : "Найти"}
          </Button>
        </ButtonGroup>

        {open && (
          <div className="absolute top-full left-0 right-0 z-50 mt-1 border rounded-md bg-popover shadow-md">
            <Command>
              <CommandList>
                {results.length === 0 && !loading && (
                  <CommandEmpty>Ничего не найдено</CommandEmpty>
                )}
                <CommandGroup>
                  {results.map((game) => (
                    <CommandItem
                      key={game.id}
                      onSelect={() => handleSelect(game)}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      
                      <div>
                        <div className="font-medium">{game.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {game.released || "—"}
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        )}
      </div>

      <RatingList
        ratings={ratings}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}