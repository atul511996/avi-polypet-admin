import { Star } from 'lucide-react'

export default function StarRating({ value = 0, showValue = true }) {
  const rating = Math.max(0, Math.min(5, Number(value) || 0))
  return (
    <div className="flex items-center gap-1" title="Demonstration rating">
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = rating >= index + 1
        const half = !filled && rating > index
        return (
          <Star
            key={index}
            size={15}
            className={filled || half ? 'fill-orange text-orange' : 'text-slate-300'}
          />
        )
      })}
      {showValue && <span className="ml-1 text-xs font-semibold text-slate-600">{rating.toFixed(1)}</span>}
    </div>
  )
}
