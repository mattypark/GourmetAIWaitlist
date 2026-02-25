'use client'

import { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { motion } from 'framer-motion'

import { WaitlistFlow } from '@/components/WaitlistFlow'
import {
  useIntroComplete,
  useIntroSliding,
  useIntroTypingComplete,
  CHAR_DELAY_MS,
  CHAR_BLUR_DURATION_MS,
  TRAILING_BLUR_COUNT,
  SLIDE_UP_DURATION_MS,
} from '@/components/IntroAnimation'

// ─── Intro text (matches the hero heading) ────────────────────
const INTRO_TEXT = "turn your fridge into tonight's dinner"

// ─── Animation variants for surrounding elements ──────────────
const subtitleFadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
  },
}

const formFadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] },
  },
}

const phoneFadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
}

// ─── Character component with blur effect ─────────────────────
function BlurChar({
  char,
  revealed,
  positionFromEnd,
  timestamp,
}: {
  char: string
  revealed: boolean
  positionFromEnd: number
  timestamp: number
}) {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!revealed) return
    const elapsed = Date.now() - timestamp
    if (elapsed < CHAR_BLUR_DURATION_MS) {
      const timer = setTimeout(() => setNow(Date.now()), CHAR_BLUR_DURATION_MS - elapsed + 10)
      return () => clearTimeout(timer)
    }
  }, [revealed, timestamp])

  if (!revealed) {
    return (
      <span style={{ opacity: 0, filter: 'blur(8px)' }}>
        {char}
      </span>
    )
  }

  const elapsed = now - timestamp
  const isTrailing = positionFromEnd < TRAILING_BLUR_COUNT && elapsed < CHAR_BLUR_DURATION_MS

  return (
    <span
      style={{
        opacity: 1,
        filter: isTrailing ? 'blur(3px)' : 'blur(0px)',
        transition: `filter ${CHAR_BLUR_DURATION_MS}ms ease-out, opacity ${CHAR_BLUR_DURATION_MS}ms ease-out`,
      }}
    >
      {char}
    </span>
  )
}

// ─── Shared heading content ───────────────────────────────────
function HeadingChars({
  chars,
  revealedCount,
  charTimestamps,
}: {
  chars: string[]
  revealedCount: number
  charTimestamps: number[]
}) {
  return (
    <>
      {chars.map((char, i) => (
        <BlurChar
          key={i}
          char={char}
          revealed={i < revealedCount}
          positionFromEnd={revealedCount - 1 - i}
          timestamp={charTimestamps[i] || 0}
        />
      ))}
    </>
  )
}

