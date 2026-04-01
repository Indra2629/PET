import { Search, SlidersHorizontal } from 'lucide-react'
import { CATEGORIES } from '../utils/constants'

const inputClassName =
  'w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'

const FiltersBar = ({ filters, onChange }) => (
  <section className="rounded-[2rem] bg-white p-5 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900">
    <div className="mb-4 flex items-center gap-3">
      <div className="rounded-full bg-blue-600 p-2 text-white">
        <SlidersHorizontal className="h-4 w-4" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-slate-950 dark:text-slate-100">Smart filters</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Search by note, narrow by category, or inspect a custom date range.
        </p>
      </div>
    </div>

    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      <label className="relative">
        <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange('search', event.target.value)}
          className={`${inputClassName} pl-10`}
          placeholder="Search transactions"
        />
      </label>

      <select
        value={filters.category}
        onChange={(event) => onChange('category', event.target.value)}
        className={inputClassName}
      >
        <option value="All">All categories</option>
        {CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={filters.startDate}
        onChange={(event) => onChange('startDate', event.target.value)}
        className={inputClassName}
      />

      <input
        type="date"
        value={filters.endDate}
        onChange={(event) => onChange('endDate', event.target.value)}
        className={inputClassName}
      />
    </div>
  </section>
)

export default FiltersBar
