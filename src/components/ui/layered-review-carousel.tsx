'use client'

import React, { useCallback, useRef, useState } from 'react'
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
}

/**
 * Interactive 3D stacked Google Review card deck matching the reference design.
 * Supports touch/pointer swipe, tapping any stacked card behind to advance,
 * and Left/Right keyboard arrow navigation.
 */
export function LayeredReviewCarousel({
  items,
  label = 'Student testimonials and verified reviews',
}: LayeredReviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const pointerStartX = useRef<number | null>(null)
  const count = items.length

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + count) % count)
    },
    [count]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(activeIndex + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(activeIndex - 1)
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    const delta = e.clientX - pointerStartX.current
    pointerStartX.current = null
    if (Math.abs(delta) > 40) {
      if (delta < 0) goTo(activeIndex + 1)
      else goTo(activeIndex - 1)
    }
  }

  // Order cards from back-most to front-most for clean stacked perspective
  const stackOffsets = [2, 1, 0]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A136]/60 rounded-3xl select-none touch-pan-y"
    >
      <div className="relative mx-auto max-w-[340px] sm:max-w-[410px] min-h-[340px] sm:min-h-[360px] flex items-center justify-center my-2">
        {stackOffsets.map((layerOffset) => {
          const itemIdx = (activeIndex + layerOffset) % count
          const item = items[itemIdx]
          if (!item) return null

          const isFront = layerOffset === 0
          const initial = (item.sourceLabel || 'R').trim().charAt(0).toUpperCase()

          return (
            <article
              key={`${item.id}-${layerOffset}`}
              onClick={() => {
                if (!isFront) goTo(itemIdx)
              }}
              aria-hidden={!isFront}
              className={cn(
                'rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ease-out motion-reduce:transition-none',
                isFront
                  ? 'relative z-30 w-full min-h-[310px] border-white/[0.14] bg-[#161D33] shadow-2xl shadow-black/70 translate-x-0 translate-y-0 rotate-0 cursor-grab active:cursor-grabbing'
                  : layerOffset === 1
                    ? 'absolute inset-0 z-20 border-white/[0.08] bg-[#13192B]/95 translate-x-2 -translate-y-2.5 rotate-[1.8deg] opacity-90 cursor-pointer'
                    : 'absolute inset-0 z-10 border-white/[0.06] bg-[#101526]/90 translate-x-3.5 -translate-y-4 rotate-[3.2deg] opacity-70 cursor-pointer'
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
      </div>

      {/* Subtle Carousel Navigation */}
      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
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
              onClick={() => goTo(idx)}
              aria-label={`View review ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={cn(
                'h-1.5 rounded-full transition-all duration-200 cursor-pointer',
                idx === activeIndex ? 'w-6 bg-[#D9A136]' : 'w-1.5 bg-white/20 hover:bg-white/40'
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next review"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#13192B] text-slate-300 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
