import type { Status } from '../types'

interface StatsBarProps {
  counts: Record<Status, number>
  /** Average rating of finished books, or null when none are rated yet. */
  avgRating: number | null
}

/** A reactive summary of the library: counts per status + average rating. */
export default function StatsBar({ counts, avgRating }: StatsBarProps) {
  const cards = [
    { label: 'To Read', value: counts['to-read'] },
    { label: 'Reading', value: counts.reading },
    { label: 'Finished', value: counts.finished },
    { label: 'Avg rating', value: avgRating === null ? '—' : `${avgRating.toFixed(1)} ★` },
  ]

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-lg border border-slate-200 bg-white p-3 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {card.label}
          </dt>
          <dd className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {card.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
