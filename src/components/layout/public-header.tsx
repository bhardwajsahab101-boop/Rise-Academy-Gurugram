'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  MAIN_NAV_ITEMS,
  MORE_NAV_ITEMS,
  PORTAL_NAV_ITEMS
} from '@/lib/constants/navigation'
import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import { RiseAcademyLogo } from '@/components/ui/RiseAcademyLogo'
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Phone,
  MessageSquare,
  UserCheck,
  ShieldCheck,
  Video,
  Users,
  Award,
  Image as ImageIcon,
  Mail,
  GraduationCap
} from 'lucide-react'

export function PublicHeader() {
  const pathname = usePathname()

  // Desktop Dropdown States
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false)
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false)

  // Mobile Drawer State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileMoreExpanded, setMobileMoreExpanded] = useState(false)
  const [mobilePortalExpanded, setMobilePortalExpanded] = useState(false)

  // Dropdown Refs for Click-Outside Detection & Hover Bridge
  const moreRef = useRef<HTMLDivElement>(null)
  const portalRef = useRef<HTMLDivElement>(null)
  const moreTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const portalTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Smooth hover handlers with grace period
  const handleMoreMouseEnter = () => {
    if (moreTimeoutRef.current) clearTimeout(moreTimeoutRef.current)
    setMoreDropdownOpen(true)
  }

  const handleMoreMouseLeave = () => {
    if (moreTimeoutRef.current) clearTimeout(moreTimeoutRef.current)
    moreTimeoutRef.current = setTimeout(() => {
      setMoreDropdownOpen(false)
    }, 250)
  }

  const handlePortalMouseEnter = () => {
    if (portalTimeoutRef.current) clearTimeout(portalTimeoutRef.current)
    setPortalDropdownOpen(true)
  }

  const handlePortalMouseLeave = () => {
    if (portalTimeoutRef.current) clearTimeout(portalTimeoutRef.current)
    portalTimeoutRef.current = setTimeout(() => {
      setPortalDropdownOpen(false)
    }, 250)
  }

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (moreTimeoutRef.current) clearTimeout(moreTimeoutRef.current)
      if (portalTimeoutRef.current) clearTimeout(portalTimeoutRef.current)
    }
  }, [])

  // Determine active states
  const isMoreActive = MORE_NAV_ITEMS.some((item) => pathname === item.href)
  const isPortalActive = pathname === '/login'

  // Close dropdowns on route change
  useEffect(() => {
    setMoreDropdownOpen(false)
    setPortalDropdownOpen(false)
    setMobileMenuOpen(false)
  }, [pathname])

  // Handle click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreDropdownOpen(false)
      }
      if (portalRef.current && !portalRef.current.contains(event.target as Node)) {
        setPortalDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Handle Escape key to dismiss menus
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMoreDropdownOpen(false)
        setPortalDropdownOpen(false)
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Lock body scroll on mobile drawer open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  // Helper icon lookup for More dropdown
  const getMoreIcon = (title: string) => {
    switch (title) {
      case 'Videos':
        return <Video className="h-4 w-4 text-orange-400" />
      case 'Faculty':
        return <Users className="h-4 w-4 text-amber-400" />
      case 'Results':
        return <Award className="h-4 w-4 text-emerald-400" />
      case 'Gallery':
        return <ImageIcon className="h-4 w-4 text-cyan-400" />
      case 'Contact':
        return <Mail className="h-4 w-4 text-amber-300" />
      default:
        return <GraduationCap className="h-4 w-4 text-amber-400" />
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#162652] bg-[#070d1e]/95 backdrop-blur-md text-white shadow-lg shadow-black/20">
      
      {/* ========================================================
          1. TOP MICRO-BAR — Verified Contact & Location
          ======================================================== */}
      <div className="hidden md:block border-b border-[#162652]/60 bg-[#0b152d] text-xs text-slate-300">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold text-[11px]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {ACADEMY_PLACEHOLDERS.tagline}
            </span>
            <span className="text-slate-400 text-[11px] truncate max-w-md hidden lg:inline">
              Sector 110, New Palam Vihar, Gurugram
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
              className="flex items-center gap-1.5 text-slate-300 hover:text-amber-400 transition-colors text-[11px]"
            >
              <Phone className="h-3 w-3 text-orange-400" />
              <span>{ACADEMY_PLACEHOLDERS.phoneFormatted}</span>
            </a>
            <a
              href={ACADEMY_PLACEHOLDERS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold text-[11px]"
            >
              <MessageSquare className="h-3 w-3" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================
          2. MAIN DESKTOP NAVBAR
          ======================================================== */}
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3.5 sm:px-6 lg:px-8">
        
        {/* LEFT: Rise Academy Logo & Name */}
        <Link href="/" className="flex items-center group py-2 min-w-0 select-none">
          <RiseAcademyLogo size={36} className="sm:hidden" showText={true} lightText={true} />
          <RiseAcademyLogo size={44} className="hidden sm:flex" showText={true} lightText={true} />
        </Link>

        {/* CENTER: Main Links (Home, About, Courses) & More Dropdown */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 select-none">
          
          {/* Main Primary Links */}
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase font-bold tracking-wider transition-colors py-1 ${
                  isActive
                    ? 'text-amber-400 border-b-2 border-amber-400'
                    : 'text-slate-200 hover:text-amber-400'
                }`}
              >
                {item.title}
              </Link>
            )
          })}

          {/* More Dropdown (Videos, Faculty, Results, Gallery, Contact) */}
          <div
            ref={moreRef}
            className="relative py-2"
            onMouseEnter={handleMoreMouseEnter}
            onMouseLeave={handleMoreMouseLeave}
          >
            <button
              type="button"
              onClick={() => {
                if (moreTimeoutRef.current) clearTimeout(moreTimeoutRef.current)
                setMoreDropdownOpen((prev) => !prev)
              }}
              aria-expanded={moreDropdownOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 text-xs uppercase font-bold tracking-wider transition-colors py-1 cursor-pointer select-none ${
                isMoreActive || moreDropdownOpen
                  ? 'text-amber-400'
                  : 'text-slate-200 hover:text-amber-400'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreDropdownOpen ? 'rotate-180 text-amber-400' : 'text-slate-400'
                }`}
              />
            </button>

            {/* Dropdown Menu Panel with continuous hover hit-area (pt-2 wrapper) */}
            {moreDropdownOpen && (
              <div
                className="absolute top-full left-0 pt-2 w-56 z-50 animate-fadeIn"
                onMouseEnter={handleMoreMouseEnter}
                onMouseLeave={handleMoreMouseLeave}
              >
                <div className="rounded-2xl bg-[#0b152d] border border-[#1e3570] shadow-2xl p-2">
                  <div className="space-y-1">
                    {MORE_NAV_ITEMS.map((sub) => {
                      const isSubActive = pathname === sub.href
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMoreDropdownOpen(false)}
                          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                            isSubActive
                              ? 'bg-[#162652] text-amber-300 font-bold'
                              : 'text-slate-200 hover:bg-[#101d3f] hover:text-amber-400'
                          }`}
                        >
                          {getMoreIcon(sub.title)}
                          <span>{sub.title}</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

        </nav>

        {/* RIGHT: Admin Login & Enquire Now Call-To-Action */}
        <div className="hidden lg:flex items-center gap-3.5 select-none">
          
          {/* Admin Login Button */}
          <Link
            href="/login"
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer shadow-sm select-none ${
              isPortalActive
                ? 'border-amber-400/80 bg-[#101d3f] text-amber-300'
                : 'border-[#1e3570] bg-[#0b152d] text-slate-200 hover:border-amber-400/60 hover:text-amber-400'
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-orange-400" />
            <span>Admin Login</span>
          </Link>

          {/* Enquire Now — Main Call-To-Action (Links to existing Contact page) */}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 px-4.5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-orange-500/20 hover:from-orange-400 hover:to-amber-500 hover:shadow-orange-500/30 transition-all active:scale-[0.98]"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>

        </div>

        {/* ========================================================
            3. MOBILE HAMBURGER BUTTON
            ======================================================== */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
          {/* Compact Enquire CTA on mobile header */}
          <Link
            href="/contact"
            className="rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-2.5 sm:px-3 py-1.5 text-[11px] font-bold text-slate-950 shadow-sm shrink-0"
          >
            Enquire
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="rounded-xl p-1.5 sm:p-2 text-slate-300 hover:text-white hover:bg-[#101d3f] border border-transparent hover:border-[#1e3570] transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="h-6 w-6 text-amber-400" /> : <Menu className="h-6 w-6 text-amber-400" />}
          </button>
        </div>

      </div>

      {/* ========================================================
          4. MOBILE DRAWER OVERLAY & EXPANDABLE SECTIONS
          ======================================================== */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="lg:hidden border-t border-[#162652] bg-[#070d1e] px-5 py-6 space-y-5 max-h-[calc(100vh-5rem)] overflow-y-auto animate-fadeIn shadow-2xl"
        >
          {/* Primary Links */}
          <nav className="flex flex-col space-y-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-bold uppercase tracking-wider py-2.5 px-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#101d3f] text-amber-400'
                      : 'text-slate-200 hover:bg-[#0b152d] hover:text-amber-400'
                  }`}
                >
                  {item.title}
                </Link>
              )
            })}

            {/* Expandable "More" Section */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setMobileMoreExpanded(!mobileMoreExpanded)}
                className={`w-full flex items-center justify-between text-sm font-bold uppercase tracking-wider py-2.5 px-3 rounded-xl transition-colors ${
                  isMoreActive || mobileMoreExpanded
                    ? 'bg-[#101d3f] text-amber-400'
                    : 'text-slate-200 hover:bg-[#0b152d]'
                }`}
              >
                <span>More Pages</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileMoreExpanded ? 'rotate-180 text-amber-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {mobileMoreExpanded && (
                <div className="pl-4 pr-2 py-2 space-y-1 bg-[#0b152d]/60 rounded-xl mt-1 border border-[#162652]/60">
                  {MORE_NAV_ITEMS.map((sub) => {
                    const isSubActive = pathname === sub.href
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2.5 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                          isSubActive
                            ? 'text-amber-400 font-bold bg-[#162652]'
                            : 'text-slate-300 hover:text-amber-400'
                        }`}
                      >
                        {getMoreIcon(sub.title)}
                        <span>{sub.title}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Admin Login Link */}
            <div className="pt-1">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider py-2.5 px-3 rounded-xl border transition-all ${
                  isPortalActive
                    ? 'bg-[#101d3f] border-amber-400/80 text-amber-300'
                    : 'bg-[#0b152d] border-[#1e3570] text-slate-200 hover:text-amber-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-orange-400" />
                  <span>Admin Login</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
            </div>

          </nav>

          {/* Action CTAs in Mobile Menu */}
          <div className="pt-4 border-t border-[#162652] flex flex-col gap-3">
            {/* Prominent Enquire Button */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 py-3 text-xs font-bold text-slate-950 shadow-md shadow-orange-500/20"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </Link>

            {/* Quick Contact Direct Lines */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#1e3570] bg-[#0b152d] py-2.5 text-xs font-bold text-slate-200 hover:text-amber-400"
              >
                <Phone className="h-3.5 w-3.5 text-orange-400" />
                <span>Call Us</span>
              </a>
              <a
                href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 py-2.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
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
