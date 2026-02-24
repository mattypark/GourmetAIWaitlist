'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface WaitlistFlowProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  {
    heading: 'Learn how to Cook Organically.',
    subheading: null,
    placeholder: 'your@gmail.com',
    type: 'email' as const,
    field: 'email',
  },
  {
    heading: "what's your name?",
    subheading: 'Question 1/4',
    placeholder: 'your first name',
    type: 'text' as const,
    field: 'name',
  },
  {
    heading: 'how old are you?',
    subheading: 'Question 2/4',
    placeholder: 'your age',
    type: 'text' as const,
    field: 'age',
  },
  {
    heading: 'what do you do?',
    subheading: 'Question 3/4',
    placeholder: 'student, content creator, engineer, etc.',
    type: 'text' as const,
    field: 'occupation',
  },
  {
    heading: 'why do you want to improve your cooking?',
    subheading: 'Question 4/4',
    placeholder: 'Lean Bulk, Cook for my family, life skill, etc.',
    type: 'textarea' as const,
    field: 'cookingReason',
  },
]

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.12)',
  border: '1px solid rgba(255,255,255,0.25)',
  borderRadius: '16px',
  padding: '16px 20px',
  color: '#ffffff',
  fontSize: '16px',
  outline: 'none',
  marginBottom: '8px',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
}

