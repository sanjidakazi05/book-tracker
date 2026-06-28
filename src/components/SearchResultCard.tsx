import type { BookResult } from '../types'
import BookCover from './BookCover'

interface SearchResultCardProps {
  book: BookResult
  inLibrary: boolean
  onAdd: (book: BookResult) => void
}

/** A single search result with an "Add" button that disables once added. */
export default function SearchResultCard({ book, inLibrary, onAdd }: SearchResultCardProps) {
  return (
    <li className="flex gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <BookCover coverId={book.coverId} title={book.title} size="S" className="h-24 w-16 flex-shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="line-clamp-2 font-semibold text-slate-900 dark:text-slate-100">{book.title}</h3>
        <p className="truncate text-sm text-slate-600 dark:text-slate-400">{book.author}</p>
        {book.year !== undefined && (
          <p className="text-xs text-slate-500 dark:text-slate-500">{book.year}</p>
        )}
        <button
          type="button"
          onClick={() => onAdd(book)}
          disabled={inLibrary}
          className="mt-auto self-start rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
        >
          {inLibrary ? 'In library' : 'Add'}
        </button>
      </div>
    </li>
  )
}
