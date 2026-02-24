'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { scaleIn } from '@/lib/animations'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  index?: number
}

export function FeatureCard({ icon: Icon, title, description, index = 0 }: FeatureCardProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-8 border border-border hover:border-ink/20 transition-colors"
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        y: -8,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.06)',
        transition: { duration: 0.3 }
      }}
    >
      <motion.div
        className="w-14 h-14 bg-surface rounded-xl flex items-center justify-center mb-6 border border-border"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <Icon className="text-ink" size={28} />
      </motion.div>

      <h3 className="text-2xl font-display text-ink mb-3">
        {title}
      </h3>
      <p className="text-ink-secondary leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}
