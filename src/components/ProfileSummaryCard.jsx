const ProfileSummaryCard = ({ profile, onEdit }) => {
  const initials = profile.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 text-lg font-bold text-white">
            {initials || 'AR'}
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {profile.fullName}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{profile.email}</p>
            <p className="mt-1 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
              {profile.membership}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
        >
          View Profile
        </button>
      </div>
    </section>
  )
}

export default ProfileSummaryCard
