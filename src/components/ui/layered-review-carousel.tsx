'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

export interface ReviewCardItem {
  id: string
  badge: string
  headline: string
  body: string
  sourceLabel: string
  sourceSublabel: string
  rating?: string
  reviewCount?: string
  externalUrl?: string
  externalLabel?: string
}

interface LayeredReviewCarouselProps {
  items: ReviewCardItem[]
  label?: string
  autoSlideMs?: number
}

/**
 * Interactive 3D circular card-deck shuffle:
 * - Swiping/advancing sends the latest front card swinging out and tucking cleanly behind the stack.
 * - Simultaneously, the card behind rises upward and scales forward into the front slot.
 * - Live drag feedback previews the upward rise of the backward card under your finger/mouse.
 */
export function LayeredReviewCarousel({
  items,
  label = 'Student testimonials and verified reviews',
  autoSlideMs = 4500,
}: LayeredReviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const pointerStartX = useRef<number | null>(null)
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const count = items.length

  const goTo = useCallback(
    (targetIndex: number, dir?: 'next' | 'prev') => {
      if (count <= 1) return
      const normalized = ((targetIndex % count) + count) % count
      if (normalized === activeIndex) return

      const inferredDir =
        dir ??
        (targetIndex > activeIndex || (activeIndex === count - 1 && targetIndex === 0)
          ? 'next'
          : 'prev')

      setHasInteracted(true)
      setDirection(inferredDir)
      setLeavingIndex(activeIndex)
      setActiveIndex(normalized)

      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = setTimeout(() => {
        setLeavingIndex(null)
      }, 540)
    },
    [activeIndex, count]
  )

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current)
    }
  }, [])

  // Gentle auto-slide while visible and not paused or dragged
  useEffect(() => {
    if (isPaused || isDragging || count <= 1) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const timer = setInterval(() => {
      goTo(activeIndex + 1, 'next')
    }, autoSlideMs)

    return () => clearInterval(timer)
  }, [activeIndex, autoSlideMs, count, goTo, isDragging, isPaused])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(activeIndex + 1, 'next')
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(activeIndex - 1, 'prev')
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    pointerStartX.current = e.clientX
    setIsDragging(true)
    setDragX(0)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerStartX.current === null) return
    setDragX(e.clientX - pointerStartX.current)
  }

  const endPointerDrag = (clientX?: number) => {
    if (!isDragging || pointerStartX.current === null) return
    const finalDelta = clientX !== undefined ? clientX - pointerStartX.current : dragX
    pointerStartX.current = null
    setIsDragging(false)
    setDragX(0)

    if (Math.abs(finalDelta) > 45) {
      if (finalDelta < 0) goTo(activeIndex + 1, 'next')
      else goTo(activeIndex - 1, 'prev')
    }
  }

  const dragProgress = isDragging ? Math.min(1, Math.abs(dragX) / 140) : 0
  const stackOffsets = [2, 1, 0]
  const leavingItem = leavingIndex !== null ? items[leavingIndex] : null

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false)
        endPointerDrag()
      }}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => endPointerDrag(e.clientX)}
      onPointerCancel={() => endPointerDrag()}
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A136]/60 rounded-3xl select-none touch-pan-y"
    >
      <div className="relative mx-auto max-w-[340px] sm:max-w-[410px] min-h-[340px] sm:min-h-[360px] flex items-center justify-center my-2">
        {stackOffsets.map((layerOffset) => {
          const itemIdx = (activeIndex + layerOffset) % count
          const item = items[itemIdx]
          if (!item) return null

          // Avoid rendering a duplicate static rear card while the leaving card is tucking into back
          if (!isDragging && leavingIndex === itemIdx && layerOffset > 0) {
            return null
          }

          const isFront = layerOffset === 0
          const isImmediateBack = layerOffset === 1
          const initial = (item.sourceLabel || 'R').trim().charAt(0).toUpperCase()

          let liveStyle: React.CSSProperties | undefined
          if (isDragging) {
            if (isFront) {
              liveStyle = {
                transform: `translate3d(${dragX}px, ${-dragProgress * 6}px, 0) scale(${1 - dragProgress * 0.04}) rotate(${dragX * 0.05}deg)`,
                transition: 'none',
              }
            } else if (isImmediateBack) {
              // Backward card rises upward and forward live as user slides the top card
              const x = 10 * (1 - dragProgress)
              const y = -10 + 10 * dragProgress
              const scale = 0.95 + 0.05 * dragProgress
              const rot = 2 * (1 - dragProgress)
              liveStyle = {
                transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rot}deg)`,
                opacity: 0.88 + 0.12 * dragProgress,
                transition: 'none',
              }
            }
          }

          return (
            <article
              key={isFront ? `front-${item.id}` : `back-${layerOffset}-${item.id}`}
              onClick={() => {
                if (!isFront) goTo(itemIdx, 'next')
              }}
              aria-hidden={!isFront}
              style={liveStyle}
              className={cn(
                'rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ease-out motion-reduce:transition-none',
                isFront
                  ? cn(
                      'relative z-30 w-full min-h-[310px] border-white/[0.14] bg-[#161D33] shadow-2xl shadow-black/70 cursor-grab active:cursor-grabbing',
                      hasInteracted && !isDragging && 'animate-review-promote-up'
                    )
                  : isImmediateBack
                    ? 'absolute inset-0 z-20 border-white/[0.08] bg-[#13192B]/95 translate-x-2.5 -translate-y-2.5 scale-[0.95] rotate-[2deg] opacity-90 cursor-pointer hover:translate-x-3 hover:-translate-y-3'
                    : 'absolute inset-0 z-10 border-white/[0.06] bg-[#101526]/90 translate-x-4 -translate-y-4 scale-[0.91] rotate-[3.6deg] opacity-70 cursor-pointer'
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="h-4.5 w-4.5 fill-[#F5A623] text-[#F5A623]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#8D97AF]">{item.badge}</span>
                </div>

                <p className="text-[15px] sm:text-base text-[#E2E8F5] leading-relaxed font-normal">
                  “{item.body}”
                </p>
              </div>

              <div className="mt-8 pt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#242C44] text-sm font-semibold text-white">
                  {initial}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{item.sourceLabel}</p>
                  <p className="text-xs text-[#8D97AF] truncate">{item.sourceSublabel}</p>
                </div>
              </div>
            </article>
          )
        })}

        {/* Latest Swiped Card Tucking Backward Behind the Deck */}
        {leavingItem && (
          <article
            key={`leaving-${leavingItem.id}-${activeIndex}`}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 rounded-3xl border border-white/[0.12] bg-[#13192B] p-6 sm:p-7 flex flex-col justify-between shadow-2xl shadow-black/70',
              direction === 'next' ? 'animate-review-to-back-next' : 'animate-review-to-back-prev'
            )}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="h-4.5 w-4.5 fill-[#F5A623] text-[#F5A623]" />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-[#8D97AF]">{leavingItem.badge}</span>
              </div>
              <p className="text-[15px] sm:text-base text-[#E2E8F5] leading-relaxed font-normal">
                “{leavingItem.body}”
              </p>
            </div>
            <div className="mt-8 pt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#242C44] text-sm font-semibold text-white">
                {(leavingItem.sourceLabel || 'R').trim().charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{leavingItem.sourceLabel}</p>
                <p className="text-xs text-[#8D97AF] truncate">{leavingItem.sourceSublabel}</p>
              </div>
            </div>
          </article>
        )}
      </div>

      {/* Carousel Controls */}
      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1, 'prev')}
          aria-label="Previous review"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#13192B] text-slate-300 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5">
          <span className="sr-only" aria-live="polite">
            Showing review {activeIndex + 1} of {count}: {items[activeIndex]?.sourceLabel}
          </span>
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(idx, idx > activeIndex ? 'next' : 'prev')}
              aria-label={`View review ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                idx === activeIndex ? 'w-6 bg-[#D9A136]' : 'w-1.5 bg-white/20 hover:bg-white/40'
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1, 'next')}
          aria-label="Next review"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#13192B] text-slate-300 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
