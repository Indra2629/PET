const GoalCard = ({ icon, title, subtitle, progress, tone }) => (
  <div className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.3)] transition hover:-translate-y-0.5 dark:bg-slate-900">
    <div
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${tone}`}
    >
      {icon}
    </div>
    <div className="flex-1">
      <h4 className="font-bold text-slate-900 dark:text-slate-100">{title}</h4>
      <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-blue-600 transition-all"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  </div>
)

export default GoalCard
