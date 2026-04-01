import { ArrowUpRight, CircleHelp, Mail, MessageCircleMore, ShieldCheck } from 'lucide-react'

const supportItems = [
  {
    key: 'sms',
    title: 'Need help importing SMS?',
    description: 'Open the SMS import section and start parsing a bank debit message.',
    icon: MessageCircleMore,
    buttonLabel: 'Open SMS import',
  },
  {
    key: 'account',
    title: 'Need account support?',
    description: 'Write to support for onboarding help, account questions, or troubleshooting.',
    icon: Mail,
    buttonLabel: 'Email support',
  },
  {
    key: 'privacy',
    title: 'Data privacy',
    description: 'Read how your dashboard data is stored and what happens in offline mode.',
    icon: ShieldCheck,
    buttonLabel: 'View details',
  },
]

const SupportCard = ({ onOpenSmsImport, onEmailSupport, onViewPrivacy }) => {
  const actionMap = {
    sms: onOpenSmsImport,
    account: onEmailSupport,
    privacy: onViewPrivacy,
  }

  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-blue-50 p-3 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
          <CircleHelp className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Support Center
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Help, privacy notes, and quick guidance for the dashboard.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {supportItems.map((item) => {
          const Icon = item.icon

          return (
            <article
              key={item.key}
              className="rounded-3xl bg-[#eef2ee] p-5 dark:bg-slate-950"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-white p-3 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <Icon className="h-5 w-5" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {item.title}
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {item.description}
              </p>
              <button
                type="button"
                onClick={actionMap[item.key]}
                className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
              >
                {item.buttonLabel}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default SupportCard
