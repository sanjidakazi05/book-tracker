import { useState } from 'react'
import { coverUrl } from '../lib/openLibrary'

interface BookCoverProps {
  coverId?: number
  title: string
  /** Sizing/spacing utilities supplied by the parent. */
  className?: string
}

/**
 * Shows a book's cover image, falling back to a placeholder when there is no
 * cover id or the image fails to load.
 */
export default function BookCover({ coverId, title, className = '' }: BookCoverProps) {
  const [failed, setFailed] = useState(false)
  const showPlaceholder = coverId === undefined || failed

  if (showPlaceholder) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center rounded-md bg-slate-200 text-2xl dark:bg-slate-700 ${className}`}
      >
        📚
      </div>
    )
  }

  return (
    <img
      src={coverUrl(coverId)}
      alt={`Cover of ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`rounded-md object-cover ${className}`}
    />
  )
}
