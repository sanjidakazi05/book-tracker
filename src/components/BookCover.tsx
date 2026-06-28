import { useState } from 'react'
import { coverUrl } from '../lib/openLibrary'

interface BookCoverProps {
  coverId?: number
  title: string
  /** Cover image size to request: S (thumbnails), M (default), L. */
  size?: 'S' | 'M' | 'L'
  /** Sizing/spacing utilities supplied by the parent. */
  className?: string
}

/**
 * Shows a book's cover image, falling back to a neutral placeholder when there
 * is no cover id or the image fails to load.
 */
export default function BookCover({ coverId, title, size = 'M', className = '' }: BookCoverProps) {
  const [failed, setFailed] = useState(false)
  const showPlaceholder = coverId === undefined || failed

  if (showPlaceholder) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center rounded-md bg-slate-200 dark:bg-slate-700 ${className}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className="h-1/2 w-1/2 text-slate-400 dark:text-slate-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
          />
        </svg>
      </div>
    )
  }

  return (
    <img
      src={coverUrl(coverId, size)}
      alt={`Cover of ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`rounded-md object-cover ${className}`}
    />
  )
}
