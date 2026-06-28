import { STATUS_ORDER } from '../types'
import type { LibraryBook, Status } from '../types'

export type Theme = 'light' | 'dark'

const LIBRARY_KEY = 'reading-tracker:library'
const THEME_KEY = 'reading-tracker:theme'

/** Narrow an unknown value to a well-formed LibraryBook so corrupt entries are dropped. */
function isLibraryBook(value: unknown): value is LibraryBook {
  if (typeof value !== 'object' || value === null) return false
  const book = value as Record<string, unknown>
  return (
    typeof book.id === 'string' &&
    typeof book.title === 'string' &&
    typeof book.author === 'string' &&
    typeof book.addedAt === 'number' &&
    typeof book.status === 'string' &&
    (STATUS_ORDER as readonly string[]).includes(book.status as Status) &&
    (book.rating === undefined || typeof book.rating === 'number') &&
    (book.year === undefined || typeof book.year === 'number') &&
    (book.coverId === undefined || typeof book.coverId === 'number')
  )
}

/**
 * Read the saved library. Returns an empty array when nothing is stored or the
 * stored value is missing/corrupt, and drops any individual malformed entries,
 * so a bad localStorage value never crashes the app.
 */
export function loadLibrary(): LibraryBook[] {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isLibraryBook) : []
  } catch {
    return []
  }
}

export function saveLibrary(library: LibraryBook[]): void {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(library))
  } catch {
    // Ignore write failures (e.g. quota exceeded or private-mode restrictions).
  }
}

/** Read the saved theme, defaulting to light on missing/corrupt data. */
export function loadTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Ignore write failures (e.g. quota exceeded or private-mode restrictions).
  }
}
