import {
  ArrowUpRight,
  Car,
  ChartColumn,
  Goal,
  Grid2x2,
  Plane,
  Settings,
  Send,
  TrendingUp,
  Wallet,
  WalletCards,
} from 'lucide-react'
import { useState } from 'react'
import SidebarNav from '../components/SidebarNav'
import TopBar from '../components/TopBar'
import FiltersBar from '../components/FiltersBar'
import TransactionForm from '../components/TransactionForm'
import SpendingBarChart from '../components/SpendingBarChart'
import CategoryPieChart from '../components/CategoryPieChart'
import TrendLineChart from '../components/TrendLineChart'
import BudgetBanner from '../components/BudgetBanner'
import GoalCard from '../components/GoalCard'
import SpendingOverviewCard from '../components/SpendingOverviewCard'
import ActivityFeed from '../components/ActivityFeed'
import SmsImportCard from '../components/SmsImportCard'
import SupportCard from '../components/SupportCard'
import SupportDetailsModal from '../components/SupportDetailsModal'
import ProfileEditorModal from '../components/ProfileEditorModal'
import ProfileSummaryCard from '../components/ProfileSummaryCard'
import ConfirmModal from '../components/ConfirmModal'
import { useFinanceDashboard } from '../hooks/useFinanceDashboard'
import { useSmsAutoImport } from '../hooks/useSmsAutoImport'
import { downloadTransactionsCsv } from '../utils/csv'
import { formatCurrency, formatPercent } from '../utils/formatters'

