import { AlertTriangle } from 'lucide-react'
import { formatCurrency } from '../utils/formatters'

const BudgetBanner = ({ budget, usage, monthlySpend, onBudgetChange }) => {
  const isOverBudget = usage >= 100

  return (
    <section className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-[0_24px_90px_-40px_rgba(15,23,42,0.85)]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/12 p-2">
              <AlertTriangle className="h-5 w-5 text-amber-300" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Monthly budget tracker</h3>
              <p className="text-sm text-slate-300">
                {isOverBudget
                  ? `You have crossed the budget by ${formatCurrency(monthlySpend - budget)}.`
                  : `You have ${formatCurrency(Math.max(budget - monthlySpend, 0))} left this month.`}
              </p>
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? 'bg-rose-400' : 'bg-emerald-400'}`}
              style={{ width: `${Math.min(usage, 100)}%` }}
            />
          </div>
        </div>

        <label className="flex min-w-[220px] flex-col gap-2 text-sm text-slate-300">
          Budget limit
          <input
            type="number"
            min="0"
            defaultValue={budget}
            onBlur={(event) => onBudgetChange(event.target.value)}
            className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-base text-white outline-none ring-0 placeholder:text-slate-500 focus:border-blue-300"
          />
        </label>
      </div>
    </section>
  )
}

export default BudgetBanner
