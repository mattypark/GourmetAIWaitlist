'use client'

import { motion } from 'framer-motion'

export function CTA() {
  return (
    <section className="py-24 tablet:py-32 px-6 bg-ink text-white text-center">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="font-display text-3xl tablet:text-4xl desktop:text-[2.75rem] leading-[1.15] mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          ready to cook
          <br />
          <span className="italic">smarter?</span>
        </motion.h2>
        <motion.p
          className="text-lg text-white/60 mb-10 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Join the waitlist and be the first to turn your fridge into real recipes.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#hero"
            className="inline-block px-8 py-3.5 bg-white text-ink rounded-full text-sm font-medium hover:bg-white/90 transition-colors duration-200"
          >
            join the waitlist
          </a>
        </motion.div>
      </div>
    </section>
  )
}