const DashboardPage = ({ darkMode, onToggleDarkMode, onLogout, authUser }) => {
  const {
    financeState,
    profile,
    filters,
    filteredTransactions,
    insights,
    isFormOpen,
    selectedTransaction,
    setFilters,
    setIsFormOpen,
    setSelectedTransaction,
    upsertTransaction,
    deleteTransaction,
    updateBudget,
    isLoading,
    error,
  } = useFinanceDashboard(authUser, onLogout)
  const [activeSection, setActiveSection] = useState('home')
  const [formInstanceKey, setFormInstanceKey] = useState(0)
  const [isProfileEditorOpen, setIsProfileEditorOpen] = useState(false)
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false)
  const [supportModal, setSupportModal] = useState(null)
  const { autoImportStatus, isBridgeConnected } = useSmsAutoImport({
    onImport: upsertTransaction,
  })

  const displayProfile = {
    ...profile,
    fullName: authUser?.fullName || profile.fullName,
    email: authUser?.email || profile.email,
  }

  const profileInitials = displayProfile.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  const handleFilterChange = (field, value) => {
    setFilters((currentFilters) => ({ ...currentFilters, [field]: value }))
  }

  const handleEdit = (transaction) => {
    setSelectedTransaction(transaction)
    setFormInstanceKey((currentValue) => currentValue + 1)
    setIsFormOpen(true)
  }

  const handleCreate = () => {
    setSelectedTransaction(null)
    setFormInstanceKey((currentValue) => currentValue + 1)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setSelectedTransaction(null)
    setIsFormOpen(false)
  }

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId)
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const emergencyTarget = financeState.budget * 4
  const emergencyProgress = emergencyTarget > 0
    ? Math.min((insights.totalBalance / emergencyTarget) * 100, 100)
    : 0
  const categoryOverview = insights.categoryBreakdown.length
    ? insights.categoryBreakdown.map((item) => ({
        ...item,
        percentage: insights.filteredSpend > 0 ? (item.value / insights.filteredSpend) * 100 : 0,
      }))
    : [{ name: 'No spending yet', value: 0, percentage: 0 }]

  return (
    <>
      <SidebarNav
        onOpenForm={handleCreate}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onSupport={() => handleNavigate('support')}
        profile={{
          ...displayProfile,
          initials: profileInitials || 'AR',
        }}
        onProfileClick={() => {
          setActiveSection('profile')
          setIsProfileEditorOpen(true)
        }}
        onLogout={() => {
          setIsLogoutConfirmOpen(true)
        }}
      />

      <main className="min-h-screen md:ml-64">
        <TopBar
          search={filters.search}
          onSearchChange={(value) => handleFilterChange('search', value)}
          darkMode={darkMode}
          onToggleDarkMode={onToggleDarkMode}
          onExport={() => downloadTransactionsCsv(filteredTransactions)}
        />

        <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-200">
              {error}
            </div>
          ) : null}

          {isLoading ? (
            <div className="rounded-[2rem] bg-white p-8 text-sm text-slate-500 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900 dark:text-slate-300">
              Loading dashboard data from MySQL...
            </div>
          ) : null}

          <section id="home" className="grid scroll-mt-28 grid-cols-1 gap-6 xl:grid-cols-[1.7fr_1fr]">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 p-8 text-white shadow-[0_24px_60px_-28px_rgba(0,91,191,0.45)]">
              <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-between gap-8">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-100/90">
                    Total Available Balance
                  </p>
                  <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                    {formatCurrency(insights.totalBalance)}
                  </h2>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-2 text-sm font-semibold text-emerald-100">
                    <TrendingUp className="h-4 w-4" />
                    {formatPercent(insights.monthly.delta)} compared to last month
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleCreate}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/85 px-5 py-4 font-bold text-blue-700 transition hover:bg-white"
                  >
                    <Wallet className="h-5 w-5" />
                    Add Expense
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadTransactionsCsv(filteredTransactions)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 font-bold text-white transition hover:bg-white/15"
                  >
                    <Send className="h-5 w-5" />
                    Export Data
                  </button>
                </div>
              </div>

              <div className="absolute -right-12 -top-10 h-64 w-64 rounded-full bg-white/12 blur-3xl" />
              <div className="absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-emerald-300/16 blur-3xl" />
            </div>

            <div className="grid gap-6">
              <div className="rounded-[2rem] bg-white p-8 text-center shadow-[0_12px_32px_-18px_rgba(15,23,42,0.3)] dark:bg-slate-900">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Emergency Fund
                </h3>
                <div className="relative mx-auto mt-6 flex h-40 w-40 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="10"
                      className="text-emerald-100 dark:text-slate-800"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray="301.44"
                      strokeDashoffset={301.44 - (301.44 * emergencyProgress) / 100}
                      className="text-emerald-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-slate-900 dark:text-slate-100">
                      {Math.round(emergencyProgress)}%
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                      Achieved
                    </span>
                  </div>
                </div>
                <div className="mt-5">
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {formatCurrency(Math.min(insights.totalBalance, emergencyTarget))}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Target: {formatCurrency(emergencyTarget)}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-[2rem] bg-[#eef2ee] p-6 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.2)] dark:bg-slate-900">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    This month
                  </p>
                  <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                    {formatCurrency(insights.monthly.currentTotal)}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600">
                    <ArrowUpRight className="h-4 w-4" />
                    {formatPercent(insights.monthly.delta)} vs previous month
                  </p>
                </div>
                <div className="rounded-[2rem] bg-[#eef2ee] p-6 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.2)] dark:bg-slate-900">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    Visible spend
                  </p>
                  <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                    {formatCurrency(insights.filteredSpend)}
                  </p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {filteredTransactions.length} matching transactions
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div id="profile" className="scroll-mt-28">
            <ProfileSummaryCard
              profile={displayProfile}
              onEdit={() => setIsProfileEditorOpen(true)}
            />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div id="insights" className="scroll-mt-28">
              <SpendingOverviewCard items={categoryOverview} />
            </div>

            <section id="goals" className="scroll-mt-28 space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    Active Goals
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Savings milestones connected to your current balance.
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <GoalCard
                  title="New Car Fund"
                  subtitle={`${formatCurrency(Math.round(insights.totalBalance * 0.28))} of ${formatCurrency(550000)}`}
                  progress={(insights.totalBalance * 0.28 * 100) / 550000}
                  tone="bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                  icon={<Car className="h-6 w-6" />}
                />
                <GoalCard
                  title="Japan Summer Trip"
                  subtitle={`${formatCurrency(Math.round(insights.totalBalance * 0.12))} of ${formatCurrency(180000)}`}
                  progress={(insights.totalBalance * 0.12 * 100) / 180000}
                  tone="bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                  icon={<Plane className="h-6 w-6" />}
                />
              </div>
            </section>
          </div>

          <div id="settings" className="scroll-mt-28">
            <BudgetBanner
              budget={financeState.budget}
              usage={insights.budgetUsage}
              monthlySpend={insights.monthly.currentTotal}
              onBudgetChange={updateBudget}
            />
          </div>

          <div id="wallets" className="scroll-mt-28">
            <FiltersBar filters={filters} onChange={handleFilterChange} />
          </div>

          <div id="sms-import" className="scroll-mt-28">
            <SmsImportCard
              onImport={upsertTransaction}
              autoImportStatus={autoImportStatus}
              isBridgeConnected={isBridgeConnected}
            />
          </div>

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <SpendingBarChart data={insights.monthlySeries} />
            <CategoryPieChart data={insights.categoryBreakdown} />
          </section>

          <TrendLineChart data={insights.trendSeries} />

          <ActivityFeed
            transactions={filteredTransactions}
            filters={filters}
            onCategoryChange={(value) => handleFilterChange('category', value)}
            onEdit={handleEdit}
            onDelete={deleteTransaction}
            onAdd={handleCreate}
          />

          <div id="support" className="scroll-mt-28">
            <SupportCard
              onOpenSmsImport={() => handleNavigate('sms-import')}
              onEmailSupport={() => {
                window.location.href = `mailto:support@extrackk.app?subject=${encodeURIComponent('Extrackk Support Request')}`
              }}
              onViewPrivacy={() =>
                setSupportModal({
                  title: 'Data privacy',
                  content:
                    'Extrackk stores user data in the configured backend when available. If the backend is offline, the application temporarily saves changes locally so you can keep working until the connection is restored.',
                })
              }
            />
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between rounded-t-[2rem] border-t border-slate-200 bg-white px-6 py-3 shadow-[0_-12px_30px_-20px_rgba(15,23,42,0.45)] dark:border-slate-800 dark:bg-slate-950 md:hidden">
        {[
          { label: 'Home', id: 'home', icon: Grid2x2 },
          { label: 'Insights', id: 'insights', icon: ChartColumn },
          { label: 'Wallets', id: 'wallets', icon: WalletCards },
          { label: 'Goals', id: 'goals', icon: Goal },
          { label: 'Settings', id: 'settings', icon: Settings },
        ].map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`flex flex-col items-center gap-1 text-[10px] font-bold ${
                activeSection === item.id ? 'text-blue-600' : 'text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <TransactionForm
        key={`${selectedTransaction?.id || 'new-transaction'}-${formInstanceKey}`}
        isOpen={isFormOpen}
        transaction={selectedTransaction}
        onClose={handleCloseForm}
        onSubmit={upsertTransaction}
      />

      <ProfileEditorModal
        isOpen={isProfileEditorOpen}
        profile={displayProfile}
        onClose={() => setIsProfileEditorOpen(false)}
      />

      <ConfirmModal
        isOpen={isLogoutConfirmOpen}
        title="Log out?"
        message="Do you want to log out?"
        confirmLabel="Yes"
        cancelLabel="No"
        onCancel={() => setIsLogoutConfirmOpen(false)}
        onConfirm={() => {
          setIsLogoutConfirmOpen(false)
          onLogout()
        }}
      />

      <SupportDetailsModal
        isOpen={Boolean(supportModal)}
        title={supportModal?.title || ''}
        content={supportModal?.content || ''}
        onClose={() => setSupportModal(null)}
      />
    </>
  )
}

export default DashboardPage
