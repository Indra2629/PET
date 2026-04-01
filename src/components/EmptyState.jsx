const EmptyState = () => (
  <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/60 p-8 text-center">
    <h3 className="text-lg font-semibold text-slate-900">No transactions found</h3>
    <p className="mt-2 text-sm text-slate-500">
      Try changing the filters or add a new expense to start tracking.
    </p>
  </div>
)

export default EmptyState