// ─── Hero section ─────────────────────────────────────────────
export function Hero() {
  const isSliding = useIntroSliding() // true when text should move up
  const introComplete = useIntroComplete() // true when slide is done, page content appears

  const onTypingComplete = useIntroTypingComplete()

  const [revealedCount, setRevealedCount] = useState(0)
  const [charTimestamps, setCharTimestamps] = useState<number[]>([])
  const [typingDone, setTypingDone] = useState(false)
  const signalledRef = useRef(false)

  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false)

  // Ref for the invisible placeholder h1 to measure its final position
  const placeholderRef = useRef<HTMLHeadingElement>(null)
  const [targetY, setTargetY] = useState<number | null>(null)

  const totalChars = INTRO_TEXT.length
  const chars = INTRO_TEXT.split('')

  // Measure where the h1 sits in the hero layout
  useLayoutEffect(() => {
    if (placeholderRef.current) {
      const rect = placeholderRef.current.getBoundingClientRect()
      setTargetY(rect.top)
    }
  }, [])

  // Character-by-character reveal
  useEffect(() => {
    if (typingDone) return

    if (revealedCount >= totalChars) {
      setTypingDone(true)
      return
    }

    const timeout = setTimeout(() => {
      setRevealedCount((c) => c + 1)
      setCharTimestamps((prev) => [...prev, Date.now()])
    }, CHAR_DELAY_MS)

    return () => clearTimeout(timeout)
  }, [revealedCount, totalChars, typingDone])

  // Signal intro provider that typing is done
  useEffect(() => {
    if (typingDone && !signalledRef.current) {
      signalledRef.current = true
      onTypingComplete()
    }
  }, [typingDone, onTypingComplete])

  // Once intro is fully done, swap fixed h1 for inline h1
  const showInline = introComplete

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-0 overflow-hidden"
    >
      {/* Fixed-position h1: starts centered, slides to hero position */}
      {!showInline && (
        <h1
          className="font-display italic text-[2.75rem] tablet:text-[3.5rem] desktop:text-[4.25rem] leading-[1.1] tracking-[-0.02em] text-ink text-balance text-center max-w-3xl"
          style={{
            position: 'fixed',
            left: '50%',
            zIndex: 100,
            width: '100%',
            maxWidth: '48rem',
            padding: '0 1.5rem',
            // Before slide: centered on screen
            // During slide: animate to target position
            top: isSliding && targetY !== null ? `${targetY}px` : '50%',
            transform: isSliding
              ? 'translateX(-50%)'
              : 'translateX(-50%) translateY(-50%)',
            transition: isSliding
              ? `top ${SLIDE_UP_DURATION_MS}ms cubic-bezier(0.4, 0, 0.2, 1), transform ${SLIDE_UP_DURATION_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`
              : 'none',
          }}
        >
          <HeadingChars
            chars={chars}
            revealedCount={revealedCount}
            charTimestamps={charTimestamps}
          />
        </h1>
      )}

      {/* Hero text content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Placeholder h1 for measuring + final inline h1 after slide */}
        <h1
          ref={placeholderRef}
          className="font-display italic text-[2.75rem] tablet:text-[3.5rem] desktop:text-[4.25rem] leading-[1.1] tracking-[-0.02em] text-ink text-balance"
          style={{ visibility: showInline ? 'visible' : 'hidden' }}
        >
          {INTRO_TEXT}
        </h1>

        {/* Subtitle — appears after slide finishes */}
        <motion.p
          className="mt-6 text-ink-secondary text-base tablet:text-lg"
          variants={subtitleFadeUp}
          initial="hidden"
          animate={introComplete ? 'visible' : 'hidden'}
        >
          snap a photo. get real recipes. cook with what you have.
        </motion.p>

        {/* Waitlist button — appears after slide finishes */}
        <motion.div
          className="mt-10 flex justify-center"
          variants={formFadeUp}
          initial="hidden"
          animate={introComplete ? 'visible' : 'hidden'}
        >
          <button
            onClick={() => setIsWaitlistOpen(true)}
            className="px-8 py-4 text-white text-sm font-medium rounded-xl transition-all duration-200"
            style={{
              background: 'linear-gradient(145deg, #C8DDB8 0%, #ACC8A2 30%, #5A8A5A 65%, #2A4A2A 100%)',
              boxShadow: '0 4px 20px rgba(42, 74, 42, 0.35)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.88' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
          >
            join the waitlist
          </button>
        </motion.div>
      </div>

      <WaitlistFlow isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />

      {/* Floating phone mockups — appear after slide finishes */}
      <motion.div
        className="relative z-0 w-full max-w-6xl mx-auto mt-12 tablet:mt-16"
        variants={phoneFadeUp}
        initial="hidden"
        animate={introComplete ? 'visible' : 'hidden'}
      >
        <div className="relative h-[420px] tablet:h-[520px] desktop:h-[600px]">
          <div
            className="absolute left-[10%] tablet:left-[15%] desktop:left-[18%] bottom-0 w-[180px] tablet:w-[220px] desktop:w-[260px] animate-float-slow"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="transform -rotate-6 origin-bottom">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/screen1.png" alt="App screen" className="w-full rounded-[2rem] shadow-[0_8px_40px_rgba(0,0,0,0.12)]" />
            </div>
          </div>

          <div
            className="absolute left-[37%] -translate-x-1/2 bottom-0 w-[200px] tablet:w-[260px] desktop:w-[300px] z-10 animate-float"
            style={{ animationDelay: '0s' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/screen2.png" alt="App screen" className="w-full rounded-[2rem] shadow-[0_8px_40px_rgba(0,0,0,0.12)]" />
          </div>

          <div
            className="absolute right-[10%] tablet:right-[15%] desktop:right-[18%] bottom-0 w-[180px] tablet:w-[220px] desktop:w-[260px] animate-float-slower"
            style={{ animationDelay: '1s' }}
          >
            <div className="transform rotate-6 origin-bottom">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/screen3.png" alt="App screen" className="w-full rounded-[2rem] shadow-[0_8px_40px_rgba(0,0,0,0.12)]" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent z-20 pointer-events-none" />
    </section>
  )
}
