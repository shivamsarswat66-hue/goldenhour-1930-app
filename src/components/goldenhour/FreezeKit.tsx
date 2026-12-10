import { useEffect, useState } from 'react'
import { AlertTriangle, ExternalLink, Phone } from 'lucide-react'
import type { Strings } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Panel, Section, bigBtn } from './shared'

const KEY = 'gh1930.checklist.v1'

export function FreezeKit({
  t,
  resetSignal,
}: {
  t: Strings
  resetSignal: number
}) {
  const [done, setDone] = useState<boolean[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      setDone(raw ? (JSON.parse(raw) as boolean[]) : [])
    } catch {
      setDone([])
    }
  }, [resetSignal])

  const toggle = (i: number) => {
    const next = [...done]
    next[i] = !next[i]
    setDone(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* storage unavailable */
    }
  }

  const links = [
    {
      href: 'https://cybercrime.gov.in',
      label: t.linkCyber,
      host: 'cybercrime.gov.in',
    },
    {
      href: 'https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism',
      label: t.linkNpci,
      host: 'npci.org.in',
    },
    {
      href: 'https://cms.rbi.org.in',
      label: t.linkRbi,
      host: 'cms.rbi.org.in',
    },
  ]

  return (
    <Section
      id="freeze"
      eyebrow="Step 1 · Freeze"
      title={t.freezeTitle}
      sub={t.freezeSub}
    >
      <div className="grid gap-4">
        <a
          href="tel:1930"
          className="gh-pulse flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-crimson px-5 text-xl font-black text-white outline-none hover:bg-red-700 focus-visible:ring-4 focus-visible:ring-red-300 sm:text-2xl"
        >
          <Phone className="size-6" fill="currentColor" />
          {t.call.replace('📞 ', '')}
        </a>
        <div className="flex gap-3 rounded-xl border border-amber/40 bg-amber/10 p-3.5 text-sm text-amber-100">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber" />
          <p>{t.callNote}</p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                bigBtn('safe'),
                'min-h-16 flex-col items-start justify-center gap-0.5 px-4 text-left',
              )}
            >
              <span className="flex w-full items-center justify-between gap-2">
                <span>✅ {l.label}</span>
                <ExternalLink className="size-4 shrink-0 opacity-80" />
              </span>
              <span className="text-xs font-medium text-emerald-100">
                {l.host}
              </span>
            </a>
          ))}
        </div>

        <Panel>
          <h3 className="text-lg font-extrabold">⏱️ {t.checklistTitle}</h3>
          <ol className="mt-3 space-y-2">
            {t.checklist.map((item, i) => (
              <li key={i}>
                <label
                  className={cn(
                    'flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border-2 p-3 transition-colors motion-reduce:transition-none',
                    done[i]
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-slate-200 bg-white hover:border-slate-300',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={!!done[i]}
                    onChange={() => toggle(i)}
                    className="mt-0.5 size-5 shrink-0 accent-[#059669]"
                  />
                  <span
                    className={cn(
                      'text-[15px]',
                      done[i] && 'text-slate-500 line-through',
                    )}
                  >
                    <span className="mr-1 font-black text-slate-400">
                      {i + 1}.
                    </span>
                    {item}
                  </span>
                </label>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </Section>
  )
}
