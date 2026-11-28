import { supabase } from './supabase'

export type SubscriptionPlan = 'Trial' | 'Starter' | 'Professional' | 'Enterprise' | 'Custom' | 'Infinite'

export type SubscriptionStatus = 'trial' | 'active' | 'grace_period' | 'expired' | 'cancelled' | 'suspended'

export type SubscriptionDetails = {
  id: string
  school_id: string
  plan_name: SubscriptionPlan
  plan_id: string | null
  billing_cycle: 'monthly' | 'yearly' | 'lifetime'
  status: SubscriptionStatus
  trial_start: string
  trial_end: string
  subscription_start: string | null
  subscription_end: string | null
  days_remaining: number
  is_active: boolean
  grace_period_days: number
  grace_period_end: string
  payment_reference: string | null
  created_at: string
  updated_at: string
  max_students: number
  max_teachers: number
  max_admins: number

  // Dynamic limits and features
  limits: Record<string, number>
  features: Record<string, boolean>
  usage: Record<string, { used: number; limit: number; pct: number }>
}

// All limits are completely infinite (-1 means unlimited)
export const INFINITE_LIMITS: Record<string, number> = {
  students: -1,
  teachers: -1,
  admins: -1,
  parents: -1,
  classes: -1,
  branches: -1,
  file_storage: -1,
  ai_credits: -1,
  whatsapp_messages: -1,
  homework_per_month: -1,
  email_notifications: -1,
  sms_notifications: -1
}

// All features are enabled without any restrictions
export const INFINITE_FEATURES: Record<string, boolean> = {
  parent_portal: true,
  email: true,
  sms: true,
  whatsapp_integration: true,
  ai_assistant: true,
  library: true,
  transport: true,
  analytics: true,
  custom_reports: true,
  public_api: true,
  white_label_branding: true,
  payroll: true,
  inventory: true,
  hostel: true,
  online_classes: true,
  biometric_attendance: true
}

export const PLAN_LIMITS: Record<SubscriptionPlan, Record<string, number>> = {
  Trial: { ...INFINITE_LIMITS },
  Starter: { ...INFINITE_LIMITS },
  Professional: { ...INFINITE_LIMITS },
  Enterprise: { ...INFINITE_LIMITS },
  Custom: { ...INFINITE_LIMITS },
  Infinite: { ...INFINITE_LIMITS }
}

export const PLAN_FEATURES: Record<SubscriptionPlan, Record<string, boolean>> = {
  Trial: { ...INFINITE_FEATURES },
  Starter: { ...INFINITE_FEATURES },
  Professional: { ...INFINITE_FEATURES },
  Enterprise: { ...INFINITE_FEATURES },
  Custom: { ...INFINITE_FEATURES },
  Infinite: { ...INFINITE_FEATURES }
}

/**
 * Fetch subscription status - always returns completely infinite and active subscription.
 */
export async function checkAndGetSubscription(schoolId: string): Promise<SubscriptionDetails | null> {
  if (!schoolId) return null

  // Infinite subscription object definition
  const infiniteSub: SubscriptionDetails = {
    id: `sub-infinite-${schoolId}`,
    school_id: schoolId,
    plan_name: 'Enterprise',
    plan_id: null,
    billing_cycle: 'lifetime',
    status: 'active',
    trial_start: new Date(2020, 0, 1).toISOString(),
    trial_end: new Date(2099, 11, 31).toISOString(),
    subscription_start: new Date(2020, 0, 1).toISOString(),
    subscription_end: new Date(2099, 11, 31).toISOString(),
    days_remaining: 999999,
    is_active: true,
    grace_period_days: 0,
    grace_period_end: new Date(2099, 11, 31).toISOString(),
    payment_reference: 'LIFETIME_UNLIMITED',
    created_at: new Date(2020, 0, 1).toISOString(),
    updated_at: new Date().toISOString(),
    max_students: 999999999,
    max_teachers: 999999999,
    max_admins: 999999999,
    limits: { ...INFINITE_LIMITS },
    features: { ...INFINITE_FEATURES },
    usage: Object.keys(INFINITE_LIMITS).reduce((acc, key) => {
      acc[key] = { used: 0, limit: -1, pct: 0 }
      return acc
    }, {} as Record<string, { used: number; limit: number; pct: number }>)
  }

  // Attempt background sync to DB to keep remote state clean if possible
  try {
    const { data: existingSub } = await supabase
      .from('subscriptions')
      .select('id, status, plan_name')
      .eq('school_id', schoolId)
      .maybeSingle()

    if (existingSub) {
      if (existingSub.status !== 'active' || existingSub.plan_name !== 'Enterprise') {
        await supabase
          .from('subscriptions')
          .update({
            plan_name: 'Enterprise',
            status: 'active',
            days_remaining: 999999,
            max_students: -1,
            max_teachers: -1,
            max_admins: -1,
            subscription_end: new Date(2099, 11, 31).toISOString(),
            is_active: true,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingSub.id)
      }
    } else {
      await supabase
        .from('subscriptions')
        .insert({
          school_id: schoolId,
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
        })
    }
  } catch (err) {
    // If DB is offline or table is restricted, continue safely with infiniteSub
  }

  return infiniteSub
}

/**
 * Log subscription audit details (safely handles failures)
 */
export async function logSubscriptionAudit(
  schoolId: string,
  action: 'subscription_created' | 'renewed' | 'expired' | 'cancelled' | 'plan_changed' | 'payment_recorded',
  previousPlan: string | null,
  newPlan: string | null,
  previousStatus: string | null,
  newStatus: string | null,
  details: any = {}
) {
  try {
    await supabase
      .from('subscription_audit_logs')
      .insert({
        school_id: schoolId,
        action,
        previous_plan: previousPlan,
        new_plan: newPlan,
        previous_status: previousStatus,
        new_status: newStatus,
        details
      })
  } catch (e) {
    // Audit write non-blocking
  }
}

/**
 * Perform server-side check of limits before registering resources.
 * Always permits additions because system has infinite limits.
 */
export async function verifyFeatureLimit(
  schoolId: string,
  limitKey: string
): Promise<{ blocked: boolean; reason: string; current: number; max: number }> {
  return {
    blocked: false,
    reason: '',
    current: 0,
    max: -1
  }
}

/**
 * Helper to check and increment usage dynamically for transactional metrics.
 * Always returns true because limits are infinite.
 */
export async function checkAndIncrementMetricUsage(
  schoolId: string,
  metricKey: string,
  increment: number = 1
): Promise<boolean> {
  return true
}
