import { Pencil, Trash2 } from 'lucide-react'
import { CATEGORY_STYLES } from '../utils/constants'
import { formatCurrency, formatDisplayDate } from '../utils/formatters'

const TransactionList = ({ title, transactions, onEdit, onDelete, compact = false }) => {
  const visibleTransactions = compact ? transactions.slice(0, 5) : transactions

  return (
    <section className="rounded-[2rem] border border-white/65 bg-white/72 p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.35)] backdrop-blur">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h3>
          <p className="text-sm text-slate-500">
            {visibleTransactions.length} transaction{visibleTransactions.length === 1 ? '' : 's'} shown
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {visibleTransactions.map((transaction) => {
          const styles = CATEGORY_STYLES[transaction.category] || CATEGORY_STYLES.Others

          return (
            <article
              key={transaction.id}
              className="flex flex-col gap-4 rounded-[1.5rem] border border-slate-100 bg-slate-50/80 p-4 transition hover:-translate-y-0.5 hover:bg-white sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.bg} ${styles.text}`}>
                  {transaction.category}
                </div>
                <div>
                  <p className="font-medium text-slate-900">{transaction.note}</p>
                  <p className="text-sm text-slate-500">{formatDisplayDate(transaction.date)}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <p className="text-lg font-semibold text-slate-950">
                  {formatCurrency(transaction.amount)}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(transaction)}
                    className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:bg-white hover:text-slate-800"
                    aria-label={`Edit ${transaction.note}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="rounded-full border border-rose-100 p-2 text-rose-500 transition hover:bg-rose-50"
                    aria-label={`Delete ${transaction.note}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default TransactionList
