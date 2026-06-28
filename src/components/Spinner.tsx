/** A small accessible loading spinner. */
export default function Spinner() {
  return (
    <span
      role="status"
      aria-label="Loading"
      className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600 dark:border-slate-600 dark:border-t-indigo-400"
    />
  )
}
