import type { Lang } from '@/lib/scam-engine'
import type { Strings } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { ShieldBadge } from './shared'

export function Header({
  t,
  lang,
  setLang,
  onDemo,
}: {
  t: Strings
  lang: Lang
  setLang: (l: Lang) => void
  onDemo: () => void
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
        >
          <ShieldBadge className="size-9 shrink-0" />
          <div className="min-w-0 leading-tight">
            <div className="truncate text-[17px] font-extrabold tracking-tight text-paper">
              GoldenHour <span className="text-crimson">1930</span>
            </div>
            <div className="hidden truncate text-[11px] text-slate-400 sm:block">
              {t.tagline}
            </div>
          </div>
        </a>
        <div
          role="group"
          aria-label="Language"
          className="ml-auto flex shrink-0 rounded-full border border-white/10 bg-navy-2 p-0.5 text-xs font-bold"
        >
          {(['en', 'hi'] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={cn(
                'min-h-9 rounded-full px-3 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-300',
                lang === l
                  ? 'bg-paper text-navy'
                  : 'text-slate-400 hover:text-paper',
              )}
            >
              {l === 'en' ? 'EN' : 'Hinglish'}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 pb-3">
        <button
          type="button"
          onClick={onDemo}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-amber/40 bg-gradient-to-r from-amber/20 via-amber/10 to-amber/20 px-5 text-[15px] font-extrabold text-amber outline-none transition-colors hover:bg-amber/25 focus-visible:ring-4 focus-visible:ring-amber/40"
        >
          {t.demo}
          <span className="rounded-full bg-amber px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-navy">
            5 sec
          </span>
        </button>
      </div>
    </header>
  )
}
