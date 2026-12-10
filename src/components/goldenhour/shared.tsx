import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function ShieldBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn('size-9', className)}
    >
      <path
        d="M12 2 20 5v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5l8-3Z"
        fill="#DC2626"
      />
      <path
        d="m8.5 12 2.5 2.5 4.5-5"
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Section({
  id,
  eyebrow,
  title,
  sub,
  children,
  accent = 'crimson',
}: {
  id: string
  eyebrow: string
  title: string
  sub?: string
  children: ReactNode
  accent?: 'crimson' | 'amber' | 'safe' | 'blue'
}) {
  const dot = {
    crimson: 'bg-crimson',
    amber: 'bg-amber',
    safe: 'bg-safe',
    blue: 'bg-blue-500',
  }[accent]
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-8 sm:py-10">
      <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
        <span className={cn('size-2 rounded-full', dot)} />
        {eyebrow}
      </div>
      <h2
        id={`${id}-title`}
        className="text-2xl font-extrabold tracking-tight text-paper sm:text-3xl"
      >
        {title}
      </h2>
      {sub && <p className="mt-1.5 text-[15px] text-slate-400">{sub}</p>}
      <div className="mt-5">{children}</div>
    </section>
  )
}

export function Panel({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-paper p-4 text-navy shadow-[0_1px_0_rgb(255_255_255/0.6)_inset,0_20px_40px_-24px_rgb(0_0_0/0.6)] sm:p-6',
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Thumb-friendly button (min 48px). */
export function BigButton({
  tone = 'navy',
  className,
  ...props
}: React.ComponentProps<'button'> & {
  tone?: 'crimson' | 'safe' | 'navy' | 'outline'
}) {
  return <button {...props} className={cn(bigBtn(tone), className)} />
}

export function bigBtn(tone: 'crimson' | 'safe' | 'navy' | 'outline' = 'navy') {
  const tones = {
    crimson:
      'bg-crimson text-white hover:bg-red-700 focus-visible:ring-red-300',
    safe: 'bg-safe text-white hover:bg-emerald-700 focus-visible:ring-emerald-300',
    navy: 'bg-navy text-paper hover:bg-navy-3 focus-visible:ring-blue-300',
    outline:
      'border-2 border-slate-300 bg-white text-navy hover:border-navy hover:bg-slate-50 focus-visible:ring-blue-300',
  }
  return cn(
    'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[15px] font-bold transition-colors outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none',
    tones[tone],
  )
}
