# Reading Tracker

A single-page reading tracker built with **React + TypeScript + Vite** and styled with **Tailwind CSS**. Search for books from the Open Library API, add them to your library, move them through the reading pipeline (To Read → Reading → Finished), rate the ones you finish, and filter/sort your shelf. Your library and theme are saved in the browser, so they survive a page refresh.

## Features

- 🔎 **Search** books by title, author, or subject via the Open Library API (title, author, year, cover).
- ➕ **Add** a book to your library (defaults to *To Read*); the same book can't be added twice.
- 🔁 **Status pipeline** — move a book forward or back through *To Read → Reading → Finished*.
- ⭐ **Rate** finished books on a 1–5 star scale.
- 🗑️ **Delete** books from your library.
- 🧮 **Filter** by status and **sort** by title, author, or date added (ascending or descending).
- 📊 **Stats bar** with live counts per status and the average rating of finished books.
- 🌗 **Dark mode** toggle that's remembered across reloads.
- 💾 **Persistence** — library + theme are stored in `localStorage` and restored on load.
- 📱 **Responsive** layout that works from phone to desktop.

## Tech stack

- [React 19](https://react.dev/) with function components and hooks (`useState`, `useReducer`, `useEffect`, `useMemo`)
- [TypeScript](https://www.typescriptlang.org/) for typed props, state, and API responses
- [Vite](https://vite.dev/) for the dev server and build
- [Tailwind CSS v4](https://tailwindcss.com/) (via the `@tailwindcss/vite` plugin) with class-based dark mode

## Getting started

```bash
npm install
npm run dev      # start the dev server (Vite prints the local URL)
```

Other scripts:

```bash
npm run build    # type-check and build for production into dist/
npm run preview  # preview the production build locally
npm run lint     # run oxlint
```

## Project structure

```
src/
  App.tsx                 # owns app state, wires everything together
  types.ts                # shared domain types (Book, Status, Sort, …)
  lib/
    openLibrary.ts        # Open Library search client + cover URL helper
    libraryReducer.ts     # reducer for all library operations
    storage.ts            # localStorage load/save (with safe fallbacks)
  components/
    SearchBar.tsx         # search input
    SearchResults.tsx     # loading / error / empty / results panel
    SearchResultCard.tsx  # a single search result with "Add"
    BookCard.tsx          # a library book: status controls, rating, delete
    StarRating.tsx        # reusable 1–5 star rating (display or input)
    BookCover.tsx         # cover image with placeholder fallback
    Controls.tsx          # status filter + sort controls
    StatsBar.tsx          # counts + average rating
    LibraryView.tsx       # the library grid + empty states
    ThemeToggle.tsx       # light/dark toggle
    Spinner.tsx           # loading spinner
```

## How it works

- **State** lives in `App.tsx` and is passed down through typed props. The library uses `useReducer` because it has several related operations (add, remove, advance, regress, rate); simpler concerns (theme, filter, sort, search) use `useState`.
- **Search** runs in a `useEffect` keyed on the submitted query, using an `AbortController` so a newer search cancels an in-flight one. Loading and error states are shown explicitly.
- **Persistence** is handled by `useEffect`s that write the library and theme to `localStorage` on every change; on startup the state is lazily initialized from storage, falling back to an empty library / light theme if nothing is stored or the data is corrupt.
- **Dark mode** uses Tailwind's class strategy: a `dark` class is toggled on a wrapper element and `dark:` utilities respond to it.

## Notes

- The Open Library API requires no key. Cover images use the pattern `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`; books without a cover fall back to a placeholder.
