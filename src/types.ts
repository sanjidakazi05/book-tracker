// Domain types shared across the app.

/** The three stages a book moves through in the reading pipeline. */
export type Status = 'to-read' | 'reading' | 'finished'

/** Pipeline order, used to move a book one step forward or back. */
export const STATUS_ORDER: Status[] = ['to-read', 'reading', 'finished']

/** Human-readable labels for each status. */
export const STATUS_LABELS: Record<Status, string> = {
  'to-read': 'To Read',
  reading: 'Reading',
  finished: 'Finished',
}

/** A book as it comes back from search, before it is saved to the library. */
export interface BookResult {
  /** Open Library work key, e.g. "/works/OL45804W" — our stable unique id. */
  id: string
  title: string
  author: string
  /** First publish year; absent for some records. */
  year?: number
  /** Open Library cover id (the `cover_i` field); absent when there is no cover. */
  coverId?: number
}

/** A book saved in the user's library. */
export interface LibraryBook extends BookResult {
  status: Status
  /** 1–5 stars; only meaningful while the book is finished. */
  rating?: number
  /** Epoch milliseconds the book was added — used for "date added" sorting. */
  addedAt: number
}

/** Status filter for the library view ("all" plus the three statuses). */
export type StatusFilter = 'all' | Status

/** Fields the library can be sorted by. */
export type SortKey = 'title' | 'author' | 'addedAt'

export type SortDir = 'asc' | 'desc'

export interface SortState {
  key: SortKey
  dir: SortDir
}
