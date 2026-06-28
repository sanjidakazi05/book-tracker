import type { SortKey, SortState, StatusFilter } from '../types'
import { STATUS_LABELS } from '../types'

interface ControlsProps {
  filter: StatusFilter
  onFilterChange: (filter: StatusFilter) => void
  sort: SortState
  onSortChange: (sort: SortState) => void
}

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'to-read', label: STATUS_LABELS['to-read'] },
  { value: 'reading', label: STATUS_LABELS.reading },
  { value: 'finished', label: STATUS_LABELS.finished },
]

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'addedAt', label: 'Date added' },
  { value: 'title', label: 'Title' },
  { value: 'author', label: 'Author' },
]

/** Status filter pills plus the sort key / direction controls. */
export default function Controls({ filter, onFilterChange, sort, onSortChange }: ControlsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
        {FILTERS.map((option) => {
          const active = filter === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onFilterChange(option.value)}
              aria-pressed={active}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                active
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="sort-key" className="text-sm text-slate-600 dark:text-slate-400">
          Sort
        </label>
        <select
          id="sort-key"
          value={sort.key}
          onChange={(event) => onSortChange({ ...sort, key: event.target.value as SortKey })}
          className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => onSortChange({ ...sort, dir: sort.dir === 'asc' ? 'desc' : 'asc' })}
          aria-label={`Sort direction: ${sort.dir === 'asc' ? 'ascending' : 'descending'}. Click to toggle.`}
          className="rounded-md border border-slate-300 px-2.5 py-1.5 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {sort.dir === 'asc' ? '↑ Asc' : '↓ Desc'}
        </button>
      </div>
    </div>
  )
}
