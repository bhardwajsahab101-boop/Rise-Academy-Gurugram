'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import { RiseAcademyLogo } from '@/components/ui/RiseAcademyLogo'
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  MessageSquare,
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
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null)
  const mobileMenuOpen = menuOpenForPath === pathname

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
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

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 motion-reduce:transition-none ${
        isScrolled || mobileMenuOpen
          ? 'border-b border-[#252a38] bg-[#08090b]/95 backdrop-blur-lg shadow-xl shadow-black/40'
          : 'border-b border-white/10 bg-[#08090b]/60 backdrop-blur-md'
      } text-[#f5f2eb]`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center group py-1.5 min-w-0 select-none">
          <RiseAcademyLogo size={36} className="sm:hidden" showText={true} lightText={true} />
          <RiseAcademyLogo size={42} className="hidden sm:flex" showText={true} lightText={true} />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-7 select-none">
          {PRIMARY_LINKS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13px] font-medium tracking-wide transition-colors py-1.5 ${
                  isActive
                    ? 'text-[#e4c57e]'
                    : 'text-stone-300 hover:text-[#f5f2eb]'
                }`}
              >
                <span>{item.title}</span>
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#c89d47] rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 select-none">
          <Link
            href="/login"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
              pathname === '/login'
                ? 'border-[#c89d47]/60 bg-[#14171f] text-[#e4c57e]'
                : 'border-[#252a38] bg-[#0e1015]/80 text-stone-300 hover:border-[#c89d47]/40 hover:text-[#f5f2eb]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#c89d47]" />
            <span>Admin Login</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-4.5 py-2 text-xs font-semibold text-[#08090b] transition-colors shadow-sm"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <Link
            href="/contact"
            className="rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-3.5 py-1.5 text-xs font-semibold text-[#08090b] transition-colors"
          >
            Enquire
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpenForPath(mobileMenuOpen ? null : pathname)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="rounded-xl p-2 text-stone-300 hover:text-[#f5f2eb] hover:bg-[#14171f] border border-transparent hover:border-[#252a38] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 text-[#e4c57e]" />
            ) : (
              <Menu className="h-5 w-5 text-[#e4c57e]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#252a38] bg-[#08090b] px-5 py-6 space-y-5 max-h-[calc(100vh-4rem)] overflow-y-auto"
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
                      ? 'bg-[#14171f] text-[#e4c57e] border border-[#c89d47]/25'
                      : 'text-stone-200 hover:bg-[#101217] hover:text-[#f5f2eb]'
                  }`}
                >
                  <span>{item.title}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#c89d47]" />}
                </Link>
              )
            })}
          </nav>

          <div className="pt-4 border-t border-[#252a38] space-y-3">
            <Link
              href="/login"
              onClick={() => setMenuOpenForPath(null)}
              className="w-full flex items-center justify-between text-xs font-medium py-3 px-4 rounded-xl border border-[#252a38] bg-[#0e1015] text-stone-200 hover:border-[#c89d47]/40"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#c89d47]" />
                <span>Admin Login</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-stone-400" />
            </Link>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#252a38] bg-[#101217] py-3 text-xs font-semibold text-[#f5f2eb]"
              >
                <Phone className="h-3.5 w-3.5 text-[#c89d47]" />
                <span>Call Us</span>
              </a>
              <a
                href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-3 text-xs font-semibold text-white"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
