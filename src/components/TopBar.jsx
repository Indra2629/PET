import { Bell, CircleHelp, Download, MoonStar, Search, SunMedium } from 'lucide-react'

const iconButtonClassName =
  'rounded-full p-2 text-slate-500 transition hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800'

const TopBar = ({
  search,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
  onExport,
}) => (
  <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-slate-200/60 bg-slate-100/75 px-4 py-4 backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-900/75 sm:px-6">
    <div className="relative w-full max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search transactions or insights..."
        className="w-full rounded-full border-none bg-white pl-10 pr-4 py-2.5 text-sm text-slate-700 shadow-sm outline-none ring-2 ring-transparent transition focus:ring-blue-200 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-blue-500/30"
      />
    </div>

    <div className="flex items-center gap-2 sm:gap-3">
      <button type="button" onClick={onExport} className={`${iconButtonClassName} hidden sm:block`}>
        <Download className="h-5 w-5" />
      </button>
      <button type="button" onClick={onToggleDarkMode} className={iconButtonClassName}>
        {darkMode ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}
      </button>
      <button type="button" className={iconButtonClassName}>
        <Bell className="h-5 w-5" />
      </button>
      <button type="button" className={iconButtonClassName}>
        <CircleHelp className="h-5 w-5" />
      </button>
    </div>
  </header>
)

export default TopBar
