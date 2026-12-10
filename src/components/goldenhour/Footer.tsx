import { Lock } from 'lucide-react'
import type { Strings } from '@/lib/i18n'
import { ShieldBadge } from './shared'

export function Footer({ t }: { t: Strings }) {
  return (
    <footer className="mt-6 border-t border-white/10 pt-8 pb-32 text-sm text-slate-400">
      <div className="flex items-center gap-2 text-paper">
        <ShieldBadge className="size-6" />
        <span className="font-extrabold">GoldenHour 1930</span>
      </div>
      <p className="mt-3 leading-relaxed">{t.disclaimer}</p>
      <p className="mt-3 flex items-center gap-2 text-xs text-emerald-400">
        <Lock className="size-3.5" /> 100% on-device · No login · No tracking ·
        Works offline once loaded
      </p>
      <p className="mt-4 text-xs text-slate-500">
        Official: Helpline{' '}
        <a className="underline hover:text-paper" href="tel:1930">
          1930
        </a>{' '}
        ·{' '}
        <a
          className="underline hover:text-paper"
          href="https://cybercrime.gov.in"
          target="_blank"
          rel="noopener noreferrer"
        >
          cybercrime.gov.in
        </a>{' '}
        ·{' '}
        <a
          className="underline hover:text-paper"
          href="https://cms.rbi.org.in"
          target="_blank"
          rel="noopener noreferrer"
        >
          cms.rbi.org.in
        </a>
      </p>
    </footer>
  )
}

export function StickyBar({ t }: { t: Strings }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md">
      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2">
        <a
          href="tel:1930"
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-crimson font-extrabold text-white outline-none hover:bg-red-700 focus-visible:ring-4 focus-visible:ring-red-300"
        >
          📞 {t.stickyCall}
        </a>
        <a
          href="#detector"
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-navy-3 font-bold text-paper outline-none hover:bg-white/10 focus-visible:ring-4 focus-visible:ring-blue-300"
        >
          🔍 {t.stickyCheck}
        </a>
      </div>
    </div>
  )
}
