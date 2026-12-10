import { useCallback, useEffect, useState } from 'react'

/** Thin wrapper around window.speechSynthesis with support detection and cleanup. */
export function useSpeech() {
  const [supported, setSupported] = useState<boolean | null>(null)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    const ok =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      'SpeechSynthesisUtterance' in window
    setSupported(ok)
    if (!ok) return
    // Some browsers load voices lazily; touching getVoices() primes the list.
    window.speechSynthesis.getVoices()
    return () => window.speechSynthesis.cancel()
  }, [])

  const speak = useCallback((text: string, lang: 'en-IN' | 'hi-IN') => {
    if (!('speechSynthesis' in window)) {
      setSupported(false)
      return
    }
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang
    u.rate = 0.92
    u.pitch = 1
    u.volume = 1
    const voices = synth.getVoices()
    const prefix = lang.slice(0, 2)
    const voice =
      voices.find((v) => v.lang === lang) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      (prefix === 'en'
        ? voices.find((v) => v.lang.startsWith('en'))
        : undefined)
    if (voice) u.voice = voice
    u.onstart = () => setSpeaking(true)
    u.onend = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    setSpeaking(true)
    synth.speak(u)
    if ('vibrate' in navigator) navigator.vibrate?.([300, 120, 300])
  }, [])

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  return { supported, speaking, speak, stop }
}
