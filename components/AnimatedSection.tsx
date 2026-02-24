'use client'

import { motion, Variants } from 'framer-motion'
import { fadeInUp } from '@/lib/animations'
import { ReactNode } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  variants?: Variants
  delay?: number
}

export function AnimatedSection({
  children,
  className = '',
  variants = fadeInUp,
  delay = 0
}: AnimatedSectionProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}
