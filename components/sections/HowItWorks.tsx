'use client'

import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/AnimatedSection'
import { PhoneMockup } from '@/components/PhoneMockup'

const steps = [
  {
    number: '01',
    title: 'Snap your ingredients',
    description: 'Open Gourmet AI and take a photo of your fridge, pantry, or countertop. Our AI identifies every ingredient in seconds.',
    variant: 'library' as const,
  },
  {
    number: '02',
    title: 'Get real recipes',
    description: 'Gourmet AI searches top cooking websites and generates detailed, step-by-step recipes tailored to your exact ingredients.',
    variant: 'script' as const,
  },
  {
    number: '03',
    title: 'Cook & enjoy',
    description: 'Pick a recipe, follow the steps, and enjoy a meal made from what you already have. No grocery run needed.',
    variant: 'calendar' as const,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 tablet:py-32 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-20">
          <h2 className="font-display text-3xl tablet:text-4xl desktop:text-[2.75rem] text-ink leading-[1.15]">
            from fridge to dinner
            <br />
            <span className="italic">in three steps</span>
          </h2>
        </AnimatedSection>

        <div className="space-y-24 tablet:space-y-32">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`flex flex-col ${
                i % 2 === 0 ? 'desktop:flex-row' : 'desktop:flex-row-reverse'
              } gap-10 desktop:gap-16 items-center`}
            >
              <motion.div
                className="flex-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-[11px] font-medium text-ink-tertiary uppercase tracking-wider">
                  Step {step.number}
                </span>
                <h3 className="text-2xl tablet:text-3xl font-display text-ink mt-3 mb-4">
                  {step.title}
                </h3>
                <p className="text-base text-ink-secondary leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </motion.div>

              <motion.div
                className="flex-1 flex justify-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="w-[220px] tablet:w-[260px]">
                  <PhoneMockup variant={step.variant} />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
