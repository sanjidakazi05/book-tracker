import { useEffect, useMemo, useReducer, useState } from 'react'
import type { BookResult, LibraryBook, SortState, Status, StatusFilter } from './types'
import { libraryReducer } from './lib/libraryReducer'
import { searchBooks } from './lib/openLibrary'
import { loadLibrary, loadTheme, saveLibrary, saveTheme } from './lib/storage'
import type { Theme } from './lib/storage'
import SearchBar from './components/SearchBar'
import SearchResults from './components/SearchResults'
import type { SearchStatus } from './components/SearchResults'
import StatsBar from './components/StatsBar'
import Controls from './components/Controls'
import LibraryView from './components/LibraryView'
import ThemeToggle from './components/ThemeToggle'

/** Compare two books for the active sort key + direction. */
function compareBooks(a: LibraryBook, b: LibraryBook, sort: SortState): number {
  const result =
    sort.key === 'addedAt' ? a.addedAt - b.addedAt : a[sort.key].localeCompare(b[sort.key])
  return sort.dir === 'asc' ? result : -result
}

export default function App() {
  // Library lives in a reducer (many related operations) and is restored from storage.
  const [library, dispatch] = useReducer(libraryReducer, undefined, loadLibrary)

  // Theme + view controls.
  const [theme, setTheme] = useState<Theme>(loadTheme)
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [sort, setSort] = useState<SortState>({ key: 'addedAt', dir: 'desc' })

  // Book search state. `searchNonce` lets the error "Try again" button re-run
  // the current query without changing the text.
  const [query, setQuery] = useState('')
  const [searchNonce, setSearchNonce] = useState(0)
  const [results, setResults] = useState<BookResult[]>([])
  const [searchStatus, setSearchStatus] = useState<SearchStatus>('idle')
  const [searchError, setSearchError] = useState('')

  // Persist the library on every change.
  useEffect(() => {
    saveLibrary(library)
  }, [library])

  // Persist the theme on every change.
  useEffect(() => {
    saveTheme(theme)
  }, [theme])

  // Live search: debounce typing, then fetch; cancel stale/in-flight requests.
  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed === '') {
      setResults([])
      setSearchStatus('idle')
      return
    }

    const controller = new AbortController()
    const timer = setTimeout(() => {
      setSearchStatus('loading')
      setSearchError('')
      searchBooks(trimmed, controller.signal)
        .then((books) => {
          setResults(books)
          setSearchStatus('success')
        })
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === 'AbortError') {
            return // a newer search replaced this one — ignore
          }
          setSearchError(error instanceof Error ? error.message : 'Unexpected error while searching.')
          setSearchStatus('error')
        })
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, searchNonce])

  // Filtered + sorted list for the library section.
  const visibleBooks = useMemo(() => {
    const filtered = filter === 'all' ? library : library.filter((book) => book.status === filter)
    return [...filtered].sort((a, b) => compareBooks(a, b, sort))
  }, [library, filter, sort])

  // Reactive stats over the whole library.
  const stats = useMemo(() => {
    const counts: Record<Status, number> = { 'to-read': 0, reading: 0, finished: 0 }
    let ratingSum = 0
    let ratedCount = 0
    for (const book of library) {
      counts[book.status] += 1
      if (book.status === 'finished' && book.rating) {
        ratingSum += book.rating
        ratedCount += 1
      }
    }
    return { counts, avgRating: ratedCount === 0 ? null : ratingSum / ratedCount }
  }, [library])

  // Ids already saved, so search results can show an "in library" state.
  const libraryIds = useMemo(() => new Set(library.map((book) => book.id)), [library])

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <header className="mb-8 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Reading Tracker</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Search Open Library, build your shelf, and track your progress.
              </p>
            </div>
            <ThemeToggle
              theme={theme}
              onToggle={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
            />
          </header>

          <section className="mb-10" aria-label="Search books">
            <SearchBar query={query} onQueryChange={setQuery} isLoading={searchStatus === 'loading'} />
            <div className="mt-4">
              <SearchResults
                status={searchStatus}
                results={results}
                error={searchError}
                libraryIds={libraryIds}
                onAdd={(book) => dispatch({ type: 'add', book })}
                onRetry={() => setSearchNonce((nonce) => nonce + 1)}
              />
            </div>
          </section>

          <section aria-label="My library" className="flex flex-col gap-4">
            <StatsBar counts={stats.counts} avgRating={stats.avgRating} />
            <Controls
              filter={filter}
              onFilterChange={setFilter}
              sort={sort}
              onSortChange={setSort}
            />
            <LibraryView
              books={visibleBooks}
              libraryEmpty={library.length === 0}
              filter={filter}
              onAdvance={(id) => dispatch({ type: 'advance', id })}
              onRegress={(id) => dispatch({ type: 'regress', id })}
              onRemove={(id) => dispatch({ type: 'remove', id })}
              onRate={(id, rating) => dispatch({ type: 'rate', id, rating })}
            />
          </section>
        </div>
      </div>
    </div>
  )
}
