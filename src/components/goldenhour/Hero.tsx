import type { Strings } from '@/lib/i18n'
import { ArrowRight } from 'lucide-react'

export function Hero({ t }: { t: Strings }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="pt-8 pb-4 sm:pt-12"
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
        {t.heroEyebrow}
      </p>
      <h1
        id="hero-title"
        className="mt-2 text-[30px] leading-[1.1] font-black tracking-tight text-paper sm:text-5xl"
      >
        {t.heroTitle}
      </h1>
      <p className="mt-3 max-w-xl text-[15px] text-slate-400 sm:text-base">
        {t.heroSub}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <a
          href="#freeze"
          className="gh-pulse group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-3xl bg-crimson p-5 text-white outline-none focus-visible:ring-4 focus-visible:ring-red-300 sm:min-h-52 sm:p-6"
        >
          <div
            aria-hidden="true"
            className="absolute -top-10 -right-10 size-40 rounded-full bg-white/10"
          />
          <div>
            <div className="text-2xl font-black leading-tight sm:text-[26px]">
              {t.card1Title}
            </div>
            <p className="mt-2 text-sm text-red-50/90">{t.card1Desc}</p>
          </div>
          <div className="mt-4 inline-flex min-h-12 items-center gap-2 self-start rounded-xl bg-white px-4 text-base font-extrabold text-crimson">
            {t.card1Cta}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </div>
        </a>
        <a
          href="#detector"
          className="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-3xl border border-amber/30 bg-gradient-to-br from-[#1E3A8A] to-[#172554] p-5 text-white outline-none focus-visible:ring-4 focus-visible:ring-amber/50 sm:min-h-52 sm:p-6"
        >
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-12 size-40 rounded-full bg-amber/15"
          />
          <div>
            <div className="text-2xl font-black leading-tight sm:text-[26px]">
              {t.card2Title}
            </div>
            <p className="mt-2 text-sm text-blue-100/90">{t.card2Desc}</p>
          </div>
          <div className="mt-4 inline-flex min-h-12 items-center gap-2 self-start rounded-xl bg-amber px-4 text-base font-extrabold text-navy">
            {t.card2Cta}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </div>
        </a>
      </div>

      <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-navy-2 text-center">
        <a
          href="tel:1930"
          className="rounded-l-2xl px-2 py-3 outline-none hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-blue-300"
        >
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[11px]">
            {t.stat1k}
          </div>
          <div className="mt-0.5 text-lg font-black text-paper sm:text-xl">
            1930
          </div>
        </a>
        <a
          href="https://cybercrime.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2 py-3 outline-none hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-blue-300"
        >
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[11px]">
            {t.stat2k}
          </div>
          <div className="mt-0.5 text-[13px] font-black break-all text-paper sm:text-base">
            cybercrime.gov.in
          </div>
        </a>
        <div className="px-2 py-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[11px]">
            {t.stat3k}
          </div>
          <div className="mt-0.5 text-[13px] font-black text-paper sm:text-base">
            {t.stat3v}
          </div>
        </div>
      </div>
    </section>
  )
}
