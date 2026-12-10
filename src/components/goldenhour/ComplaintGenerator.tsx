import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import {
  CalendarClock,
  ChevronDown,
  Copy,
  Image as ImageIcon,
  MessageCircle,
} from 'lucide-react'
import {
  BANKS,
  bankLetter,
  evidenceSummary,
  formatDate,
  isValidUTR,
  reportingDeadline,
  type CaseForm,
} from '@/lib/complaint'
import { downloadEvidenceCard } from '@/lib/evidence-card'
import type { Strings } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { BigButton, Panel, Section } from './shared'

const field =
  'w-full min-h-12 rounded-xl border-2 border-slate-200 bg-white px-3.5 text-[15px] text-navy outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'

export function ComplaintGenerator({
  t,
  form,
  setForm,
  flagTitles,
}: {
  t: Strings
  form: CaseForm
  setForm: (f: CaseForm) => void
  flagTitles: string[]
}) {
  const [tab, setTab] = useState<'bank' | 'portal'>('bank')
  const set = <K extends keyof CaseForm>(k: K, val: CaseForm[K]) =>
    setForm({ ...form, [k]: val })

  const letter = useMemo(() => bankLetter(form), [form])
  const summary = useMemo(
    () => evidenceSummary(form, flagTitles),
    [form, flagTitles],
  )
  const output = tab === 'bank' ? letter : summary
  const deadline = reportingDeadline(form.datetime)
  const utrBad = form.utr.length > 0 && !isValidUTR(form.utr)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output)
      toast.success(t.copied)
    } catch {
      // Fallback for older / non-secure contexts
      const ta = document.createElement('textarea')
      ta.value = output
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      if (ok) toast.success(t.copied)
      else toast.error('Copy failed — please select the text manually.')
    }
  }

  const whatsapp = () => {
    const header = '🚨 GoldenHour 1930 – Cyber fraud case\n\n'
    const url = `https://wa.me/?text=${encodeURIComponent(header + output)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const png = async () => {
    try {
      await downloadEvidenceCard(form, flagTitles)
      toast.success(t.pngDone)
    } catch {
      toast.error('Could not create the image on this browser.')
    }
  }

  return (
    <Section
      id="complaint"
      eyebrow="Step 2 · Report"
      title={t.compTitle}
      sub={t.compSub}
    >
      <Panel>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="f-name" label={t.fName}>
            <input
              id="f-name"
              className={field}
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              autoComplete="name"
              placeholder="e.g. Sunita Verma"
            />
          </Field>
          <Field id="f-bank" label={t.fBank}>
            <div className="relative">
              <select
                id="f-bank"
                className={cn(field, 'appearance-none pr-10')}
                value={form.bank}
                onChange={(e) => set('bank', e.target.value)}
              >
                <option value="">{t.fBankPick}</option>
                {BANKS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-navy" />
            </div>
            {form.bank === 'Other' && (
              <input
                aria-label={t.fOtherBank}
                className={cn(field, 'mt-2')}
                value={form.otherBank}
                onChange={(e) => set('otherBank', e.target.value)}
                placeholder={t.fOtherBank}
              />
            )}
          </Field>
          <Field id="f-amount" label={t.fAmount}>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-bold text-slate-500">
                ₹
              </span>
              <input
                id="f-amount"
                className={cn(field, 'pl-8')}
                inputMode="decimal"
                value={form.amount}
                onChange={(e) =>
                  set('amount', e.target.value.replace(/[^\d.]/g, ''))
                }
                placeholder="14500"
              />
            </div>
          </Field>
          <Field
            id="f-utr"
            label={t.fUtr}
            hint={utrBad ? t.fUtrBad : t.fUtrHint}
            warn={utrBad}
          >
            <input
              id="f-utr"
              className={cn(
                field,
                'font-mono tracking-wider',
                utrBad && 'border-amber',
              )}
              inputMode="numeric"
              maxLength={12}
              value={form.utr}
              onChange={(e) =>
                set('utr', e.target.value.replace(/\D/g, '').slice(0, 12))
              }
              placeholder="123456789012"
            />
          </Field>
          <Field id="f-scammer" label={t.fScammer}>
            <input
              id="f-scammer"
              className={field}
              value={form.scammer}
              onChange={(e) => set('scammer', e.target.value)}
              placeholder="fraud@ybl / 98XXXXXXXX"
              autoCapitalize="off"
              spellCheck={false}
            />
          </Field>
          <Field id="f-when" label={t.fWhen}>
            <input
              id="f-when"
              type="datetime-local"
              className={field}
              value={form.datetime}
              onChange={(e) => set('datetime', e.target.value)}
            />
          </Field>
        </div>

        {deadline && (
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-navy p-3.5 text-paper">
            <CalendarClock className="mt-0.5 size-5 shrink-0 text-amber" />
            <div>
              <div className="text-sm">
                {t.deadline}:{' '}
                <strong className="text-amber">{formatDate(deadline)}</strong>
              </div>
              <div className="text-xs text-slate-400">{t.deadlineNote}</div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Output"
          className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-200 p-1"
        >
          {(
            [
              ['bank', t.tabA],
              ['portal', t.tabB],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              type="button"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls="complaint-output"
              onClick={() => setTab(id)}
              className={cn(
                'min-h-12 rounded-lg px-2 text-[13px] font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm motion-reduce:transition-none',
                tab === id
                  ? 'bg-white text-navy shadow'
                  : 'text-slate-600 hover:text-navy',
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          id="complaint-output"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          tabIndex={0}
          className="mt-3 max-h-96 overflow-auto rounded-xl border-2 border-slate-200 bg-white p-4 font-mono text-[12.5px] leading-relaxed whitespace-pre-wrap text-slate-800 outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
        >
          {output}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <BigButton tone="navy" onClick={copy}>
            <Copy className="size-5" /> {t.copy.replace('📋 ', '')}
          </BigButton>
          <BigButton tone="safe" onClick={whatsapp}>
            <MessageCircle className="size-5" /> {t.whatsapp.replace('💬 ', '')}
          </BigButton>
          <BigButton tone="outline" onClick={png}>
            <ImageIcon className="size-5" /> {t.png.replace('🖼️ ', '')}
          </BigButton>
        </div>
      </Panel>
    </Section>
  )
}

function Field({
  id,
  label,
  hint,
  warn,
  children,
}: {
  id: string
  label: string
  hint?: string
  warn?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-bold text-slate-700"
      >
        {label}
      </label>
      {children}
      {hint && (
        <p
          className={cn(
            'mt-1 text-xs',
            warn ? 'font-semibold text-amber-700' : 'text-slate-500',
          )}
        >
          {hint}
        </p>
      )}
    </div>
  )
}
