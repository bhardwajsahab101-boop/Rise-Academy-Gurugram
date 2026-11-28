'use client'

import { useState, Fragment, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'
import { useSchool } from '../../lib/SchoolContext'
import { RiseAcademyLogo } from '@/components/ui/RiseAcademyLogo'

interface NavLinkItem {
  name: string
  href: string
  icon: React.ReactNode
}

const NAV_LINKS: NavLinkItem[] = [
  { 
    name: 'Dashboard', 
    href: '/dashboard', 
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="9" x="3" y="3" rx="1"/>
        <rect width="7" height="5" x="14" y="3" rx="1"/>
        <rect width="7" height="9" x="14" y="12" rx="1"/>
        <rect width="7" height="5" x="3" y="16" rx="1"/>
      </svg>
    ) 
  },
  { 
    name: 'Students', 
    href: '/students',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    )
  },
  {
    name: 'Courses',
    href: '/dashboard/courses',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
        <path d="M6 6h10"/>
        <path d="M6 10h10"/>
      </svg>
    )
  },
  {
    name: 'Batches',
    href: '/dashboard/batches',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2v4"/>
        <path d="M16 2v4"/>
        <rect width="18" height="18" x="3" y="4" rx="2"/>
        <path d="M3 10h18"/>
        <path d="M8 14h.01"/>
        <path d="M12 14h.01"/>
        <path d="M16 14h.01"/>
      </svg>
    )
  },
  {
    name: 'Attendance',
    href: '/attendance',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    )
  },
  {
    name: 'Fees & Payments',
    href: '/fees',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="5" rx="2"/>
        <line x1="2" x2="22" y1="10" y2="10"/>
        <path d="M6 15h2"/>
        <path d="M10 15h4"/>
      </svg>
    ) 
  },
  {
    name: 'Enquiries',
    href: '/dashboard/enquiries',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    )
  },
  { 
    name: 'Faculty & Staff',
    href: '/dashboard/staff',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    name: 'Results',
    href: '/academics/results',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6"/>
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    )
  },
  {
    name: 'Website Content',
    href: '/dashboard/website',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" x2="22" y1="12" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    )
  },
  {
    name: 'Reports',
    href: '/analytics',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    )
  },
  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: (
      <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    )
  },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [recentNotifications, setRecentNotifications] = useState<Array<{ title: string; meta: string; tag: string }>>([])
  
  const pathname = usePathname()
  const router = useRouter()

  const {
    schoolId,
    profile,
    userRole,
    userEmail,
    connectSchoolWorkspace,
    isLoading
  } = useSchool()

  const getInitials = (name: string) => {
    if (!name) return 'RA'
    const parts = name.trim().split(/\s+/)
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }

  // Load real notification logs (recent students and recent inquiries)
  useEffect(() => {
    try {
      const notes: Array<{ title: string; meta: string; tag: string }> = []
      
      // Inquiries
      const enqStr = localStorage.getItem('rise_academy_enquiries')
      if (enqStr) {
        const enqs = JSON.parse(enqStr)
        if (Array.isArray(enqs) && enqs.length > 0) {
          enqs.slice(0, 2).forEach((e: any) => {
            notes.push({
              title: `New Enquiry: ${e.name}`,
              meta: `${e.course} • ${e.phone}`,
              tag: 'Enquiry'
            })
          })
        }
      }

      // Recent registered students
      if (schoolId) {
        const stuStr = localStorage.getItem(`rise_students_cache_${schoolId}`)
        if (stuStr) {
          const stus = JSON.parse(stuStr)
          if (Array.isArray(stus) && stus.length > 0) {
            stus.slice(0, 2).forEach((s: any) => {
              notes.push({
                title: `Enrolled: ${s.full_name}`,
                meta: `${s.class_name || 'Coaching Course'}`,
                tag: 'Student'
              })
            })
          }
        }
      }

      setRecentNotifications(notes)
    } catch (e) {}
  }, [schoolId, pathname])

  // Teacher route protection
  useEffect(() => {
    if (userRole === 'Teacher') {
      const restrictedRoutes = ['/dashboard/settings', '/dashboard/staff', '/fees']
      if (restrictedRoutes.some(route => pathname.startsWith(route))) {
        router.push('/dashboard')
      }
    }
  }, [userRole, pathname, router])

  const filteredNavLinks = useMemo(() => {
    let links = [...NAV_LINKS]
    if (userRole === 'Teacher') {
      return links.filter(link => 
        link.name !== 'Settings' && 
        link.name !== 'Fees & Payments' &&
        link.name !== 'Faculty & Staff'
      )
    }
    return links
  }, [userRole])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#070d1e]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 animate-spin border-4 border-slate-800 border-t-amber-400" />
          <span className="text-sm font-semibold text-slate-400 animate-pulse">
            Connecting Rise Academy Workspace...
          </span>
        </div>
      </div>
    )
  }

  if (!schoolId) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#070d1e] p-4 font-sans">
        <div className="max-w-md w-full bg-[#0b152d] border border-[#1e3570] rounded-3xl p-8 shadow-2xl text-center space-y-6">
          <div className="mx-auto flex justify-center">
            <RiseAcademyLogo size={56} showText={false} />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-white tracking-tight">Connect Academy Space</h2>
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              Your administrative account ({userEmail || 'admin'}) is authenticated. Enter your Rise Academy dashboard space.
            </p>
          </div>
          <div className="pt-4 border-t border-[#1e3570] flex flex-col gap-2.5">
            <button
              onClick={() => connectSchoolWorkspace()}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs py-3.5 rounded-xl transition shadow-lg shadow-amber-500/20 active:scale-95 text-center cursor-pointer"
            >
              Enter Rise Academy Portal
            </button>
            <Link
              href="/login"
              className="w-full bg-[#101d3f] hover:bg-[#162754] border border-[#1e3570] text-slate-300 font-bold text-xs py-3 rounded-xl transition text-center"
            >
              Sign Out / Switch Account
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const getBreadcrumbs = () => {
    const parts = pathname.split('/').filter(Boolean)
    if (parts.length === 0) return ['Dashboard']
    return parts.map((part) => {
      if (part === 'dashboard') return 'Overview'
      if (part === 'students') return 'Student Directory'
      if (part === 'courses') return 'Course Catalog'
      if (part === 'batches') return 'Batches'
      if (part === 'attendance') return 'Attendance'
      if (part === 'fees') return 'Fees & Payments'
      if (part === 'enquiries') return 'Enquiries'
      if (part === 'staff') return 'Faculty & Staff'
      if (part === 'results') return 'Results & Exams'
      if (part === 'website') return 'Website Content'
      if (part === 'analytics') return 'Reports'
      if (part === 'settings') return 'Settings'
      return part.charAt(0).toUpperCase() + part.slice(1)
    })
  }

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden font-sans text-slate-900">
      
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Modern Deep Navy Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 bg-[#070d1e] border-r border-[#152347] transform transition-all duration-300 ease-in-out lg:static lg:translate-x-0 flex flex-col print:hidden shadow-2xl lg:shadow-none ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isSidebarCollapsed ? 'lg:w-20' : 'lg:w-64'} w-72`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-20 px-5 border-b border-[#152347] shrink-0 bg-[#070d1e]">
          <Link href="/dashboard" className="flex items-center gap-3 min-w-0 group select-none">
            <RiseAcademyLogo size={36} showText={false} />
            {!isSidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-black text-white tracking-tight leading-none group-hover:text-amber-400 transition-colors">
                  Rise Academy
                </span>
                <span className="text-[10px] text-amber-400 font-bold tracking-wider mt-1 truncate">
                  Admin Portal
                </span>
              </div>
            )}
          </Link>

          {/* Close for mobile */}
          <button 
            onClick={() => setIsSidebarOpen(false)} 
            className="lg:hidden text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto py-5 px-3 space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
          <nav className="space-y-1">
            {filteredNavLinks.map((link) => {
              const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/dashboard')
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsSidebarOpen(false)}
                  title={isSidebarCollapsed ? link.name : undefined}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 font-bold text-xs select-none relative group ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/10 text-amber-400 font-black border border-amber-500/30 shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  } ${isSidebarCollapsed ? 'justify-center px-0' : ''}`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-amber-400 rounded-r-full shadow-sm" />
                  )}
                  <span className={`${isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-white transition-colors'}`}>
                    {link.icon}
                  </span>
                  {!isSidebarCollapsed && (
                    <span className="truncate">{link.name}</span>
                  )}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-3 border-t border-[#152347] bg-[#070d1e] shrink-0 space-y-2">
          {/* Desktop collapse toggle */}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="hidden lg:flex items-center justify-center w-full py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition text-[11px] font-bold"
            title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isSidebarCollapsed ? '▶' : '◀ Collapse Sidebar'}
          </button>

          {/* Admin profile snippet */}
          <div className="flex items-center gap-3 p-2 rounded-xl bg-[#0b152d] border border-[#152347]">
            <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
              {getInitials(profile?.full_name || 'Admin')}
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-xs font-black text-white truncate leading-tight">
                  {profile?.full_name || 'Administrator'}
                </span>
                <span className="text-[10px] text-slate-400 font-medium truncate">
                  {userEmail || 'admin@riseacademy.in'}
                </span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div 
        className="flex-1 flex flex-col min-w-0 overflow-hidden"
        onClick={() => {
          setIsNotificationsOpen(false)
          setIsProfileOpen(false)
        }}
      >
        {/* Top Header Navbar */}
        <header className="bg-white border-b border-slate-200/80 h-16 flex items-center justify-between px-4 sm:px-6 z-20 shrink-0 print:hidden shadow-xs">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsSidebarOpen(true)
              }}
              className="lg:hidden text-slate-600 hover:text-slate-900 p-2 hover:bg-slate-100 rounded-xl transition"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </button>

            {/* Breadcrumbs */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-slate-400 select-none">
              <span className="text-slate-500 font-semibold">Rise Academy</span>
              {getBreadcrumbs().map((b, i) => (
                <Fragment key={i}>
                  <span className="text-slate-300">/</span>
                  <span className={i === getBreadcrumbs().length - 1 ? "text-slate-900 font-black" : "text-slate-500"}>
                    {b}
                  </span>
                </Fragment>
              ))}
            </div>

            {/* Mobile Title */}
            <span className="sm:hidden font-black text-sm text-slate-900">
              Rise Academy
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="hidden md:flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-amber-500/20 focus-within:bg-white focus-within:border-amber-400 transition-all">
              <svg className="text-slate-400 shrink-0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input 
                type="text" 
                placeholder="Search students, courses..." 
                className="bg-transparent border-none outline-none text-xs ml-2 w-44 placeholder-slate-400 text-slate-800"
              />
              <span className="text-[9px] font-black text-slate-400 bg-slate-200/60 px-1.5 py-0.5 rounded-md ml-2 select-none">⌘K</span>
            </div>

            {/* View Public Website Link Button */}
            <Link
              href="/"
              target="_blank"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs transition"
            >
              <span>Public Site</span>
              <span className="text-[10px]">↗</span>
            </Link>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setIsNotificationsOpen(!isNotificationsOpen)
                  setIsProfileOpen(false)
                }}
                className="text-slate-500 hover:text-slate-900 relative p-2 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                title="Notifications & Activity"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                {recentNotifications.length > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full border border-white"></span>
                )}
              </button>

              {isNotificationsOpen && (
                <div 
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in-50 slide-in-from-top-2 duration-150"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-2">
                    <span className="text-xs font-black text-slate-900 uppercase tracking-wider">Recent Activity</span>
                    <span className="text-[10px] font-black bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full">
                      {recentNotifications.length} Updates
                    </span>
                  </div>
                  {recentNotifications.length === 0 ? (
                    <div className="py-6 text-center text-xs text-slate-400 font-semibold">
                      No recent activity recorded yet.
                    </div>
                  ) : (
                    <div className="space-y-3 pt-1">
                      {recentNotifications.map((n, i) => (
                        <div key={i} className="flex gap-2.5 text-left">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-slate-800 block">{n.title}</span>
                            <span className="text-[10px] font-medium text-slate-400 block">{n.meta}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Admin Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setIsProfileOpen(!isProfileOpen)
                  setIsNotificationsOpen(false)
                }}
                className="flex items-center gap-2 pl-2 border-l border-slate-200 cursor-pointer focus:outline-none group select-none text-left"
              >
                <div className="w-8 h-8 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-black text-xs shadow-xs">
                  {getInitials(profile?.full_name || 'Admin')}
                </div>
                <div className="hidden md:flex flex-col text-left min-w-0">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {profile?.full_name || 'Administrator'}
                  </span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                    {userRole || 'Admin'}
                  </span>
                </div>
                <svg className="w-3 h-3 text-slate-400 group-hover:text-slate-600 hidden md:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isProfileOpen && (
                <div 
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 mt-2.5 w-52 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in-50 slide-in-from-top-2 duration-150"
                >
                  <div className="px-3 py-2 border-b border-slate-100 mb-1 md:hidden">
                    <span className="text-xs font-bold text-slate-900 block">{profile?.full_name || 'Administrator'}</span>
                    <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{userEmail || 'admin@riseacademy.in'}</span>
                  </div>
                  <Link 
                    href="/dashboard/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                  >
                    Academy Settings
                  </Link>
                  <Link 
                    href="/dashboard/website"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                  >
                    Website Content CMS
                  </Link>
                  <hr className="border-slate-100 my-1.5" />
                  <Link 
                    href="/login"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                  >
                    Log Out
                  </Link>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Page Content Viewport */}
        <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-4 sm:p-6 lg:p-8 print:p-0 print:bg-white">
          {children}
        </main>
      </div>

    </div>
  )
}
