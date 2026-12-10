import { useCallback, useEffect, useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'
import { analyze, type FlagId, type Lang } from '@/lib/scam-engine'
import { EMPTY_FORM, type CaseForm } from '@/lib/complaint'
import { DEMO_CHIPS, DEMO_MESSAGE, demoForm } from '@/lib/demo'
import { STRINGS } from '@/lib/i18n'
import { Header } from '@/components/goldenhour/Header'
import { Hero } from '@/components/goldenhour/Hero'
import { Detector } from '@/components/goldenhour/Detector'
import { FreezeKit } from '@/components/goldenhour/FreezeKit'
import { ComplaintGenerator } from '@/components/goldenhour/ComplaintGenerator'
import { CaseTracker } from '@/components/goldenhour/CaseTracker'
import { Footer, StickyBar } from '@/components/goldenhour/Footer'

export const Route = createFileRoute('/')({
  component: Home,
})

const LANG_KEY = 'gh1930.lang'
const FORM_KEY = 'gh1930.form.v1'
/** Every localStorage key this app writes; cleared by "Reset / Clear Data". */
const ALL_KEYS = [
  LANG_KEY,
  FORM_KEY,
  'gh1930.tracker.v1',
  'gh1930.checklist.v1',
]

function Home() {
  const [lang, setLang] = useState<Lang>('en')
  const [text, setText] = useState('')
  const [chips, setChips] = useState<FlagId[]>([])
  const [form, setForm] = useState<CaseForm>(EMPTY_FORM)
  const [loaded, setLoaded] = useState(false)
  const [resetSignal, setResetSignal] = useState(0)
  const t = STRINGS[lang]

  // Hydrate from localStorage after mount (pages are server-rendered first).
  useEffect(() => {
    try {
      const l = localStorage.getItem(LANG_KEY)
      if (l === 'en' || l === 'hi') setLang(l)
      const f = localStorage.getItem(FORM_KEY)
      if (f) setForm({ ...EMPTY_FORM, ...(JSON.parse(f) as Partial<CaseForm>) })
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(FORM_KEY, JSON.stringify(form))
    } catch {
      /* storage unavailable */
    }
  }, [form, loaded])

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi-Latn' : 'en-IN'
  }, [lang])

  const changeLang = (l: Lang) => {
    setLang(l)
    try {
      localStorage.setItem(LANG_KEY, l)
    } catch {
      /* storage unavailable */
    }
  }

  const analysis = useMemo(() => analyze(text, chips), [text, chips])
  const flagTitles = useMemo(
    () => analysis.flags.map((f) => f.rule.title.en),
    [analysis],
  )

  const runDemo = useCallback(() => {
    setText(DEMO_MESSAGE)
    setChips(DEMO_CHIPS)
    setForm(demoForm())
    toast.success(t.demoLoaded, { description: t.demoDesc })
    requestAnimationFrame(() =>
      document.getElementById('detector')?.scrollIntoView({ block: 'start' }),
    )
  }, [t])

  const resetAll = () => {
    try {
      ALL_KEYS.forEach((k) => localStorage.removeItem(k))
    } catch {
      /* storage unavailable */
    }
    setForm(EMPTY_FORM)
    setText('')
    setChips([])
    setResetSignal((n) => n + 1)
    toast.success(t.resetDone)
  }

  return (
    <div className="gh-grid-bg min-h-screen bg-navy text-paper">
      <Header t={t} lang={lang} setLang={changeLang} onDemo={runDemo} />
      <main className="mx-auto max-w-3xl px-4">
        <Hero t={t} />
        <Detector
          t={t}
          lang={lang}
          text={text}
          setText={setText}
          chips={chips}
          setChips={setChips}
          analysis={analysis}
        />
        <FreezeKit t={t} resetSignal={resetSignal} />
        <ComplaintGenerator
          t={t}
          form={form}
          setForm={setForm}
          flagTitles={flagTitles}
        />
        <CaseTracker t={t} resetSignal={resetSignal} onReset={resetAll} />
        <Footer t={t} />
      </main>
      <StickyBar t={t} />
    </div>
  )
}
