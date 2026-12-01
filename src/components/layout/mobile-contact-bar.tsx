'use client'

import React from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'

export function MobileContactBar() {
  return (
    <div
      className="fixed bottom-3 inset-x-3 z-40 md:hidden pointer-events-none"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="pointer-events-auto mx-auto max-w-md grid grid-cols-2 gap-2.5">
        <a
          href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
          className="flex items-center justify-center gap-2 rounded-full bg-[#1C202B]/95 hover:bg-[#242938] border border-white/10 backdrop-blur-md py-3 px-4 text-sm font-medium text-white shadow-xl shadow-black/50 transition-colors"
        >
          <Phone className="h-4 w-4 text-white/90 shrink-0" />
          <span>Call</span>
        </a>
        <a
          href={ACADEMY_PLACEHOLDERS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-[#12B77A] hover:bg-[#0fa36c] py-3 px-4 text-sm font-semibold text-[#051B11] shadow-xl shadow-black/50 transition-colors"
        >
          <MessageCircle className="h-4 w-4 shrink-0 stroke-[2.2]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  )
}
