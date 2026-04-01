import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { formatCurrency } from '../utils/formatters'

const PIE_COLORS = ['#0f172a', '#14b8a6', '#f59e0b', '#f97316', '#ec4899']

const CategoryPieChart = ({ data }) => (
  <section className="rounded-[2rem] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900">
    <div className="mb-4">
      <h3 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-slate-100">Category split</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">See where your filtered spending is concentrated.</p>
    </div>
    <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} innerRadius={72} outerRadius={104} dataKey="value" paddingAngle={3}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {data.map((entry, index) => (
          <div
            key={entry.name}
            className="flex items-center justify-between rounded-2xl bg-[#eef2ee] px-4 py-3 dark:bg-slate-950"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{entry.name}</span>
            </div>
            <span className="text-sm font-semibold text-slate-950 dark:text-slate-100">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default CategoryPieChart
