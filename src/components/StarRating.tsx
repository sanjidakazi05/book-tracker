interface StarRatingProps {
  /** Current rating, 0–5. A value of 0 means unrated. */
  value: number
  /** When provided, the stars become interactive buttons. Omit for read-only. */
  onRate?: (rating: number) => void
  size?: 'sm' | 'md'
}

const STARS = [1, 2, 3, 4, 5]

/** Reusable 1–5 star rating, usable as a read-only display or an input. */
export default function StarRating({ value, onRate, size = 'md' }: StarRatingProps) {
  const textSize = size === 'sm' ? 'text-lg' : 'text-2xl'

  if (!onRate) {
    return (
      <span className={`${textSize} leading-none`} aria-label={`Rated ${value} out of 5`}>
        {STARS.map((star) => (
          <span
            key={star}
            className={star <= value ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}
          >
            ★
          </span>
        ))}
      </span>
    )
  }

  return (
    <span className={`inline-flex ${textSize} leading-none`} role="group" aria-label="Rate this book">
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          aria-pressed={star <= value}
          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
          onClick={() => onRate(star)}
          className={`cursor-pointer px-0.5 transition hover:scale-110 focus:outline-none ${
            star <= value
              ? 'text-amber-400'
              : 'text-slate-300 hover:text-amber-300 dark:text-slate-600'
          }`}
        >
          ★
        </button>
      ))}
    </span>
  )
}
