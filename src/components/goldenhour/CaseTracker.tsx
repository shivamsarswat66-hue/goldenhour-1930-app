import { useEffect, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import type { Strings } from '@/lib/i18n'
import { formatDate } from '@/lib/complaint'
import { cn } from '@/lib/utils'
import { BigButton, Panel, Section } from './shared'

export const TRACKER_KEY = 'gh1930.tracker.v1'

interface Step {
  done: boolean
  at: string | null // ISO timestamp
  ref: string
}

const blank = (): Step[] =>
  Array.from({ length: 5 }, () => ({ done: false, at: null, ref: '' }))

function load(): Step[] {
  try {
    const raw = localStorage.getItem(TRACKER_KEY)
    if (!raw) return blank()
    const parsed = JSON.parse(raw) as Step[]
    return blank().map((b, i) => ({ ...b, ...(parsed[i] ?? {}) }))
  } catch {
    return blank()
  }
}

const stamp = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })

export function CaseTracker({
  t,
  resetSignal,
  onReset,
}: {
  t: Strings
  resetSignal: number
  onReset: () => void
}) {
  const [steps, setSteps] = useState<Step[]>(blank)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setSteps(load())
    setReady(true)
  }, [resetSignal])

  const save = (next: Step[]) => {
    setSteps(next)
    try {
      localStorage.setItem(TRACKER_KEY, JSON.stringify(next))
    } catch {
      /* storage unavailable */
    }
  }

  const toggle = (i: number) =>
    save(
      steps.map((s, j) =>
        j === i
          ? {
              ...s,
              done: !s.done,
              at: !s.done ? new Date().toISOString() : null,
            }
          : s,
      ),
    )

  const setRef = (i: number, ref: string) =>
    save(steps.map((s, j) => (j === i ? { ...s, ref } : s)))

  const doneCount = steps.filter((s) => s.done).length
  const bankAt = steps[2].at
  const rbiFrom = bankAt
    ? new Date(new Date(bankAt).getTime() + 30 * 86_400_000)
    : null

  return (
    <Section
      id="tracker"
      eyebrow="Step 3 · Follow up"
      title={t.trackTitle}
      sub={t.trackSub}
      accent="safe"
    >
      <Panel>
        <div className="flex items-center gap-3">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-safe transition-[width] duration-500 motion-reduce:transition-none"
              style={{ width: `${(doneCount / 5) * 100}%` }}
            />
          </div>
          <span className="text-sm font-black text-navy">
            {doneCount}/5{' '}
            <span className="font-semibold text-slate-500">{t.progress}</span>
          </span>
        </div>

        <ol className={cn('mt-5 space-y-3', !ready && 'opacity-60')}>
          {steps.map((s, i) => (
            <li
              key={i}
              className={cn(
                'relative rounded-xl border-2 p-3.5 transition-colors motion-reduce:transition-none',
                s.done
                  ? 'border-emerald-300 bg-emerald-50'
                  : 'border-slate-200 bg-white',
              )}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={s.done}
                  aria-label={t.steps[i]}
                  onClick={() => toggle(i)}
                  className={cn(
                    'grid size-12 shrink-0 place-items-center rounded-xl border-2 text-lg font-black outline-none focus-visible:ring-4 focus-visible:ring-emerald-200',
                    s.done
                      ? 'border-safe bg-safe text-white'
                      : 'border-slate-300 bg-white text-slate-400 hover:border-safe',
                  )}
                >
                  {s.done ? (
                    <Check className="size-6" strokeWidth={3} />
                  ) : (
                    i + 1
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="pt-0.5 font-bold text-navy">{t.steps[i]}</div>
                  {s.done && s.at ? (
                    <div className="mt-0.5 text-xs font-semibold text-emerald-700">
                      ✓ {t.doneAt}: {stamp(s.at)}
                    </div>
                  ) : i === 4 && rbiFrom ? (
                    <div className="mt-0.5 text-xs font-semibold text-slate-500">
                      {t.rbiEligible}: {formatDate(rbiFrom)}
                    </div>
                  ) : null}
                  <label className="mt-2 block">
                    <span className="sr-only">{t.refLabels[i]}</span>
                    <input
                      value={s.ref}
                      onChange={(e) => setRef(i, e.target.value)}
                      placeholder={t.refLabels[i]}
                      className="min-h-12 w-full rounded-lg border-2 border-slate-200 bg-white px-3 font-mono text-sm text-navy outline-none placeholder:font-sans placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </label>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <BigButton
          tone="outline"
          className="mt-5 w-full border-red-200 text-crimson hover:border-crimson hover:bg-red-50"
          onClick={() => {
            if (window.confirm(t.resetConfirm)) onReset()
          }}
        >
          <RotateCcw className="size-5" /> {t.reset}
        </BigButton>
      </Panel>
    </Section>
  )
}
