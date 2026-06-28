import type { LibraryBook, StatusFilter } from '../types'
import { STATUS_LABELS } from '../types'
import BookCard from './BookCard'

interface LibraryViewProps {
  /** The already filtered + sorted books to display. */
  books: LibraryBook[]
  /** Whether the whole library (pre-filter) is empty. */
  libraryEmpty: boolean
  filter: StatusFilter
  onAdvance: (id: string) => void
  onRegress: (id: string) => void
  onRemove: (id: string) => void
  onRate: (id: string, rating: number) => void
}

/** The library grid, or a friendly empty state when there is nothing to show. */
export default function LibraryView({
  books,
  libraryEmpty,
  filter,
  onAdvance,
  onRegress,
  onRemove,
  onRate,
}: LibraryViewProps) {
  if (books.length === 0) {
    const filterLabel = filter === 'all' ? '' : STATUS_LABELS[filter].toLowerCase()
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
          className="mx-auto h-12 w-12 text-slate-400 dark:text-slate-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg>
        <p className="mt-3 font-medium text-slate-700 dark:text-slate-200">
          {libraryEmpty ? 'Your library is empty' : `No “${filterLabel}” books to show`}
        </p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {libraryEmpty
            ? 'Search for a book above and add it to get started.'
            : 'Try a different filter.'}
        </p>
      </div>
    )
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onAdvance={onAdvance}
          onRegress={onRegress}
          onRemove={onRemove}
          onRate={onRate}
        />
      ))}
    </ul>
  )
}
