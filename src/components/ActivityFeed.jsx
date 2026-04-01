import { Pencil, Plus, Trash2 } from 'lucide-react'
import { CATEGORY_STYLES } from '../utils/constants'
import { formatCurrency, formatDisplayDate } from '../utils/formatters'

const ActivityFeed = ({ transactions, filters, onCategoryChange, onEdit, onDelete, onAdd }) => (
  <section className="space-y-6 pb-24 md:pb-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Recent Activity
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Search, filter, edit, and manage your transactions in one place.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {['All', 'Food', 'Travel', 'Shopping', 'Bills', 'Others'].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onCategoryChange(option)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              filters.category === option
                ? 'bg-blue-600 text-white'
                : 'bg-[#e7ece7] text-slate-500 hover:bg-[#dfe5df] dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>

    <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900">
      {transactions.length > 0 ? (
        <>
          <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
            {transactions.map((transaction) => {
              const styles = CATEGORY_STYLES[transaction.category] || CATEGORY_STYLES.Others

              return (
                <div
                  key={transaction.id}
                  className="flex flex-col gap-4 p-6 transition hover:bg-slate-50 dark:hover:bg-slate-950/40 md:flex-row md:items-center"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef2ee] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <span
                      className={`rounded-full px-2 py-1 text-[10px] font-bold ${styles.bg} ${styles.text}`}
                    >
                      {transaction.category.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-slate-900 dark:text-slate-100">
                      {transaction.note}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatDisplayDate(transaction.date)} | {transaction.category}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 md:justify-end">
                    <div className="text-right">
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        -{formatCurrency(transaction.amount)}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-emerald-600">
                        Completed
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(transaction)}
                        className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                        aria-label={`Edit ${transaction.note}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(transaction.id)}
                        className="rounded-full p-2 text-rose-500 transition hover:bg-rose-50 dark:hover:bg-rose-500/10"
                        aria-label={`Delete ${transaction.note}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex justify-center bg-[#eef2ee] p-5 dark:bg-slate-950">
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              <Plus className="h-4 w-4" />
              Add another transaction
            </button>
          </div>
        </>
      ) : (
        <div className="p-10 text-center">
          <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            No matching activity
          </h4>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Try another filter or add a new expense to populate this feed.
          </p>
        </div>
      )}
    </div>
  </section>
)

export default ActivityFeed
