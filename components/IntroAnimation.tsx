'use client'

import { useState, useEffect, createContext, useContext, useCallback } from 'react'

// ─── Timing constants (tweak these) ───────────────────────────
export const CHAR_DELAY_MS = 35
export const CHAR_BLUR_DURATION_MS = 400
export const TRAILING_BLUR_COUNT = 3
export const PAUSE_AFTER_TYPING_MS = 600
export const SLIDE_UP_DURATION_MS = 900

// ─── Three phases: typing → sliding → done ───────────────────
export type IntroPhase = 'typing' | 'sliding' | 'done'
const IntroContext = createContext<IntroPhase>('done')

export function useIntroPhase() {
  return useContext(IntroContext)
}

// True only after the slide finishes — this is when page content appears
export function useIntroComplete() {
  return useContext(IntroContext) === 'done'
}

// True when typing is done (slide starts) — text begins moving up
export function useIntroSliding() {
  const phase = useContext(IntroContext)
  return phase === 'sliding' || phase === 'done'
}

// ─── Provider ─────────────────────────────────────────────────
export function IntroAnimation({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>('typing')

  // Hero calls this when typing finishes
  const onTypingComplete = useCallback(() => {
    // Pause, then start the slide
    setTimeout(() => {
      setPhase('sliding')
    }, PAUSE_AFTER_TYPING_MS)
  }, [])

  // After slide duration, transition to done
  useEffect(() => {
    if (phase !== 'sliding') return
    const timer = setTimeout(() => {
      setPhase('done')
    }, SLIDE_UP_DURATION_MS)
    return () => clearTimeout(timer)
  }, [phase])

  // Lock scroll until done
  useEffect(() => {
    if (phase !== 'done') {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [phase])

  return (
    <IntroContext.Provider value={phase}>
      <IntroCallbackContext.Provider value={onTypingComplete}>
        {children}
      </IntroCallbackContext.Provider>
    </IntroContext.Provider>
  )
}

// ─── Callback for Hero to signal typing is done ──────────────
const IntroCallbackContext = createContext<() => void>(() => {})
export function useIntroTypingComplete() {
  return useContext(IntroCallbackContext)
}
