import { useEffect, useState } from 'react'
import { useScroll, useTransform } from 'framer-motion'

/**
 * Hook for scroll-triggered animations
 * Respects prefers-reduced-motion
 */
export function useScrollAnimation() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const listener = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener('change', listener)
    return () => mediaQuery.removeEventListener('change', listener)
  }, [])

  return { prefersReducedMotion }
}

/**
 * Hook for parallax scroll effects
 */
export function useParallax(offset: number = 50) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1000], [0, offset])

  return y
}

/**
 * Hook for scroll progress indicator
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll()
  return scrollYProgress
}
