'use client'

import { motion } from 'framer-motion'

interface MarqueeProps {
  text: string
  speed?: number
}

export function Marquee({ text, speed = 50 }: MarqueeProps) {
  const textLength = text.length
  const duration = textLength / speed

  return (
    <div className="overflow-hidden border-y border-border py-6">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: duration,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {[...Array(4)].map((_, i) => (
          <span
            key={i}
            className="text-4xl tablet:text-5xl desktop:text-6xl font-display text-ink px-6 italic"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
