'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import { RiseAcademyLogo } from '@/components/ui/RiseAcademyLogo'
import {
  X,
  ArrowRight,
  Phone,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'

const PRIMARY_LINKS = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Courses', href: '/courses' },
  { title: 'Faculty', href: '/faculty' },
  { title: 'Results', href: '/results' },
  { title: 'Gallery', href: '/gallery' },
  { title: 'Contact', href: '/contact' },
]

export function PublicHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null)
  const mobileMenuOpen = menuOpenForPath === pathname

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenuOpenForPath(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  const useHeroTransparent = isHome && !isScrolled && !mobileMenuOpen

  return (
    <header
      className={`${isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0'} z-50 w-full transition-all duration-300 motion-reduce:transition-none ${
        useHeroTransparent
          ? 'bg-transparent border-b border-transparent'
          : 'border-b border-white/10 bg-[#0A0F1F]/92 backdrop-blur-lg shadow-xl shadow-black/40'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center group py-1 min-w-0 select-none">
          <RiseAcademyLogo
            size={42}
            showText={!useHeroTransparent}
            lightText={true}
          />
        </Link>

        {/* Desktop Navigation (subtle dark ink over hero mist, crisp light ink when scrolled or on subpages) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 select-none">
          {PRIMARY_LINKS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13px] font-medium tracking-wide transition-colors py-1.5 ${
                  useHeroTransparent
                    ? isActive
                      ? 'text-[#14110F] font-semibold'
                      : 'text-[#2C241D]/85 hover:text-[#14110F]'
                    : isActive
                      ? 'text-[#E0A229]'
                      : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{item.title}</span>
                {isActive && (
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full ${
                      useHeroTransparent ? 'bg-[#C84B1D]' : 'bg-[#E0A229]'
                    }`}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right Controls (Matches Screenshot 1 floating menu circle + Enroll now pill) */}
        <div className="flex items-center gap-2.5 select-none">
          <Link
            href="/login"
            className={`hidden lg:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors border ${
              useHeroTransparent
                ? 'border-[#14110F]/15 bg-[#2A211C]/75 text-white hover:bg-[#1e1814] backdrop-blur-md'
                : 'border-white/15 bg-[#13192B] text-slate-200 hover:border-[#D9A136]/50'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#E0A229]" />
            <span>Admin</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpenForPath(mobileMenuOpen ? null : pathname)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className={`lg:hidden flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer backdrop-blur-md ${
              useHeroTransparent
                ? 'bg-[#3A2F28]/70 hover:bg-[#2A211C]/85 border-white/15 text-white'
                : 'bg-[#161D31] hover:bg-[#1F2944] border-white/15 text-white'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <span className="flex flex-col gap-1.5 w-4">
                <span className="block h-[1.5px] w-full bg-white rounded-full" />
                <span className="block h-[1.5px] w-full bg-white rounded-full" />
              </span>
            )}
          </button>

          <a
            href={`${ACADEMY_PLACEHOLDERS.whatsappUrl}?text=${encodeURIComponent('Hi Rise Academy, I would like to enroll and know more about your courses.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#C84B1D] hover:bg-[#B24016] px-5 py-2.5 text-sm font-semibold text-white transition-colors shadow-md shadow-black/25"
          >
            Enroll now
          </a>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/10 bg-[#0A0F1F]/98 backdrop-blur-xl px-5 py-6 space-y-5 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <nav className="flex flex-col space-y-1">
            {PRIMARY_LINKS.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenForPath(null)}
                  className={`flex items-center justify-between text-sm font-medium py-3 px-3.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#13192B] text-[#E0A229] border border-[#E0A229]/25'
                      : 'text-slate-200 hover:bg-[#13192B]/60 hover:text-white'
                  }`}
                >
                  <span>{item.title}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#E0A229]" />}
                </Link>
              )
            })}
          </nav>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <Link
              href="/login"
              onClick={() => setMenuOpenForPath(null)}
              className="w-full flex items-center justify-between text-xs font-medium py-3 px-4 rounded-xl border border-white/10 bg-[#13192B] text-slate-200 hover:border-[#E0A229]/40"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#E0A229]" />
                <span>Admin Login</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                className="flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-[#1C202B] py-3 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call</span>
              </a>
              <a
                href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#12B77A] hover:bg-[#0fa36c] py-3 text-xs font-semibold text-[#051B11]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
