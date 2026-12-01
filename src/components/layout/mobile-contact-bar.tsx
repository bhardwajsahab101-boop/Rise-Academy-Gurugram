'use client'

import React from 'react'
import { Phone, MessageSquare } from 'lucide-react'
import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'

export function MobileContactBar() {
  return (
    <div
      className="fixed bottom-3 inset-x-3 z-40 md:hidden pointer-events-none"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="pointer-events-auto mx-auto max-w-md rounded-2xl border border-[#c89d47]/35 bg-[#0e1015]/95 backdrop-blur-md p-2 shadow-2xl shadow-black/80 grid grid-cols-2 gap-2">
        <a
          href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#181c26] hover:bg-[#222736] border border-[#2b3142] py-2.5 px-3 text-xs font-semibold text-[#f5f2eb] transition-colors"
        >
          <Phone className="h-3.5 w-3.5 text-[#e4c57e] shrink-0" />
          <span>Call Now</span>
        </a>
        <a
          href={ACADEMY_PLACEHOLDERS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-2.5 px-3 text-xs font-semibold text-white transition-colors"
        >
          <MessageSquare className="h-3.5 w-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  )
}
