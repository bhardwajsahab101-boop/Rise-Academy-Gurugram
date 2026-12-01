'use client'

import React, { useEffect } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'

export interface LightboxItem {
  id: string
  title: string
  category: string
  description: string
  mediaType: 'image' | 'video'
  src: string
  externalUrl?: string
  externalLabel?: string
}

interface MediaLightboxProps {
  items: LightboxItem[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (nextIndex: number) => void
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: MediaLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const current = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % items.length)
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex])

  if (!isOpen || !current || activeIndex === null) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl border border-[#2b3142] bg-[#0e1015] overflow-hidden shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#222633]">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#c89d47]">
              {current.category}
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#f5f2eb] truncate">
              {current.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close media viewer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#252a38] bg-[#14171f] text-stone-300 hover:text-white hover:border-[#c89d47]/50 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Media Stage */}
        <div className="relative bg-black flex items-center justify-center max-h-[65vh] min-h-[280px]">
          {current.mediaType === 'video' ? (
            <video
              key={current.src}
              src={current.src}
              controls
              autoPlay
              playsInline
              className="max-h-[65vh] w-full object-contain"
            />
          ) : (
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[65vh] w-full object-contain"
            />
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous gallery item"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 border border-white/15 text-white hover:border-[#c89d47] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next gallery item"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 border border-white/15 text-white hover:border-[#c89d47] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Footer */}
        <div className="px-5 py-4 border-t border-[#222633] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-stone-300 max-w-2xl leading-relaxed">
            {current.description}
          </p>
          <div className="flex items-center gap-3 ml-auto">
            {current.externalUrl && current.externalLabel && (
              <a
                href={current.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e4c57e] hover:underline"
              >
                <span>{current.externalLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <span className="text-xs text-stone-500 font-mono">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
