'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

export interface HorizontalCarouselProps {
  /** Accessible name describing the carousel region */
  label: string
  /** Slides to render inside the carousel */
  children: React.ReactNode
  /** Number of visible cards on desktop (lg+) */
  desktopCols?: 3 | 4
  /** Optional heading or filter elements placed on the left of the controls bar */
  headerLeft?: React.ReactNode
  /** Optional extra metadata or action placed before navigation arrows */
  headerRight?: React.ReactNode
  /** Show skeleton loading cards instead of children */
  isLoading?: boolean
  /** Number of skeleton cards to show while loading */
  loadingCount?: number
  /** Custom height class for loading skeleton cards */
  skeletonHeightClass?: string
  /** Show pagination indicator dots beneath the track when scrollable */
  showDots?: boolean
  /** Optional className for the outer container */
  className?: string
  /** Optional className for each slide wrapper */
  slideClassName?: string
}

/**
 * Lightweight, accessible horizontal scroll-snap carousel.
 * - Mobile: 1 full card + ~16% peek of the next card
 * - Tablet: 2 cards visible
 * - Desktop: 3 or 4 cards visible
 * Automatically adapts: if all items fit on desktop without overflowing,
 * navigation arrows hide on desktop while staying active on tablet/mobile.
 */
export function HorizontalCarousel({
  label,
  children,
  desktopCols = 3,
  headerLeft,
  headerRight,
  isLoading = false,
  loadingCount = 4,
  skeletonHeightClass = 'h-80',
  showDots = true,
  className,
  slideClassName,
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [isScrollable, setIsScrollable] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [pageCount, setPageCount] = useState(1)

  const items = React.Children.toArray(children)
  const itemCount = isLoading ? loadingCount : items.length

  const updateScrollState = useCallback(() => {
    const el = trackRef.current
    if (!el) return

    const maxScroll = el.scrollWidth - el.clientWidth
    const scrollable = maxScroll > 6
    setIsScrollable(scrollable)
    setCanScrollPrev(el.scrollLeft > 6)
    setCanScrollNext(el.scrollLeft < maxScroll - 6)

    if (!scrollable) {
      setActiveIndex(0)
      setPageCount(1)
      return
    }

    const slideNodes = Array.from(el.children) as HTMLElement[]
    if (slideNodes.length === 0) return

    const firstSlideWidth = slideNodes[0].offsetWidth || el.clientWidth
    const visiblePerView = Math.max(1, Math.round(el.clientWidth / firstSlideWidth))
    const totalStops = Math.max(1, slideNodes.length - visiblePerView + 1)
    setPageCount(totalStops)

    // Find closest slide aligned to current scrollLeft
    let closestIdx = 0
    let smallestDelta = Infinity
    for (let i = 0; i < totalStops; i++) {
      const node = slideNodes[i]
      if (!node) continue
      const delta = Math.abs(node.offsetLeft - el.scrollLeft)
      if (delta < smallestDelta) {
        smallestDelta = delta
        closestIdx = i
      }
    }
    setActiveIndex(closestIdx)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    updateScrollState()

    const handleScroll = () => updateScrollState()
    el.addEventListener('scroll', handleScroll, { passive: true })

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateScrollState())
      resizeObserver.observe(el)
    }
    window.addEventListener('resize', updateScrollState)

    return () => {
      el.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateScrollState)
      resizeObserver?.disconnect()
    }
  }, [updateScrollState, itemCount])

  const getScrollBehavior = (): ScrollBehavior => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'auto'
    }
    return 'smooth'
  }

  const scrollToSlideIndex = useCallback((targetIdx: number) => {
    const el = trackRef.current
    if (!el) return
    const slideNodes = Array.from(el.children) as HTMLElement[]
    if (slideNodes.length === 0) return

    const clamped = Math.max(0, Math.min(targetIdx, slideNodes.length - 1))
    const targetNode = slideNodes[clamped]
    if (!targetNode) return

    el.scrollTo({
      left: targetNode.offsetLeft,
      behavior: getScrollBehavior(),
    })
  }, [])

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      const el = trackRef.current
      if (!el) return
      const slideNodes = Array.from(el.children) as HTMLElement[]
      if (slideNodes.length === 0) return

      const firstSlideWidth = slideNodes[0].offsetWidth || el.clientWidth
      const visibleCount = Math.max(1, Math.floor(el.clientWidth / firstSlideWidth))
      const stepSize = visibleCount >= 3 ? 2 : 1
      const maxIndex = Math.max(0, slideNodes.length - visibleCount)

      const nextIdx =
        direction === 1
          ? Math.min(maxIndex, activeIndex + stepSize)
          : Math.max(0, activeIndex - stepSize)

      // Fallback if already near edge but pixel scroll can still advance
      if (nextIdx === activeIndex && direction === 1 && canScrollNext) {
        el.scrollTo({ left: el.scrollWidth - el.clientWidth, behavior: getScrollBehavior() })
        return
      }
      if (nextIdx === activeIndex && direction === -1 && canScrollPrev) {
        el.scrollTo({ left: 0, behavior: getScrollBehavior() })
        return
      }

      scrollToSlideIndex(nextIdx)
    },
    [activeIndex, canScrollNext, canScrollPrev, scrollToSlideIndex]
  )

  const handleTrackKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isScrollable) return
    const target = e.target as HTMLElement
    // Do not hijack arrow keys inside interactive controls or embedded players
    if (
      target !== trackRef.current &&
      ['INPUT', 'TEXTAREA', 'SELECT', 'VIDEO', 'IFRAME'].includes(target.tagName)
    ) {
      return
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleStep(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handleStep(-1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      scrollToSlideIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      scrollToSlideIndex(Math.max(0, itemCount - 1))
    }
  }

  const desktopWidthClass =
    desktopCols === 4
      ? 'lg:w-[calc((100%-72px)/4)]'
      : 'lg:w-[calc((100%-48px)/3)]'

  const resolvedSlideClass = cn(
    'w-[84%] sm:w-[calc((100%-20px)/2)] shrink-0 snap-start',
    desktopWidthClass,
    slideClassName
  )

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn('w-full max-w-full min-w-0', className)}
    >
      {(headerLeft || headerRight || isScrollable) && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="min-w-0 flex-1">{headerLeft}</div>

          <div className="flex items-center gap-3 shrink-0">
            {headerRight}
            {isScrollable && !isLoading && (
              <div className="flex items-center gap-2" aria-label={`${label} controls`}>
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={!canScrollPrev}
                  aria-label={`Previous in ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#252a38] bg-[#101217] text-[#e5e2db] transition-colors hover:border-[#c89d47]/70 hover:bg-[#181c26] hover:text-[#e4c57e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d47] disabled:opacity-35 disabled:pointer-events-none cursor-pointer motion-reduce:transition-none"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={!canScrollNext}
                  aria-label={`Next in ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#252a38] bg-[#101217] text-[#e5e2db] transition-colors hover:border-[#c89d47]/70 hover:bg-[#181c26] hover:text-[#e4c57e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d47] disabled:opacity-35 disabled:pointer-events-none cursor-pointer motion-reduce:transition-none"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Carousel Track Container (isolated horizontal overflow) */}
      <div className="relative w-full min-w-0">
        <div
          ref={trackRef}
          tabIndex={isScrollable ? 0 : undefined}
          onKeyDown={handleTrackKeyDown}
          aria-label={`${label} slides`}
          className={cn(
            'relative no-scrollbar flex items-stretch gap-4 sm:gap-5 lg:gap-6 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d47]/60 rounded-2xl',
            !isScrollable && 'lg:overflow-x-visible'
          )}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {isLoading
            ? Array.from({ length: loadingCount }).map((_, idx) => (
                <div
                  key={`skeleton-${idx}`}
                  aria-hidden="true"
                  className={cn(
                    resolvedSlideClass,
                    'rounded-2xl border border-[#252a38] bg-[#101217]/90 animate-pulse motion-reduce:animate-none',
                    skeletonHeightClass
                  )}
                />
              ))
            : items.map((child, idx) => (
                <div
                  key={(React.isValidElement(child) && child.key) || idx}
                  className={cn(resolvedSlideClass, 'flex flex-col')}
                >
                  {child}
                </div>
              ))}
        </div>
      </div>

      {/* Subtle Slide Progress Indicators & Screen-Reader Live Region */}
      {isScrollable && !isLoading && showDots && pageCount > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="sr-only" aria-live="polite">
            Slide {activeIndex + 1} of {pageCount} in {label}
          </span>
          {Array.from({ length: pageCount }).map((_, idx) => {
            const isCurrent = idx === activeIndex
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToSlideIndex(idx)}
                aria-label={`Go to slide ${idx + 1} of ${label}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={cn(
                  'h-2 rounded-full transition-all duration-200 motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d47]',
                  isCurrent
                    ? 'w-6 bg-[#c89d47]'
                    : 'w-2 bg-[#252a38] hover:bg-stone-500'
                )}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
