import { useState } from 'react'
import { X } from 'lucide-react'
import { CATEGORIES } from '../utils/constants'
import { createEmptyTransaction } from '../utils/finance'

const fieldClassName =
  'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:bg-white'

const TransactionForm = ({ isOpen, transaction, onClose, onSubmit }) => {
  const [formValues, setFormValues] = useState(transaction || createEmptyTransaction())

  if (!isOpen) {
    return null
  }

  const handleChange = (field, value) => {
    setFormValues((currentValues) => ({ ...currentValues, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formValues)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-4 backdrop-blur-sm md:items-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-[2rem] border border-white/80 bg-white p-6 shadow-[0_30px_120px_-40px_rgba(15,23,42,0.65)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">
              {transaction?.id ? 'Edit expense' : 'Add expense'}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              Capture every payment clearly
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100"
            aria-label="Close expense form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-600">
            Amount
            <input
              type="number"
              min="1"
              step="0.01"
              required
              value={formValues.amount}
              onChange={(event) => handleChange('amount', event.target.value)}
              className={`${fieldClassName} mt-2`}
              placeholder="0"
            />
          </label>

          <label className="text-sm text-slate-600">
            Category
            <select
              value={formValues.category}
              onChange={(event) => handleChange('category', event.target.value)}
              className={`${fieldClassName} mt-2`}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm text-slate-600">
            Date
            <input
              type="date"
              required
              value={formValues.date}
              onChange={(event) => handleChange('date', event.target.value)}
              className={`${fieldClassName} mt-2`}
            />
          </label>

          <label className="text-sm text-slate-600">
            Note
            <input
              type="text"
              required
              value={formValues.note}
              onChange={(event) => handleChange('note', event.target.value)}
              className={`${fieldClassName} mt-2`}
              placeholder="What was this for?"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            {transaction?.id ? 'Save changes' : 'Add expense'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default TransactionForm
