'use client'

import { useCallback } from 'react'
import { usePageTransition } from '@/components/PageTransition'

export function TransitionLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  const navigate = usePageTransition()

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault()
      navigate(href)
    },
    [href, navigate]
  )

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
