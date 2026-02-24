'use client'

import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Timing ───────────────────────────────────────────────────
const COVER_DURATION = 0.6
const UNCOVER_DURATION = 0.6
const EASE = [0.22, 1, 0.36, 1]

// Always originate from top-right where the hamburger lives
const ORIGIN = 'calc(100% - 40px) 32px'

// ─── Context ──────────────────────────────────────────────────
type TransitionFn = (href: string) => void

const PageTransitionContext = createContext<TransitionFn>(() => {})

export function usePageTransition() {
  return useContext(PageTransitionContext)
}

// ─── Provider ─────────────────────────────────────────────────
export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [state, setState] = useState<'idle' | 'covering' | 'uncovering'>('idle')
  const pendingHref = useRef<string | null>(null)

  const navigate: TransitionFn = useCallback((href) => {
    if (state !== 'idle') return
    pendingHref.current = href
    setState('covering')
  }, [state])

  const onCoverComplete = useCallback(() => {
    if (pendingHref.current) {
      router.push(pendingHref.current)
      setTimeout(() => {
        setState('uncovering')
      }, 100)
    }
  }, [router])

  const onUncoverComplete = useCallback(() => {
    setState('idle')
    pendingHref.current = null
  }, [])

  return (
    <PageTransitionContext.Provider value={navigate}>
      {children}

      <AnimatePresence>
        {state === 'covering' && (
          <motion.div
            className="fixed inset-0 z-[9999]"
            style={{ backgroundColor: '#1A2517' }}
            initial={{ clipPath: `circle(0% at ${ORIGIN})` }}
            animate={{ clipPath: `circle(150% at ${ORIGIN})` }}
            transition={{ duration: COVER_DURATION, ease: EASE }}
            onAnimationComplete={onCoverComplete}
          />
        )}

        {state === 'uncovering' && (
          <motion.div
            className="fixed inset-0 z-[9999]"
            style={{ backgroundColor: '#1A2517' }}
            initial={{ clipPath: `circle(150% at ${ORIGIN})` }}
            animate={{ clipPath: `circle(0% at ${ORIGIN})` }}
            transition={{ duration: UNCOVER_DURATION, ease: EASE }}
            onAnimationComplete={onUncoverComplete}
          />
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  )
}
