'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Quote, ShieldCheck, Star } from 'lucide-react'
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
 * Layered, horizontally swipeable review/highlight carousel.
 * - Mobile: One prominent active card with the next card partially peeking and touch swipe.
 * - Desktop: Active review dominant in the foreground with adjacent cards layered behind
 *   using subtle scale, slight rotation, and depth.
 */
export function LayeredReviewCarousel({
  items,
  label = 'Student testimonials and verified reviews',
}: LayeredReviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const mobileTrackRef = useRef<HTMLDivElement>(null)

  const count = items.length

  const goTo = useCallback(
    (index: number) => {
      const next = (index + count) % count
      setActiveIndex(next)

      const track = mobileTrackRef.current
      if (track) {
        const node = track.children[next] as HTMLElement | undefined
        if (node) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          track.scrollTo({
            left: node.offsetLeft,
            behavior: reduced ? 'auto' : 'smooth',
          })
        }
      }
    },
    [count]
  )

  // Sync activeIndex when mobile user swipes natively
  useEffect(() => {
    const track = mobileTrackRef.current
    if (!track) return

    const onScroll = () => {
      const children = Array.from(track.children) as HTMLElement[]
      let closest = 0
      let minDelta = Infinity
      for (let i = 0; i < children.length; i++) {
        const delta = Math.abs(children[i].offsetLeft - track.scrollLeft)
        if (delta < minDelta) {
          minDelta = delta
          closest = i
        }
      }
      setActiveIndex(closest)
    }

    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(activeIndex + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(activeIndex - 1)
    }
  }

  const prevIdx = (activeIndex - 1 + count) % count
  const nextIdx = (activeIndex + 1) % count

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d47]/60 rounded-2xl"
    >
      {/* Desktop Layered Perspective Stage */}
      <div className="hidden lg:block relative">
        <div className="relative mx-auto max-w-5xl min-h-[340px] flex items-center justify-center">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            const isPrev = idx === prevIdx
            const isNext = idx === nextIdx

            if (!isActive && !isPrev && !isNext) return null

            return (
              <article
                key={item.id}
                onClick={() => {
                  if (!isActive) goTo(idx)
                }}
                aria-hidden={!isActive}
                className={cn(
                  'transition-all duration-500 ease-out motion-reduce:transition-none rounded-2xl border p-8 sm:p-10 flex flex-col justify-between',
                  isActive
                    ? 'relative z-20 w-full max-w-2xl border-[#c89d47]/50 bg-[#12151c] shadow-2xl shadow-black/70 opacity-100 scale-100 rotate-0'
                    : 'absolute z-10 w-full max-w-lg border-[#252a38] bg-[#0e1015]/90 opacity-45 hover:opacity-70 cursor-pointer select-none',
                  isPrev && '-translate-x-[58%] scale-[0.9] -rotate-2 motion-reduce:rotate-0',
                  isNext && 'translate-x-[58%] scale-[0.9] rotate-2 motion-reduce:rotate-0'
                )}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c89d47]/30 bg-[#181c26] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#e4c57e] uppercase">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#c89d47]" />
                      <span>{item.badge}</span>
                    </span>

                    {item.rating ? (
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, s) => (
                            <Star key={s} className="h-4 w-4 fill-[#c89d47] text-[#c89d47]" />
                          ))}
                        </div>
                        <span className="text-sm font-bold text-[#f5f2eb] ml-1">{item.rating}</span>
                      </div>
                    ) : (
                      <Quote className="h-5 w-5 text-[#c89d47]/60" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f5f2eb] leading-snug">
                      {item.headline}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-stone-300 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#222633] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#f5f2eb]">{item.sourceLabel}</p>
                    <p className="text-xs text-stone-400">{item.sourceSublabel}</p>
                  </div>

                  {isActive && item.externalUrl && item.externalLabel && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#c89d47]/40 bg-[#181c26] hover:bg-[#c89d47] hover:text-[#08090b] px-4 py-2 text-xs font-semibold text-[#e4c57e] transition-colors"
                    >
                      <span>{item.externalLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Mobile & Tablet Swipeable Peek Track */}
      <div className="lg:hidden">
        <div
          ref={mobileTrackRef}
          className="relative no-scrollbar flex items-stretch gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto pb-2"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <article
                key={item.id}
                className={cn(
                  'w-[85%] sm:w-[70%] shrink-0 snap-start rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 motion-reduce:transition-none',
                  isActive
                    ? 'border-[#c89d47]/50 bg-[#12151c] shadow-xl shadow-black/50 opacity-100'
                    : 'border-[#252a38] bg-[#0e1015]/85 opacity-75 scale-[0.97] rotate-1 motion-reduce:rotate-0'
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#c89d47]/30 bg-[#181c26] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#e4c57e] uppercase">
                      {item.badge}
                    </span>
                    {item.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-[#c89d47] text-[#c89d47]" />
                        <span className="text-xs font-bold text-[#f5f2eb]">{item.rating}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#f5f2eb] leading-snug">
                      {item.headline}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#222633] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#f5f2eb]">{item.sourceLabel}</p>
                    <p className="text-[11px] text-stone-400">{item.sourceSublabel}</p>
                  </div>

                  {item.externalUrl && item.externalLabel && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#e4c57e] hover:underline"
                    >
                      <span>{item.externalLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Shared Accessible Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous review highlight"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#252a38] bg-[#101217] text-stone-200 hover:border-[#c89d47]/60 hover:text-[#e4c57e] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          <span className="sr-only" aria-live="polite">
            Showing highlight {activeIndex + 1} of {count}: {items[activeIndex]?.headline}
          </span>
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`View highlight ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={cn(
                'h-2 rounded-full transition-all duration-200 motion-reduce:transition-none cursor-pointer',
                idx === activeIndex ? 'w-7 bg-[#c89d47]' : 'w-2 bg-[#252a38] hover:bg-stone-500'
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next review highlight"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#252a38] bg-[#101217] text-stone-200 hover:border-[#c89d47]/60 hover:text-[#e4c57e] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
