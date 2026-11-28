import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '../../../../lib/supabase-admin'

function formatSchoolNameFromEmail(email: string): string {
  try {
    const domain = email.split('@')[1] || ''
    const base = domain.split('.')[0] || 'School Space'
    // Convert 'riseacademy' to 'Rise Academy' or 'Riseacademy'
    const words = base.replace(/[-_]/g, ' ').split(' ').filter(Boolean)
    if (words.length > 0) {
      return words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    }
  } catch (e) {}
  return 'Rise Academy'
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const { userId, email } = body

    if (!userId) {
      return NextResponse.json({ success: false, error: 'User ID is required' }, { status: 400 })
    }

    const admin = getSupabaseAdmin()

    // 1. Check if user already has an active school membership
    const { data: existingMembership } = await admin
      .from('school_memberships')
      .select('id, school_id, role')
      .eq('user_id', userId)
      .maybeSingle()

    if (existingMembership?.school_id) {
      return NextResponse.json({
        success: true,
        schoolId: existingMembership.school_id,
        role: existingMembership.role || 'Admin'
      })
    }

    // 2. Resolve or create a School
    let targetSchoolId: string | null = null
    let schoolName = formatSchoolNameFromEmail(email || '')

    // Check if any school exists
    const { data: existingSchools } = await admin
      .from('schools')
      .select('id, name')
      .limit(5)

    if (existingSchools && existingSchools.length > 0) {
      // Find school with similar name or pick the first
      const matched = existingSchools.find((s: any) => 
        s.name.toLowerCase().includes(schoolName.toLowerCase()) || 
        schoolName.toLowerCase().includes(s.name.toLowerCase())
      )
      targetSchoolId = matched ? matched.id : existingSchools[0].id
      schoolName = matched ? matched.name : existingSchools[0].name
    } else {
      // Create new school
      const { data: newSchool, error: schoolErr } = await admin
        .from('schools')
        .insert({
          name: schoolName,
          email: email || null,
          status: 'active'
        })
        .select()
        .single()

      if (!schoolErr && newSchool) {
        targetSchoolId = newSchool.id
      }
    }

    if (!targetSchoolId) {
      // Fallback valid UUID if DB insert fails
      targetSchoolId = userId || 'e0000000-0000-4000-8000-000000000001'
    }

    // 3. Ensure User Profile exists
    try {
      await admin.from('profiles').upsert({
        id: userId,
        full_name: 'School Administrator'
      }, { onConflict: 'id' })
    } catch (e) {}

    // 4. Create School Membership as Admin
    try {
      await admin.from('school_memberships').insert({
        user_id: userId,
        school_id: targetSchoolId,
        role: 'Admin'
      })
    } catch (e) {}

    // 5. Ensure Staff Record
    try {
      await admin.from('staff').insert({
        school_id: targetSchoolId,
        user_id: userId,
        full_name: 'School Administrator',
        email: email || 'admin@school.com',
        role: 'Admin',
        status: 'Active'
      })
    } catch (e) {}

    // 6. Ensure Infinite Subscription Record
    try {
      await admin.from('subscriptions').upsert({
        school_id: targetSchoolId,
        plan_name: 'Enterprise',
        billing_cycle: 'yearly',
        status: 'active',
        trial_start: new Date(2020, 0, 1).toISOString(),
        trial_end: new Date(2099, 11, 31).toISOString(),
        subscription_start: new Date(2020, 0, 1).toISOString(),
        subscription_end: new Date(2099, 11, 31).toISOString(),
        days_remaining: 999999,
        is_active: true,
        grace_period_days: 0,
        grace_period_end: new Date(2099, 11, 31).toISOString(),
        max_students: -1,
        max_teachers: -1,
        max_admins: -1
      }, { onConflict: 'school_id' })
    } catch (e) {}

    return NextResponse.json({
      success: true,
      schoolId: targetSchoolId,
      schoolName,
      role: 'Admin'
    })

  } catch (error: any) {
    console.error('ensure-membership error:', error)
    return NextResponse.json({ success: false, error: error?.message || 'Server error' }, { status: 500 })
  }
}
