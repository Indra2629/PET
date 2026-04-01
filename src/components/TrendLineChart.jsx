import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatChartCurrency, formatCurrency } from '../utils/formatters'

const TrendLineChart = ({ data }) => (
  <section className="rounded-[2rem] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900">
    <div className="mb-4">
      <h3 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-slate-100">Spending trend</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">Running total for the currently filtered transactions.</p>
    </div>
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#dbe4ea" />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={formatChartCurrency} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Line
            type="monotone"
            dataKey="total"
            stroke="#14b8a6"
            strokeWidth={3}
            dot={{ r: 4, fill: '#0f172a' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </section>
)

export default TrendLineChart
