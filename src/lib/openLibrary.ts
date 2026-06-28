import type { BookResult } from '../types'

const SEARCH_ENDPOINT = 'https://openlibrary.org/search.json'

/** The subset of fields we read from a single Open Library search row. */
interface OpenLibraryDoc {
  key: string
  title?: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
}

interface OpenLibraryResponse {
  docs: OpenLibraryDoc[]
}

/** Build the medium-size cover image URL for a given Open Library cover id. */
export function coverUrl(coverId: number): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
}

/** Normalise a raw API row into our internal BookResult shape. */
function toBookResult(doc: OpenLibraryDoc): BookResult {
  return {
    id: doc.key,
    title: doc.title ?? 'Untitled',
    author: doc.author_name?.[0] ?? 'Unknown author',
    year: doc.first_publish_year,
    coverId: doc.cover_i,
  }
}

/**
 * Search Open Library for up to 10 books matching `query`.
 * Pass an AbortSignal to cancel the request when a newer search starts.
 * Throws on network failure or a non-OK response so the caller can show an error.
 */
export async function searchBooks(
  query: string,
  signal?: AbortSignal,
): Promise<BookResult[]> {
  const url = `${SEARCH_ENDPOINT}?q=${encodeURIComponent(query)}&limit=10`
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Search failed (${response.status} ${response.statusText})`)
  }
  const data: OpenLibraryResponse = await response.json()
  return (data.docs ?? []).map(toBookResult)
}
