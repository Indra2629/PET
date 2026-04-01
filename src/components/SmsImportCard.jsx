import { useState } from 'react'
import { MessageSquareMore, Sparkles } from 'lucide-react'
import { parseSmsTransaction } from '../utils/smsParser'

const SAMPLE_SMS = [
  'Rs.250 debited from A/C XX1234 for Swiggy on 31-03-2026. Avl Bal Rs.25,400.',
  'INR 489 paid to Uber using HDFC Bank Card on 31-03-2026.',
]

const SmsImportCard = ({ onImport, autoImportStatus, isBridgeConnected }) => {
  const [smsText, setSmsText] = useState('')
  const [feedback, setFeedback] = useState('')

  const handleImport = () => {
    const result = parseSmsTransaction(smsText)

    if (result.error) {
      setFeedback(result.error)
      return
    }

    onImport(result.transaction)
    setFeedback(`Imported ${result.transaction.note} as ${result.transaction.category}.`)
    setSmsText('')
  }

  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(15,23,42,0.28)] dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
            <MessageSquareMore className="h-4 w-4" />
            SMS Parsing
          </div>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Import bank SMS into transactions
          </h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Paste a bank debit SMS, or connect an Android SMS bridge so new messages are imported automatically in the background.
          </p>
        </div>
        <Sparkles className="mt-1 hidden h-5 w-5 text-amber-500 sm:block" />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-[1.4fr_0.6fr]">
        <div>
          <textarea
            value={smsText}
            onChange={(event) => setSmsText(event.target.value)}
            placeholder="Example: Rs.250 debited for Swiggy using HDFC card..."
            className="min-h-36 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleImport}
              className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              Detect Transaction
            </button>
            <button
              type="button"
              onClick={() => setSmsText('')}
              className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Clear
            </button>
          </div>
          {feedback ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{feedback}</p>
          ) : null}
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Auto Import
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {autoImportStatus}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {isBridgeConnected
                ? 'Android bridge connected. Incoming SMS can be processed automatically.'
                : 'Web browsers cannot read SMS directly. An Android wrapper must forward incoming SMS to this dashboard.'}
            </p>
          </div>
        </div>

        <div className="space-y-3 rounded-3xl bg-[#eef2ee] p-4 dark:bg-slate-950">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            Sample SMS
          </p>
          {SAMPLE_SMS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setSmsText(sample)}
              className="w-full rounded-2xl bg-white px-4 py-3 text-left text-sm text-slate-600 transition hover:-translate-y-0.5 dark:bg-slate-900 dark:text-slate-300"
            >
              {sample}
            </button>
          ))}
          <p className="pt-2 text-xs text-slate-500 dark:text-slate-400">
            Background SMS detection needs an Android app, WebView wrapper, or another native bridge with SMS permissions.
          </p>
        </div>
      </div>
    </section>
  )
}

export default SmsImportCard
