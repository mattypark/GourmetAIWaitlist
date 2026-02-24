'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useIntroComplete } from '@/components/IntroAnimation'
import { usePageTransition } from '@/components/PageTransition'

const navigationLinks = [
  { name: 'waitlist', href: '#hero' },
  { name: 'terms of service', href: '/terms' },
  { name: 'privacy policy', href: '/privacy' },
]

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const introComplete = useIntroComplete()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [clipOrigin, setClipOrigin] = useState('calc(100% - 40px) 32px')
  const navigate = usePageTransition()

  const updateClipOrigin = useCallback(() => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2
      setClipOrigin(`${x}px ${y}px`)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  const handleLinkClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsMenuOpen(false)

    if (href.startsWith('#')) {
      // Anchor link — if not on home page, navigate home first
      if (window.location.pathname !== '/') {
        navigate('/' + href)
        return
      }
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      return
    }

    // Page link — liquid transition from hamburger position
    navigate(href)
  }, [navigate])

  const handleLogoClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (isMenuOpen) {
      setIsMenuOpen(false)
    }
    // If already on home, just scroll to top
    if (window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate('/')
  }, [navigate, isMenuOpen])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled && !isMenuOpen ? 'bg-surface/90 backdrop-blur-md' : 'bg-transparent'
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="max-w-[1400px] mx-auto px-6 tablet:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            onClick={handleLogoClick}
            className={`inline-flex items-center gap-2 transition-colors duration-300 ${isMenuOpen ? 'text-white' : 'text-ink'}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Gourmet AI"
              className="w-6 h-6 object-contain"
            />
            <span
              className="text-lg font-medium tracking-[-0.01em]"
              style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, system-ui, sans-serif" }}
            >
              Gourmet AI
            </span>
          </a>

          {/* Menu toggle */}
          <button
            ref={buttonRef}
            onClick={() => {
              updateClipOrigin()
              setIsMenuOpen(!isMenuOpen)
            }}
            className="relative z-50 w-8 h-8 flex items-center justify-center"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <motion.div className="relative w-5 h-3.5 flex flex-col justify-between">
              <motion.span
                className="block h-[1.5px] w-5 bg-current origin-center"
                animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ color: isMenuOpen ? '#fff' : '#1A1A1A' }}
              />
              <motion.span
                className="block h-[1.5px] w-5 bg-current origin-center"
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
                style={{ color: isMenuOpen ? '#fff' : '#1A1A1A' }}
              />
              <motion.span
                className="block h-[1.5px] w-5 bg-current origin-center"
                animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ color: isMenuOpen ? '#fff' : '#1A1A1A' }}
              />
            </motion.div>
          </button>
        </nav>
      </motion.header>

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex"
            style={{ background: 'linear-gradient(145deg, #C8DDB8 0%, #ACC8A2 25%, #5A8A5A 60%, #2A4A2A 100%)' }}
            initial={{ clipPath: `circle(0% at ${clipOrigin})` }}
            animate={{ clipPath: `circle(150% at ${clipOrigin})` }}
            exit={{ clipPath: `circle(0% at ${clipOrigin})` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col justify-center px-10 tablet:px-20 w-full">
              <div className="space-y-1">
                {navigationLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{
                      delay: 0.15 + i * 0.08,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="block text-white text-5xl tablet:text-7xl font-display py-3 hover:opacity-60 transition-opacity duration-300"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-16 pt-8 border-t border-white/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <p className="text-white/40 text-sm">
                  snap your fridge. find real recipes. cook smarter.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
