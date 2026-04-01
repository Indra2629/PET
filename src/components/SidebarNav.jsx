import {
  CircleHelp,
  Goal,
  Grid2x2,
  LogOut,
  Settings,
  WalletCards,
  ChartColumn,
} from 'lucide-react'

const navItems = [
  { label: 'Home', icon: Grid2x2, id: 'home' },
  { label: 'Insights', icon: ChartColumn, id: 'insights' },
  { label: 'Wallets', icon: WalletCards, id: 'wallets' },
  { label: 'Goals', icon: Goal, id: 'goals' },
  { label: 'Settings', icon: Settings, id: 'settings' },
]

const SidebarNav = ({
  onOpenForm,
  activeSection,
  onNavigate,
  onSupport,
  onLogout,
  profile,
  onProfileClick,
}) => (
  <aside className="hidden h-screen w-64 shrink-0 flex-col bg-[#050919] px-4 py-8 text-slate-300 md:fixed md:left-0 md:top-0 md:flex">
    <div className="mb-10 px-2">
      <p className="text-[2rem] font-extrabold tracking-[-0.04em] text-blue-300">
        Extrackk
      </p>
      <p className="mt-2 text-sm font-medium text-slate-400">
        Track smarter, spend clearer.
      </p>
    </div>

    <nav className="flex-1 space-y-2">
      {navItems.map((item) => {
        const Icon = item.icon

        return (
          <button
            key={item.label}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`flex w-full items-center gap-4 rounded-[1.4rem] px-5 py-4 text-left text-[1.05rem] font-semibold transition-all ${
              activeSection === item.id
                ? 'bg-[#131c33] text-blue-300 ring-1 ring-inset ring-[#27375e] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]'
                : 'text-slate-400 hover:bg-[#0c1428] hover:text-slate-200'
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} />
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>

    <div className="mt-8 space-y-4">
      <button
        type="button"
        onClick={onOpenForm}
        className="w-full rounded-[1.4rem] bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-4 text-lg font-bold text-white shadow-[0_18px_38px_-16px_rgba(37,99,235,0.8)] transition hover:opacity-95"
      >
        Add Transaction
      </button>

      <button
        type="button"
        onClick={onProfileClick}
        className="flex w-full items-center gap-3 overflow-hidden rounded-[1.4rem] bg-[#121b31] px-4 py-5 text-left transition hover:bg-[#17223c]"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 text-base font-bold text-white">
          {profile.initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[1.05rem] font-bold text-white">{profile.fullName}</p>
          <p className="truncate text-sm text-slate-400">{profile.email}</p>
        </div>
      </button>

      <button
        type="button"
        onClick={onSupport}
        className="flex w-full items-center gap-4 rounded-[1.2rem] px-4 py-3 text-[1.05rem] font-medium text-slate-400 transition hover:bg-[#0c1428] hover:text-slate-200"
      >
        <CircleHelp className="h-5 w-5" strokeWidth={1.8} />
        Support
      </button>
      <button
        type="button"
        onClick={onLogout}
        className="flex w-full items-center gap-4 rounded-[1.2rem] px-4 py-3 text-[1.05rem] font-medium text-slate-400 transition hover:bg-[#0c1428] hover:text-slate-200"
      >
        <LogOut className="h-5 w-5" strokeWidth={1.8} />
        Log out
      </button>
    </div>
  </aside>
)

export default SidebarNav
