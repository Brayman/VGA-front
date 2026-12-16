import { Star } from "lucide-react"
import { cn } from "cn";

interface RatingSelectorProps {
  value: number
  onChange: (value: number) => void
}

export function RatingSelector({ value, onChange }: RatingSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => {
        const active = value >= num
        return (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={cn(
              "flex flex-col items-center justify-center w-12 h-14 rounded-lg border transition-all",
              active
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background hover:bg-accent border-input"
            )}
          >
            <Star
              className={cn(
                "w-5 h-5 mb-0.5",
                active ? "fill-current" : "fill-none"
              )}
            />
            <span className="text-xs font-medium">{num}</span>
          </button>
        )
      })}
    </div>
  )
}