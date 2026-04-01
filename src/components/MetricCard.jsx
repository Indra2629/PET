const MetricCard = ({ eyebrow, title, value, hint, accent = 'from-white to-white' }) => (
  <article
    className={`rounded-[2rem] border border-white/65 bg-gradient-to-br ${accent} p-5 shadow-[0_18px_60px_-28px_rgba(15,23,42,0.45)] backdrop-blur xl:p-6`}
  >
    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
      {eyebrow}
    </p>
    <h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
      {title}
    </h3>
    <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
      {value}
    </p>
    <p className="mt-3 text-sm text-slate-500">{hint}</p>
  </article>
)

export default MetricCard
