import { Fragment } from 'react'
import { Check, Volume2, VolumeX, X } from 'lucide-react'
import {
  CHIP_IDS,
  CHIP_LABELS,
  WARNINGS,
  type Analysis,
  type FlagId,
  type Lang,
} from '@/lib/scam-engine'
import type { Strings } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { BigButton, Panel, Section } from './shared'
import { useSpeech } from './useSpeech'

const LEVEL_STYLE = {
  safe: {
    color: '#059669',
    bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  },
  caution: {
    color: '#D97706',
    bg: 'bg-amber-50 border-amber-200 text-amber-900',
  },
  extreme: { color: '#DC2626', bg: 'bg-red-50 border-red-300 text-red-900' },
} as const

export function Detector({
  t,
  lang,
  text,
  setText,
  chips,
  setChips,
  analysis,
}: {
  t: Strings
  lang: Lang
  text: string
  setText: (s: string) => void
  chips: FlagId[]
  setChips: (c: FlagId[]) => void
  analysis: Analysis
}) {
  const { supported, speaking, speak, stop } = useSpeech()
  const hasInput = text.trim().length > 0 || chips.length > 0
  const style = LEVEL_STYLE[analysis.level]
  const levelLabel = { safe: t.safe, caution: t.caution, extreme: t.extreme }[
    analysis.level
  ]
  const levelMsg = {
    safe: t.safeMsg,
    caution: t.cautionMsg,
    extreme: t.extremeMsg,
  }[analysis.level]

  const toggle = (id: FlagId) =>
    setChips(
      chips.includes(id) ? chips.filter((c) => c !== id) : [...chips, id],
    )

  return (
    <Section
      id="detector"
      eyebrow="Step 0 · Verify"
      title={t.detTitle}
      sub={t.detSub}
      accent="amber"
    >
      <Panel>
        <label htmlFor="scam-text" className="sr-only">
          {t.detPlaceholder}
        </label>
        <div className="relative">
          <textarea
            id="scam-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.detPlaceholder}
            rows={5}
            className="w-full resize-y rounded-xl border-2 border-slate-200 bg-white p-3.5 pr-12 text-[15px] leading-relaxed text-navy outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
          {hasInput && (
            <button
              type="button"
              onClick={() => {
                setText('')
                setChips([])
              }}
              aria-label={t.clear}
              className="absolute top-2 right-2 grid size-10 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-navy"
            >
              <X className="size-5" />
            </button>
          )}
        </div>

        <p className="mt-4 mb-2 text-sm font-bold text-slate-700">
          {t.detChips}
        </p>
        <div className="flex flex-wrap gap-2">
          {CHIP_IDS.map((id) => {
            const on = chips.includes(id)
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(id)}
                className={cn(
                  'inline-flex min-h-12 items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-left text-sm font-semibold transition-colors outline-none focus-visible:ring-4 focus-visible:ring-red-200 motion-reduce:transition-none',
                  on
                    ? 'border-crimson bg-crimson text-white'
                    : 'border-red-200 bg-red-50 text-red-900 hover:border-crimson',
                )}
              >
                <span
                  className={cn(
                    'grid size-5 shrink-0 place-items-center rounded-md border-2',
                    on
                      ? 'border-white bg-white text-crimson'
                      : 'border-red-300 bg-white',
                  )}
                >
                  {on && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                {CHIP_LABELS[lang][id]}
              </button>
            )
          })}
        </div>

        {/* Result */}
        <div aria-live="polite" className="mt-6">
          {!hasInput ? (
            <div className="rounded-xl border-2 border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
              <Gauge score={0} color="#CBD5E1" />
              <p className="mt-2">{t.emptyMsg}</p>
            </div>
          ) : (
            <div className={cn('rounded-xl border-2 p-4 sm:p-5', style.bg)}>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
                <Gauge score={analysis.score} color={style.color} />
                <div className="text-center sm:text-left">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-70">
                    {t.riskLabel}
                  </div>
                  <div
                    className={cn(
                      'text-2xl font-black tracking-tight sm:text-3xl',
                      analysis.level === 'extreme' &&
                        'animate-pulse motion-reduce:animate-none',
                    )}
                    style={{ color: style.color }}
                  >
                    {analysis.level === 'extreme'
                      ? '⛔ '
                      : analysis.level === 'caution'
                        ? '⚠️ '
                        : '✅ '}
                    {levelLabel}
                  </div>
                  <p className="mt-1 text-sm font-medium">{levelMsg}</p>
                </div>
              </div>

              {analysis.flags.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider">
                    {t.flagsFound} ({analysis.flags.length})
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {analysis.flags.map((f) => (
                      <li
                        key={f.rule.id}
                        className="rounded-lg bg-white/80 p-3 text-navy ring-1 ring-black/5"
                      >
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="font-bold text-crimson">
                            🚩 {f.rule.title[lang]}
                          </span>
                          {f.fromChip && (
                            <span className="rounded-full bg-navy px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-paper">
                              {t.reportedByYou}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-slate-700">
                          {f.rule.explain[lang]}
                        </p>
                        {f.fromText && (
                          <p className="mt-1.5 text-xs text-slate-500">
                            {t.detectedFrom}:{' '}
                            {f.hits.map((h, i) => (
                              <mark
                                key={i}
                                className="mr-1 rounded bg-red-100 px-1 py-0.5 font-semibold text-red-800"
                              >
                                {h}
                              </mark>
                            ))}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {text.trim() && analysis.matches.length > 0 && (
                <div className="mt-4 max-h-56 overflow-auto rounded-lg bg-white p-3 text-sm leading-relaxed whitespace-pre-wrap text-slate-700 ring-1 ring-black/5">
                  <Highlighted text={text} analysis={analysis} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Voice alert */}
        <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <BigButton
            tone="crimson"
            onClick={() => speak(WARNINGS.en, 'en-IN')}
            disabled={supported === false}
          >
            <Volume2 className="size-5" /> {t.playEn.replace('🔊 ', '')}
          </BigButton>
          <BigButton
            tone="crimson"
            onClick={() => speak(WARNINGS.hi, 'hi-IN')}
            disabled={supported === false}
          >
            <Volume2 className="size-5" /> {t.playHi.replace('🔊 ', '')}
          </BigButton>
          <BigButton tone="navy" onClick={stop} disabled={!speaking}>
            <VolumeX className="size-5" /> {t.stop.replace('⏹ ', '')}
          </BigButton>
        </div>
        {supported === false && (
          <div
            role="alert"
            className="mt-3 rounded-xl border-2 border-crimson bg-red-50 p-4 text-red-900"
          >
            <p className="text-sm font-semibold">{t.noSpeech}</p>
            <p className="mt-2 text-lg leading-snug font-black">
              {WARNINGS[lang === 'hi' ? 'hi' : 'en']}
            </p>
          </div>
        )}
        {speaking && (
          <p
            className="mt-2 text-center text-xs font-semibold text-crimson"
            aria-live="polite"
          >
            🔊 {lang === 'hi' ? 'Warning chal rahi hai…' : 'Playing warning…'}
          </p>
        )}
      </Panel>
    </Section>
  )
}

function Highlighted({ text, analysis }: { text: string; analysis: Analysis }) {
  const parts: React.ReactNode[] = []
  let cur = 0
  analysis.matches.forEach((m, i) => {
    if (m.start > cur)
      parts.push(<Fragment key={`t${i}`}>{text.slice(cur, m.start)}</Fragment>)
    parts.push(
      <mark
        key={`m${i}`}
        className="rounded bg-red-200/80 px-0.5 font-semibold text-red-900"
      >
        {text.slice(m.start, m.end)}
      </mark>,
    )
    cur = m.end
  })
  if (cur < text.length)
    parts.push(<Fragment key="end">{text.slice(cur)}</Fragment>)
  return <>{parts}</>
}

function Gauge({ score, color }: { score: number; color: string }) {
  // Semicircle gauge: arc length = π * r
  const r = 52
  const len = Math.PI * r
  return (
    <svg
      viewBox="0 0 140 88"
      className="mx-auto h-24 w-40 shrink-0 sm:mx-0"
      role="img"
      aria-label={`Risk ${score} of 100`}
    >
      <defs>
        <linearGradient id="gh-gauge" x1="0" x2="1">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>
      <path
        d={`M 18 72 A ${r} ${r} 0 0 1 122 72`}
        fill="none"
        stroke="#E2E8F0"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d={`M 18 72 A ${r} ${r} 0 0 1 122 72`}
        fill="none"
        stroke="url(#gh-gauge)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - score / 100)}
        style={{ transition: 'stroke-dashoffset 600ms ease' }}
      />
      <text
        x="70"
        y="70"
        textAnchor="middle"
        fontSize="30"
        fontWeight="900"
        fill={color}
      >
        {score}
      </text>
      <text
        x="70"
        y="82"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#64748B"
      >
        / 100
      </text>
    </svg>
  )
}
