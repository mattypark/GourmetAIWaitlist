'use client'

import { motion } from 'framer-motion'
import { fadeInLeft, fadeInRight } from '@/lib/animations'

export function WhyBuilding() {
  return (
    <section className="font-inter py-24 tablet:py-32 desktop:py-40 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col desktop:flex-row gap-12 desktop:gap-20 items-center">
          {/* Left column: Text content */}
          <motion.div
            className="flex-1 max-w-lg"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInLeft}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wide text-ink-secondary bg-[#F0F0EC] mb-6">
              why we&apos;re building
            </span>

            <h2 className="text-3xl tablet:text-4xl desktop:text-[2.5rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink mb-6">
              make home cooking
              <br />
              effortless
            </h2>

            <p className="text-base tablet:text-lg font-light leading-relaxed text-ink-secondary mb-4">
              most recipe apps start with a search bar. we start with what&apos;s already in your kitchen. Gourmet AI sees your ingredients and connects you to real, tested recipes from the sites you trust.
            </p>
            <p className="text-base tablet:text-lg font-light leading-relaxed text-ink-secondary">
              no more food waste. no more decision fatigue. just open your fridge, take a photo, and cook something great tonight.
            </p>
          </motion.div>

          {/* Right column: App card mockup */}
          <motion.div
            className="flex-1 flex justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInRight}
          >
            <div className="w-full max-w-sm">
              <RecipeCard />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function RecipeCard() {
  return (
    <div className="bg-white rounded-2xl border border-border p-6 tablet:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
      {/* Card header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-[11px] font-medium text-ink-tertiary uppercase tracking-wider">
          recipe found
        </span>
      </div>

      {/* Recipe title */}
      <h3 className="font-display italic text-2xl tablet:text-3xl text-ink leading-snug mb-3">
        one-pan lemon
        <br />
        herb chicken
      </h3>

      {/* Meta info */}
      <div className="flex gap-3 mb-5">
        <span className="px-3 py-1 rounded-full bg-surface text-[11px] font-medium text-ink-secondary">
          30 min
        </span>
        <span className="px-3 py-1 rounded-full bg-emerald-50 text-[11px] font-medium text-emerald-700">
          easy
        </span>
        <span className="px-3 py-1 rounded-full bg-surface text-[11px] font-medium text-ink-secondary">
          4 servings
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-border mb-5" />

      {/* Detected ingredients */}
      <p className="text-[11px] font-medium text-ink-tertiary uppercase tracking-wider mb-3">
        matched from your scan
      </p>
      <div className="space-y-2.5">
        {[
          { name: 'chicken thighs' },
          { name: 'lemons' },
          { name: 'garlic cloves' },
          { name: 'fresh rosemary' },
        ].map((ingredient) => (
          <div key={ingredient.name} className="flex items-center justify-between">
            <span className="text-sm text-ink font-light">{ingredient.name}</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-emerald-600">detected</span>
            </div>
          </div>
        ))}
      </div>

      {/* Source */}
      <div className="mt-5 pt-4 border-t border-border">
        <p className="text-[11px] text-ink-tertiary">from allrecipes.com</p>
      </div>
    </div>
  )
}
