import { Download, MoonStar, Plus, SunMedium, WalletCards } from 'lucide-react'

const Header = ({ darkMode, onToggleDarkMode, onOpenForm, onExport }) => (
  <header className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.22),_transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.95),rgba(241,245,249,0.72))] p-6 shadow-[0_26px_90px_-38px_rgba(15,23,42,0.55)] backdrop-blur xl:p-8">
    <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(90deg,rgba(14,165,233,0.12),rgba(16,185,129,0.18),rgba(251,191,36,0.12))]" />
    <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">
          <WalletCards className="h-4 w-4" />
          Extrackk
        </div>
        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
          Your money flow, designed with calm and clarity.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
          Track spending, visualize habits, and stay on top of budgets with a clean dashboard inspired by modern wallet apps.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={onExport}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-white"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
        <button
          onClick={onToggleDarkMode}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-white"
        >
          {darkMode ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          {darkMode ? 'Light mode' : 'Dark mode'}
        </button>
        <button
          onClick={onOpenForm}
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          Add expense
        </button>
      </div>
    </div>
  </header>
)

export default Header
