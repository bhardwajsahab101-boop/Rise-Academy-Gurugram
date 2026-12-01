'use client'

import React, { useState } from 'react'
import { Maximize2, Play } from 'lucide-react'
import { MediaLightbox, type LightboxItem } from '@/components/ui/media-lightbox'

const GALLERY_ITEMS: Array<LightboxItem & { spanClass: string; heightClass: string }> = [
  {
    id: 'gal-classroom',
    title: 'Smart Classrooms',
    category: 'Instructional Spaces',
    description:
      'Acoustically quiet, spacious lecture rooms equipped with clear visual boards and audio-visual setups for intuitive concept demonstrations.',
    mediaType: 'image',
    src: '/images/academy/smart-classrooms.jpg',
    spanClass: 'lg:col-span-7',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 'gal-action-1',
    title: 'Academy Classroom Session 1',
    category: 'Rise Academy in Action',
    description: 'Recorded classroom session at Rise Academy, Sector 110, Gurugram.',
    mediaType: 'video',
    src: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.00.mp4',
    externalUrl: 'https://drive.google.com/file/d/1A36TNJJjDXCh1k6ZJEWD7aNcqX0HUrqO/view',
    externalLabel: 'Open on Google Drive',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 'gal-action-2',
    title: 'Academy Classroom Session 2',
    category: 'Rise Academy in Action',
    description: 'Student communication practice and mentorship inside Rise Academy.',
    mediaType: 'video',
    src: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.45.mp4',
    externalUrl: 'https://drive.google.com/file/d/1pPCNo6tkKZUh8FqZZIRuBMin4C4bRUhJ/view',
    externalLabel: 'Open on Google Drive',
    spanClass: 'lg:col-span-4',
    heightClass: 'h-64 sm:h-72',
  },
  {
    id: 'gal-lab',
    title: 'Computer & Accounting Lab',
    category: 'Practical IT & Tally',
    description:
      'Dedicated workstation desks for every student during Tally Prime, Advanced Excel, and Web Design sessions.',
    mediaType: 'image',
    src: '/images/academy/computer-lab.jpg',
    spanClass: 'lg:col-span-4',
    heightClass: 'h-64 sm:h-72',
  },
  {
    id: 'gal-pods',
    title: 'Interactive Speaking Pods',
    category: 'Fluency & Debate',
    description:
      'Round-table discussion setups fostering active conversational English, extempore, and mock job interviews.',
    mediaType: 'image',
    src: '/images/academy/speaking-pods.jpg',
    spanClass: 'lg:col-span-4',
    heightClass: 'h-64 sm:h-72',
  },
  {
    id: 'gal-desks',
    title: 'Doubt Clearing Corners',
    category: 'Personal Mentoring',
    description:
      'One-on-one mentor desks where students sit with subject leads after class for complete concept clarity.',
    mediaType: 'image',
    src: '/images/academy/mentorship-desks.jpg',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-64 sm:h-72',
  },
  {
    id: 'gal-action-3',
    title: 'Academy Classroom Session 3',
    category: 'Rise Academy in Action',
    description: 'Interactive classroom learning moment at Rise Academy.',
    mediaType: 'video',
    src: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.02.mp4',
    externalUrl: 'https://drive.google.com/file/d/1BnhkF4wDPkToxdmAjZoCy1G2NDDEPWSf/view',
    externalLabel: 'Open on Google Drive',
    spanClass: 'lg:col-span-3',
    heightClass: 'h-64 sm:h-72',
  },
  {
    id: 'gal-action-4',
    title: 'Academy Classroom Session 4',
    category: 'Rise Academy in Action',
    description: 'Student engagement and practical coaching at Rise Academy.',
    mediaType: 'video',
    src: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.09.mp4',
    externalUrl: 'https://drive.google.com/file/d/1mD0Lru3vZMIpohCPTtYvb6prFIP10ddC/view',
    externalLabel: 'Open on Google Drive',
    spanClass: 'lg:col-span-3',
    heightClass: 'h-64 sm:h-72',
  },
]

export function GalleryShowcase() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className={`group relative rounded-2xl border border-white/[0.08] bg-[#13192B] overflow-hidden text-left hover:border-[#c89d47]/60 transition-colors cursor-pointer ${item.spanClass}`}
          >
            <div className={`relative w-full bg-[#0A0F1F] overflow-hidden ${item.heightClass}`}>
              {item.mediaType === 'video' ? (
                <video
                  src={`${item.src}#t=0.5`}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 motion-reduce:transition-none"
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/35 to-transparent" />

              <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 border border-white/15 text-stone-200 group-hover:border-[#c89d47] group-hover:text-[#e4c57e] transition-colors">
                {item.mediaType === 'video' ? (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#c89d47]">
                  {item.category}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#f7f4ed] mt-0.5">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs text-stone-300 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <MediaLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  )
}
