import type { LibraryBook, Status } from '../types'
import { STATUS_LABELS } from '../types'
import BookCover from './BookCover'
import StarRating from './StarRating'

interface BookCardProps {
  book: LibraryBook
  onAdvance: (id: string) => void
  onRegress: (id: string) => void
  onRemove: (id: string) => void
  onRate: (id: string, rating: number) => void
}

/** Badge colours per status. */
const STATUS_BADGE: Record<Status, string> = {
  'to-read': 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  reading: 'bg-amber-200 text-amber-900 dark:bg-amber-500/30 dark:text-amber-200',
  finished: 'bg-emerald-200 text-emerald-900 dark:bg-emerald-500/30 dark:text-emerald-200',
}

/** A library book: cover, metadata, status pipeline controls, rating, delete. */
export default function BookCard({ book, onAdvance, onRegress, onRemove, onRate }: BookCardProps) {
  const atStart = book.status === 'to-read'
  const atEnd = book.status === 'finished'

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="flex gap-3">
        <BookCover coverId={book.coverId} title={book.title} className="h-28 w-20 flex-shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="line-clamp-2 font-semibold leading-snug text-slate-900 dark:text-slate-100">
            {book.title}
          </h3>
          <p className="truncate text-sm text-slate-600 dark:text-slate-400">{book.author}</p>
          {book.year !== undefined && (
            <p className="text-xs text-slate-500 dark:text-slate-500">{book.year}</p>
          )}
          <span
            className={`mt-1 inline-block w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE[book.status]}`}
          >
            {STATUS_LABELS[book.status]}
          </span>
        </div>
      </div>

      {book.status === 'finished' && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500 dark:text-slate-400">Your rating:</span>
          <StarRating
            value={book.rating ?? 0}
            onRate={(rating) => onRate(book.id, rating)}
            size="sm"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onRegress(book.id)}
          disabled={atStart}
          className="rounded-md border border-slate-300 px-2.5 py-1 text-sm text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={() => onAdvance(book.id)}
          disabled={atEnd}
          className="rounded-md border border-slate-300 px-2.5 py-1 text-sm text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Next →
        </button>
        <button
          type="button"
          onClick={() => onRemove(book.id)}
          className="ml-auto rounded-md px-2.5 py-1 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
        >
          Delete
        </button>
      </div>
    </li>
  )
}
