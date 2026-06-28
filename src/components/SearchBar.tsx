import Spinner from './Spinner'

interface SearchBarProps {
  query: string
  onQueryChange: (query: string) => void
  isLoading: boolean
}

/** Controlled search input that reports every keystroke (live search). */
export default function SearchBar({ query, onQueryChange, isLoading }: SearchBarProps) {
  return (
    <div className="relative" role="search">
      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by title, author, or subject…"
        aria-label="Search for books"
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 pr-11 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
      />
      {isLoading && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2">
          <Spinner />
        </span>
      )}
    </div>
  )
}
