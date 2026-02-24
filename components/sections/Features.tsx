'use client'

import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/AnimatedSection'

const features = [
  {
    title: 'Snap your fridge',
    description: 'Take a photo of your fridge or pantry. Our AI instantly identifies every ingredient — from fresh produce to pantry staples.',
  },
  {
    title: 'Real recipe sourcing',
    description: 'Gourmet AI searches AllRecipes, Food Network, Bon App\u00e9tit, and more to find recipes that match your exact ingredients.',
  },
  {
    title: 'Full recipe details',
    description: 'Every recipe includes prep times, difficulty ratings, serving sizes, nutrition info, and step-by-step instructions.',
  },
  {
    title: 'Save & revisit',
    description: 'Save ingredient analyses and favorite recipes for later. Edit detected ingredients or add extras manually anytime.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 tablet:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-display text-3xl tablet:text-4xl desktop:text-[2.75rem] text-ink leading-[1.15]">
            everything you need,
            <br />
            <span className="italic">nothing you don&apos;t</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-x-12 gap-y-10">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                delay: i * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="text-[11px] font-medium text-ink-tertiary uppercase tracking-wider mb-2">
                0{i + 1}
              </p>
              <h3 className="text-lg font-medium text-ink mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
