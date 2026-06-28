import { STATUS_ORDER } from '../types'
import type { BookResult, LibraryBook, Status } from '../types'

/** Every way the library can change, expressed as a discriminated union. */
export type LibraryAction =
  | { type: 'add'; book: BookResult }
  | { type: 'remove'; id: string }
  | { type: 'advance'; id: string }
  | { type: 'regress'; id: string }
  | { type: 'rate'; id: string; rating: number }

/** Move a status one step along the pipeline, clamping at both ends. */
function shiftStatus(status: Status, step: 1 | -1): Status {
  const index = STATUS_ORDER.indexOf(status)
  const nextIndex = Math.min(Math.max(index + step, 0), STATUS_ORDER.length - 1)
  return STATUS_ORDER[nextIndex]
}

export function libraryReducer(
  state: LibraryBook[],
  action: LibraryAction,
): LibraryBook[] {
  switch (action.type) {
    case 'add': {
      // Detect duplicates by id so the same book can't be added twice.
      if (state.some((book) => book.id === action.book.id)) return state
      const added: LibraryBook = {
        ...action.book,
        status: 'to-read',
        addedAt: Date.now(),
      }
      return [...state, added]
    }

    case 'remove':
      return state.filter((book) => book.id !== action.id)

    case 'advance':
      return state.map((book) =>
        book.id === action.id
          ? { ...book, status: shiftStatus(book.status, 1) }
          : book,
      )

    case 'regress':
      return state.map((book) => {
        if (book.id !== action.id) return book
        const status = shiftStatus(book.status, -1)
        // A rating only applies while finished; drop it when leaving that stage.
        const rating = status === 'finished' ? book.rating : undefined
        return { ...book, status, rating }
      })

    case 'rate':
      return state.map((book) =>
        // Guard: ratings are only valid for finished books.
        book.id === action.id && book.status === 'finished'
          ? { ...book, rating: action.rating }
          : book,
      )

    default:
      return state
  }
}