export function WaitlistFlow({ isOpen, onClose }: WaitlistFlowProps) {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [values, setValues] = useState({ email: '', name: '', age: '', occupation: '', cookingReason: '' })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setStep(0)
      setDirection(1)
      setValues({ email: '', name: '', age: '', occupation: '', cookingReason: '' })
      setSubmitting(false)
      setDone(false)
      setError('')
    }
  }, [isOpen])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() },
    [onClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  const currentStep = steps[step]
  const currentValue = values[currentStep.field as keyof typeof values]

  const handleNext = async () => {
    setError('')

    const val = values[currentStep.field as keyof typeof values].trim()

    if (!val) return

    if (currentStep.field === 'email' && !emailRegex.test(val)) {
      setError('please enter a valid email address.')
      return
    }

    if (step < steps.length - 1) {
      setDirection(1)
      setStep((s) => s + 1)
    } else {
      setSubmitting(true)
      try {
        const res = await fetch('/api/waitlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
        const data = await res.json()
        if (res.ok) {
          setDone(true)
          setTimeout(() => onClose(), 5000)
        } else {
          setError(data.error || 'something went wrong. please try again.')
        }
      } catch {
        setError('network error. please try again.')
      } finally {
        setSubmitting(false)
      }
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentStep.type !== 'textarea') {
      e.preventDefault()
      handleNext()
    }
  }

  const slideVariants = {
    enter: (dir: number) => ({ x: dir * 60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir * -60, opacity: 0 }),
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        style={{
          // Bright soft sage → deep olive gradient
          background: 'linear-gradient(145deg, #C8DDB8 0%, #ACC8A2 30%, #5A8A5A 65%, #2A4A2A 100%)',
        }}
      >
        {/* Card */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full mx-6"
          style={{ maxWidth: '560px' }}
        >
          {/* X close button — top right */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '-48px',
              right: '0',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.35)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.3)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.9)',
              fontSize: '15px',
              lineHeight: 1,
              transition: 'transform 0.15s, background 0.15s',
              padding: 0,
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.28)'
              e.currentTarget.style.transform = 'scale(1.08)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.18)'
              e.currentTarget.style.transform = 'scale(1)'
            }}
            aria-label="Close"
          >
            ✕
          </button>

          {/* Progress indicators + back button row */}
          {!done && (
            <div className="absolute -top-12 left-0 right-0 flex items-center gap-3">
              {/* Back button — only show after step 0 */}
              <div style={{ width: '32px', flexShrink: 0 }}>
                {step > 0 && (
                  <button
                    onClick={() => { setDirection(-1); setStep((s) => s - 1); setError('') }}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.18)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255,255,255,0.35)',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.3)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'rgba(255,255,255,0.9)',
                      fontSize: '14px',
                      transition: 'transform 0.15s, background 0.15s',
                      padding: 0,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.28)'
                      e.currentTarget.style.transform = 'scale(1.08)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.18)'
                      e.currentTarget.style.transform = 'scale(1)'
                    }}
                    aria-label="Go back"
                  >
                    ←
                  </button>
                )}
              </div>

              {/* Progress dots */}
              <div className="flex gap-1.5">
                {steps.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i === step ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      background: i <= step ? '#D4B483' : 'rgba(255,255,255,0.3)',
                      transition: 'all 0.3s ease',
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Frosted glass card */}
          <div
            style={{
              background: 'rgba(255,255,255,0.14)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '28px',
              padding: '48px 40px',
              boxShadow: '0 32px 64px rgba(0,0,0,0.15)',
              overflow: 'hidden',
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              {done ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
                  <h2 style={{ fontSize: '32px', fontWeight: 500, color: '#ffffff', marginBottom: '12px' }}>
                    you&apos;re in!
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px' }}>
                    check your email for a note from matthew.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Step label */}
                  {currentStep.subheading && (
                    <p style={{ color: 'rgba(220,220,220,0.85)', fontSize: '13px', marginBottom: '10px', fontWeight: 400, letterSpacing: '0.02em' }}>
                      {currentStep.subheading}
                    </p>
                  )}

                  {/* Heading */}
                  <h2
                    style={{
                      fontSize: 'clamp(24px, 4.5vw, 40px)',
                      fontWeight: 500,
                      color: '#ffffff',
                      lineHeight: 1.2,
                      marginBottom: '28px',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {currentStep.heading}
                  </h2>

                  {/* Input */}
                  {currentStep.type === 'textarea' ? (
                    <textarea
                      // eslint-disable-next-line jsx-a11y/no-autofocus
                      autoFocus
                      value={currentValue}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, [currentStep.field]: e.target.value }))
                        if (error) setError('')
                      }}
                      placeholder={currentStep.placeholder}
                      rows={4}
                      style={{ ...inputStyle, resize: 'none' }}
                      onFocus={(e) => { e.target.style.border = '1px solid rgba(255,255,255,0.6)' }}
                      onBlur={(e) => { e.target.style.border = '1px solid rgba(255,255,255,0.25)' }}
                    />
                  ) : (
                    <input
                      // eslint-disable-next-line jsx-a11y/no-autofocus
                      autoFocus
                      type={currentStep.type}
                      value={currentValue}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, [currentStep.field]: e.target.value }))
                        if (error) setError('')
                      }}
                      placeholder={currentStep.placeholder}
                      onKeyDown={handleKeyPress}
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.border = '1px solid rgba(255,255,255,0.6)' }}
                      onBlur={(e) => { e.target.style.border = '1px solid rgba(255,255,255,0.25)' }}
                    />
                  )}

                  {/* Validation / error message */}
                  <div style={{ minHeight: '24px', marginBottom: '16px' }}>
                    {error && (
                      <p style={{ color: '#FFD0A0', fontSize: '13px', margin: 0 }}>
                        {error}
                      </p>
                    )}
                  </div>

                  {/* Next / Submit button */}
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                      onClick={handleNext}
                      disabled={submitting}
                      style={{
                        background: 'linear-gradient(180deg, #4A7A4A 0%, #2A5A2A 100%)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '16px',
                        padding: '16px 52px',
                        fontSize: '16px',
                        fontWeight: 600,
                        cursor: submitting ? 'not-allowed' : 'pointer',
                        opacity: submitting ? 0.6 : 1,
                        transition: 'opacity 0.2s, transform 0.15s',
                        fontFamily: 'inherit',
                        boxShadow: '0 4px 20px rgba(30, 70, 30, 0.4)',
                      }}
                      onMouseEnter={(e) => { if (!submitting) e.currentTarget.style.transform = 'scale(1.03)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                    >
                      {submitting ? 'submitting...' : step === steps.length - 1 ? 'Submit' : 'Next'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
