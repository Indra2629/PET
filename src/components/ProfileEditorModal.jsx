import { X } from 'lucide-react'

const InfoRow = ({ label, value }) => (
  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
      {label}
    </p>
    <p className="mt-2 break-words text-base font-medium text-slate-900 dark:text-slate-100">
      {value}
    </p>
  </div>
)

const ProfileEditorModal = ({ isOpen, profile, onClose }) => {
  if (!isOpen) {
    return null
  }

  const initials = profile.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-4 backdrop-blur-sm md:items-center">
      <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-[0_30px_120px_-40px_rgba(15,23,42,0.65)] dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100">
              Profile Information
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              View the account details for the current user.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Close profile information"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex items-center gap-4 rounded-3xl bg-[#eef2ee] p-4 dark:bg-slate-950">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 text-lg font-bold text-white">
            {initials || 'AR'}
          </div>
          <div className="min-w-0">
            <p className="truncate text-lg font-bold text-slate-900 dark:text-slate-100">
              {profile.fullName}
            </p>
            <p className="truncate text-sm text-slate-500 dark:text-slate-400">
              {profile.email}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <InfoRow label="Full name" value={profile.fullName} />
          <InfoRow label="Email" value={profile.email} />
          <InfoRow label="Membership" value={profile.membership} />
        </div>
      </div>
    </div>
  )
}

export default ProfileEditorModal
