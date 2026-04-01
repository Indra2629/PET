import { formatCurrency } from '../utils/formatters'

const barColors = ['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-fuchsia-500', 'bg-slate-500']

const SpendingOverviewCard = ({ items }) => (
  <section className="space-y-6">
    <div className="flex items-end justify-between">
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Spending Overview
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Monthly insights by category
        </p>
      </div>
    </div>

    <div className="space-y-6 rounded-[2rem] bg-[#eef2ee] p-8 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.24)] dark:bg-slate-900">
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.name} className="space-y-2">
            <div className="flex items-center justify-between text-sm font-bold text-slate-800 dark:text-slate-200">
              <span>{item.name}</span>
              <span>{formatCurrency(item.value)}</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white dark:bg-slate-800">
              <div
                className={`h-full rounded-full ${barColors[index % barColors.length]}`}
                style={{ width: `${Math.max(item.percentage, 6)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800">
        <div className="flex -space-x-2">
          {['U', 'L', 'B'].map((label) => (
            <div
              key={label}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#eef2ee] bg-gradient-to-br from-blue-500 to-emerald-400 text-[10px] font-bold text-white dark:border-slate-900"
            >
              {label}
            </div>
          ))}
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#eef2ee] bg-white text-[10px] font-bold text-slate-600 dark:border-slate-900 dark:bg-slate-800 dark:text-slate-300">
            +{Math.max(items.length - 3, 0)}
          </div>
        </div>
        <p className="text-xs italic text-slate-500 dark:text-slate-400">
          Most spent on <strong>{items[0]?.name || 'Nothing yet'}</strong> this period
        </p>
      </div>
    </div>
  </section>
)

export default SpendingOverviewCard
