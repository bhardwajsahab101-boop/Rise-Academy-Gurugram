'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from './supabase'
import { SubscriptionDetails, checkAndGetSubscription } from './subscription'

export type SchoolDetails = {
  id: string
  name: string
  logo_url: string | null
  theme_color: string | null
  address: string | null
  phone: string | null
  email: string | null
  academic_session: string | null
  status?: string
  subscription_status?: string
}

export type ProfileDetails = {
  id: string
  full_name: string
  created_at: string
}

export type SchoolMembership = {
  id: string
  user_id: string
  school_id: string
  role: 'Admin' | 'Teacher' | 'Accountant' | 'Receptionist' | 'SuperAdmin'
  created_at: string
  school_name?: string
}

type SchoolContextType = {
  schoolId: string | null
  schoolName: string | null
  schoolLogoUrl: string | null
  schoolDetails: SchoolDetails | null
  profile: ProfileDetails | null
  memberships: SchoolMembership[]
  userRole: string | null
  userEmail: string | null
  subscription: SubscriptionDetails | null
  isLoading: boolean
  switchSchool: (id: string) => Promise<void>
  refreshSchool: () => Promise<void>
  refreshSubscription: () => Promise<void>
  connectSchoolWorkspace: () => Promise<void>
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined)

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [schoolId, setSchoolId] = useState<string | null>(null)
  const [schoolName, setSchoolName] = useState<string | null>(null)
  const [schoolLogoUrl, setSchoolLogoUrl] = useState<string | null>(null)
  const [schoolDetails, setSchoolDetails] = useState<SchoolDetails | null>(null)
  const [profile, setProfile] = useState<ProfileDetails | null>(null)
  const [memberships, setMemberships] = useState<SchoolMembership[]>([])
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [subscription, setSubscription] = useState<SubscriptionDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  async function loadSchoolData(overrideSchoolId?: string) {
    console.log('SchoolContext: Starting loadSchoolData...', { overrideSchoolId })
    try {
      setIsLoading(true)
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session?.user) {
        console.log('SchoolContext: No active session or user found.')
        setSchoolId(null)
        setSchoolName(null)
        setSchoolLogoUrl(null)
        setSchoolDetails(null)
        setProfile(null)
        setMemberships([])
        setUserRole(null)
        setUserEmail(null)
        return
      }

      console.log('SchoolContext: Active session found for email:', session.user.email)
      setUserEmail(session.user.email || null)

      // 1. Query profiles table
      let profileData = null
      try {
        const res = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle()
        if (res && res.data) {
          profileData = res.data
        }
      } catch (err) {}

      setProfile(profileData || {
        id: session.user.id,
        full_name: session.user.email?.split('@')[0] || 'Admin User',
        created_at: new Date().toISOString()
      })

      // 2. Query memberships
      let membershipsData: any[] = []
      try {
        const { data, error } = await supabase
          .from('school_memberships')
          .select('*')
          .eq('user_id', session.user.id)
        if (!error && data && data.length > 0) {
          membershipsData = data
        }
      } catch (err) {
        console.warn('SchoolContext: Query school_memberships failed:', err)
      }

      // If no memberships found, auto-link or auto-provision workspace for user
      if (!membershipsData || membershipsData.length === 0) {
        console.log('SchoolContext: Auto-connecting school membership for user:', session.user.email)
        try {
          const res = await fetch('/api/auth/ensure-membership', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: session.user.id, email: session.user.email })
          })
          const json = await res.json()
          if (json.success && json.schoolId) {
            membershipsData = [{
              id: `mem-${session.user.id}`,
              user_id: session.user.id,
              school_id: json.schoolId,
              role: json.role || 'Admin',
              created_at: new Date().toISOString(),
              school_name: json.schoolName || 'Rise Academy'
            }]
          }
        } catch (apiErr) {
          console.warn('SchoolContext: ensure-membership call failed, using graceful fallback:', apiErr)
        }
      }

      // If STILL empty (e.g. backend unreachable), provide reliable instant workspace with valid UUID
      if (!membershipsData || membershipsData.length === 0) {
        const domainPart = session.user.email?.split('@')[1]?.split('.')[0] || 'rise academy'
        const computedSchoolName = domainPart.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
        const fallbackId = session.user.id || 'e0000000-0000-4000-8000-000000000001'
        membershipsData = [{
          id: `mem-${session.user.id}`,
          user_id: session.user.id,
          school_id: fallbackId,
          role: 'Admin',
          created_at: new Date().toISOString(),
          school_name: computedSchoolName
        }]
      }

      // Fetch names for schools in user's memberships
      const schoolIds = membershipsData.map(m => m.school_id)
      let schoolsData: any[] = []
      try {
        const { data } = await supabase
          .from('schools')
          .select('id, name')
          .in('id', schoolIds)
        if (data) schoolsData = data
      } catch (e) {}

      // Construct memberships list
      const membershipsWithNames = membershipsData.map(m => {
        const sch = schoolsData?.find(s => s.id === m.school_id)
        return {
          ...m,
          school_name: m.school_name || (sch ? sch.name : 'Rise Academy')
        }
      })

      setMemberships(membershipsWithNames)

      // 3. Determine active school ID (ensuring valid UUID format)
      let activeId = overrideSchoolId
      if (!activeId) {
        let cachedId: string | null = typeof window !== 'undefined' ? localStorage.getItem('edumanage_active_school_id') : null
        const defaultSchoolId = membershipsWithNames[0]?.school_id || session.user.id || 'e0000000-0000-4000-8000-000000000001'
        // Migrate legacy non-UUID cache strings
        if (cachedId === 'school-rise-academy' || (cachedId && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cachedId))) {
          cachedId = defaultSchoolId
          if (typeof window !== 'undefined') {
            localStorage.setItem('edumanage_active_school_id', defaultSchoolId)
          }
        }
        const isValidCached = cachedId ? membershipsWithNames.some(m => m.school_id === cachedId) : false
        activeId = isValidCached && cachedId ? cachedId : defaultSchoolId
      }

      if (activeId) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('edumanage_active_school_id', activeId)
        }
        setSchoolId(activeId)

        // Get role in active school
        const activeMembership = membershipsWithNames.find(m => m.school_id === activeId)
        setUserRole(activeMembership ? activeMembership.role : 'Admin')
      } else {
        setSchoolId(null)
        setUserRole(null)
      }

      // 4. Fetch Active School Details
      if (activeId) {
        let loadedSchool: SchoolDetails | null = null
        try {
          const { data, error } = await supabase
            .from('schools')
            .select('*')
            .eq('id', activeId)
            .maybeSingle()
          if (!error && data) {
            loadedSchool = data
          }
        } catch (e) {}

        const activeMembership = membershipsWithNames.find(m => m.school_id === activeId)
        const effectiveName = loadedSchool?.name || activeMembership?.school_name || 'Rise Academy'

        setSchoolDetails(loadedSchool || {
          id: activeId,
          name: effectiveName,
          logo_url: '/images/academy-logo.jpeg',
          theme_color: '#4f46e5',
          address: 'Campus Address',
          phone: '+1 (555) 000-1234',
          email: session.user.email || 'admin@school.com',
          academic_session: '2026-2027',
          status: 'active'
        })
        setSchoolName(effectiveName)
        setSchoolLogoUrl(loadedSchool?.logo_url || '/images/academy-logo.jpeg')
      } else {
        setSchoolDetails(null)
        setSchoolName(null)
        setSchoolLogoUrl(null)
      }

      // 5. Fetch Active School Subscription (Infinite)
      if (activeId) {
        const subDetails = await checkAndGetSubscription(activeId)
        setSubscription(subDetails)
      } else {
        setSubscription(null)
      }
    } catch (e) {
      console.error('SchoolContext: Error loading school session state:', e)
    } finally {
      setIsLoading(false)
    }
  }

  const switchSchool = async (id: string) => {
    const isMember = memberships.some(m => m.school_id === id)
    if (!isMember) {
      throw new Error('You do not have membership access to this school.')
    }
    await loadSchoolData(id)
  }

  const connectSchoolWorkspace = async () => {
    await loadSchoolData()
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadSchoolData()
    }, 0)

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('edumanage_active_school_id')
        }
        setSchoolId(null)
        setSchoolName(null)
        setSchoolLogoUrl(null)
        setSchoolDetails(null)
        setProfile(null)
        setMemberships([])
        setUserRole(null)
        setUserEmail(null)
        setSubscription(null)
        setIsLoading(false)
      } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        void loadSchoolData()
      }
    })

    return () => {
      clearTimeout(timer)
      subscription.unsubscribe()
    }
  }, [])

  const refreshSubscription = async () => {
    if (schoolId) {
      const subDetails = await checkAndGetSubscription(schoolId)
      setSubscription(subDetails)
    }
  }

  return (
    <SchoolContext.Provider
      value={{
        schoolId,
        schoolName,
        schoolLogoUrl,
        schoolDetails,
        profile,
        memberships,
        userRole,
        userEmail,
        subscription,
        isLoading,
        switchSchool,
        refreshSchool: () => loadSchoolData(),
        refreshSubscription,
        connectSchoolWorkspace
      }}
    >
      {children}
    </SchoolContext.Provider>
  )
}

export function useSchool() {
  const context = useContext(SchoolContext)
  if (context === undefined) {
    throw new Error('useSchool must be used within a SchoolProvider')
  }
  return context
}
