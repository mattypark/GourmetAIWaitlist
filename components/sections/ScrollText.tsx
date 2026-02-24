'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useReducedMotion } from '@/components/providers/MotionProvider'

const SCROLL_TEXT =
  'cooking at home is essential to healthy living, but most people struggle with the same question every day — what can i actually make with what i have? we built Gourmet AI to make that decision effortless.'

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string
  range: [number, number]
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const opacity = useTransform(progress, range, [0.15, 1])

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
  )
}

export function ScrollText() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  })

  const words = SCROLL_TEXT.split(' ')
  const totalWords = words.length

  if (prefersReducedMotion) {
    return (
      <section className="font-inter py-24 tablet:py-32 desktop:py-40 px-6">
        <div className="flex items-center justify-center">
          <p className="max-w-4xl mx-auto text-3xl tablet:text-4xl desktop:text-[2.75rem] font-light leading-[1.35] tablet:leading-[1.4] tracking-[-0.01em] text-ink">
            {SCROLL_TEXT}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={containerRef}
      className="relative font-inter px-6"
      style={{ minHeight: '120vh' }}
    >
      <div className="sticky top-0 min-h-screen flex items-center py-24">
        <p className="max-w-4xl mx-auto text-3xl tablet:text-4xl desktop:text-[2.75rem] font-light leading-[1.35] tablet:leading-[1.4] tracking-[-0.01em] text-ink">
          {words.map((word, i) => {
            const wordStart = i / totalWords
            const wordEnd = (i + 1) / totalWords
            const rangeStart = Math.max(0, wordStart - 0.02)
            const rangeEnd = Math.min(1, wordEnd + 0.02)

            return (
              <ScrollWord
                key={`${word}-${i}`}
                word={word}
                range={[rangeStart, rangeEnd]}
                progress={scrollYProgress}
              />
            )
          })}
        </p>
      </div>
    </section>
  )
}
