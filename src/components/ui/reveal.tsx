'use client'

import React, { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils/cn'

interface RevealProps {
  children: React.ReactNode
  className?: string
  delayMs?: number
  /**
   * Adds continuous upward scroll-linked glide as the element travels
   * through the viewport (ideal for stacked/rising card groups).
   */
  scrollUpward?: boolean
  scrollStrength?: number
}

/**
 * Smooth upward reveal on viewport entry with optional continuous
 * scroll-driven upward glide. Respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  scrollUpward = false,
  scrollStrength = 34,
}: RevealProps) {
  const outerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [scrollOffsetY, setScrollOffsetY] = useState(0)

  useEffect(() => {
    const el = outerRef.current
    if (!el) return

    const reducedMotion =
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      const raf = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(raf)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!scrollUpward) return
    const el = outerRef.current
    if (!el) return

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let rafId = 0
    const updatePosition = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // 0 when card enters bottom of screen -> 1 when card passes upper-third
      const raw = (vh - rect.top) / (vh + rect.height)
      const progress = Math.max(0, Math.min(1, raw))
      // Move steadily upward from +scrollStrength px down to -(scrollStrength * 0.5) px
      const nextY = Math.round((scrollStrength - progress * scrollStrength * 1.5) * 10) / 10
      setScrollOffsetY(nextY)
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition)
      }
    }

    updatePosition()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [scrollUpward, scrollStrength])

  return (
    <div
      ref={outerRef}
      style={
        scrollUpward
          ? { transform: `translate3d(0, ${scrollOffsetY}px, 0)`, willChange: 'transform' }
          : undefined
      }
      className={cn(scrollUpward && 'transition-transform duration-150 ease-out motion-reduce:transform-none', className)}
    >
      <div
        style={{ transitionDelay: `${delayMs}ms` }}
        className={cn(
          'transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0',
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-9'
        )}
      >
        {children}
      </div>
    </div>
  )
}
