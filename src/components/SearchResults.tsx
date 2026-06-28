import type { BookResult } from '../types'
import SearchResultCard from './SearchResultCard'
import Spinner from './Spinner'

export type SearchStatus = 'idle' | 'loading' | 'success' | 'error'

interface SearchResultsProps {
  status: SearchStatus
  results: BookResult[]
  error: string
  /** Ids already in the library, so each result can show an "in library" state. */
  libraryIds: Set<string>
  onAdd: (book: BookResult) => void
}

/** Renders the search panel: loading, error, empty, or the results grid. */
export default function SearchResults({
  status,
  results,
  error,
  libraryIds,
  onAdd,
}: SearchResultsProps) {
  if (status === 'idle') return null

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center gap-3 py-10 text-slate-500 dark:text-slate-400">
        <Spinner />
        <span>Searching…</span>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div
        role="alert"
        className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
      >
        <p className="font-medium">Couldn’t load results</p>
        <p className="text-sm">{error}</p>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <p className="py-10 text-center text-slate-500 dark:text-slate-400">
        No books matched your search.
      </p>
    )
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {results.map((book) => (
        <SearchResultCard
          key={book.id}
          book={book}
          inLibrary={libraryIds.has(book.id)}
          onAdd={onAdd}
        />
      ))}
    </ul>
  )
}
