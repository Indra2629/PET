import { useState } from 'react'
import { Apple, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react'

const inputClassName =
  'w-full rounded-t-xl border-b-2 border-slate-300/40 bg-[#e9edf7] px-4 py-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 dark:focus:text-slate-100'

const LoginPage = ({ onAuthenticate }) => {
  const [mode, setMode] = useState('login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isRegisterMode = mode === 'register'

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (isRegisterMode && password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setIsSubmitting(true)
      await onAuthenticate({
        mode,
        fullName,
        email,
        password,
        rememberMe,
      })
    } catch (requestError) {
      setError(requestError.message || 'Could not sign you in right now.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen overflow-hidden bg-[#f9f9ff] text-[#191c23]">
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#005bbf_0%,#1a73e8_100%)] p-16 text-white lg:flex">
        <div className="z-10">
          <h1 className="text-4xl font-extrabold tracking-tight">Extrackk</h1>
          <p className="mt-2 text-lg font-medium opacity-80">Extrackk Financial Sanctuary</p>
        </div>

        <div className="z-10 max-w-md">
          <h2 className="text-5xl font-bold leading-tight">
            Track every rupee in a real account, not a demo wallet.
          </h2>
          <div className="mt-8 flex items-center gap-4 rounded-xl bg-white/70 px-8 py-6 text-slate-900 shadow-lg backdrop-blur-xl">
            <div className="rounded-lg bg-blue-600/10 p-3 text-blue-700">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight">Private per-user storage</p>
              <p className="text-sm opacity-70">
                Each account starts empty and saves data to the backend under that user only.
              </p>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-48 -left-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.16),_transparent_42%)] mix-blend-overlay opacity-50" />
        </div>
      </section>

      <section className="flex w-full items-center justify-center bg-[#f9f9ff] p-8 lg:w-1/2">
        <div className="w-full max-w-md space-y-10">
          <div className="mb-12 lg:hidden">
            <h1 className="text-3xl font-extrabold tracking-tight text-blue-700">Extrackk</h1>
            <p className="font-medium text-slate-500">Welcome to your Sanctuary</p>
          </div>

          <header>
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">
              {isRegisterMode ? 'Create Your Account' : 'Welcome Back'}
            </h2>
            <p className="text-slate-900">
              {isRegisterMode
                ? 'Start with a clean account and let the backend store your own financial data.'
                : 'Sign in to your saved dashboard.'}
            </p>
          </header>

          <div className="rounded-2xl bg-white p-1 shadow-sm">
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  !isRegisterMode ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isRegisterMode ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Create Account
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="flex items-center justify-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-slate-400"
              disabled
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-slate-700 ring-1 ring-slate-200">
                G
              </span>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-slate-400"
              disabled
            >
              <Apple className="h-5 w-5" />
              Apple
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isRegisterMode ? (
              <div className="space-y-2">
                <label htmlFor="fullName" className="ml-1 text-sm font-semibold text-slate-500">
                  Full Name
                </label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Your full name"
                    required={isRegisterMode}
                    className={`${inputClassName} pl-11`}
                  />
                </div>
              </div>
            ) : null}

            <div className="space-y-2">
              <label htmlFor="email" className="ml-1 text-sm font-semibold text-slate-500">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  required
                  className={`${inputClassName} pl-11`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="ml-1 text-sm font-semibold text-slate-500">
                Password
              </label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  required
                  minLength={8}
                  className={`${inputClassName} pl-11 pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((currentValue) => !currentValue)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {isRegisterMode ? (
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="ml-1 text-sm font-semibold text-slate-500">
                  Confirm Password
                </label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Repeat your password"
                    required={isRegisterMode}
                    minLength={8}
                    className={`${inputClassName} pl-11`}
                  />
                </div>
              </div>
            ) : null}

            <label className="ml-1 flex items-center gap-3 text-sm font-medium text-slate-500">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-200"
              />
              Stay logged in on this device
            </label>

            {error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[linear-gradient(135deg,#005bbf_0%,#1a73e8_100%)] py-4 text-lg font-bold text-white shadow-lg transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting
                ? isRegisterMode
                  ? 'Creating account...'
                  : 'Signing in...'
                : isRegisterMode
                  ? 'Create Account'
                  : 'Sign In'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
