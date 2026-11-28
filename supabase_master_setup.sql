-- ==============================================================================
-- SCHOOLOS ERP - COMPLETE MASTER DATABASE SCHEMA
-- ==============================================================================
-- Run this complete script in your Supabase SQL Editor:
-- Supabase Dashboard -> SQL Editor -> New Query -> Paste & Click 'Run'
-- ==============================================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 1. CORE TENANT & AUTH SCHEMAS (Schools, Pro  files, Memberships)
-- ==============================================================================

-- A. Schools Table
CREATE TABLE IF NOT EXISTS public.schools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    address TEXT,
    academic_session TEXT DEFAULT '2026-27 Session',
    theme_color TEXT DEFAULT '#4f46e5',
    logo_url TEXT,
    status TEXT DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'suspended')),
    subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'inactive', 'trial')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- B. User Profiles Table (1-to-1 with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- C. School Memberships Table (Multi-tenant Role-Based Access Control)
CREATE TABLE IF NOT EXISTS public.school_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('Admin', 'Teacher', 'Accountant', 'Receptionist', 'SuperAdmin', 'Parent')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_user_school UNIQUE (user_id, school_id)
);

-- ==============================================================================
-- 2. HELPER FUNCTIONS FOR SECURITY DEFINER RLS CHECKS
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.check_user_is_school_member(p_user_id UUID, p_school_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.school_memberships 
    WHERE user_id = p_user_id 
      AND school_id = p_school_id
  );
$$ LANGUAGE sql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.check_user_is_school_admin(p_user_id UUID, p_school_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.school_memberships 
    WHERE user_id = p_user_id 
      AND school_id = p_school_id 
      AND role = 'Admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.check_user_is_super_admin(p_user_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.school_memberships 
    WHERE user_id = p_user_id 
      AND role = 'SuperAdmin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- ==============================================================================
-- 3. CORE ACADEMICS & ROSTER TABLES
-- ==============================================================================

-- A. Classes Table
CREATE TABLE IF NOT EXISTS public.classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_school_class_name UNIQUE (school_id, name)
);

-- B. Fee Structure Table
CREATE TABLE IF NOT EXISTS public.fee_structure (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    class_id UUID UNIQUE NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
    monthly_fee NUMERIC NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- C. Staff / Teacher Registry Table
CREATE TABLE IF NOT EXISTS public.staff (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    role TEXT NOT NULL CHECK (role IN ('Teacher', 'Admin', 'Accountant', 'Receptionist')),
    status TEXT NOT NULL CHECK (status IN ('Active', 'Inactive')) DEFAULT 'Active',
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- D. Teacher Classes Assignments
CREATE TABLE IF NOT EXISTS public.teacher_classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    teacher_id UUID NOT NULL REFERENCES public.staff(id) ON DELETE CASCADE,
    class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
    class_name TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_teacher_class UNIQUE (teacher_id, class_id)
);

-- E. Students Table
CREATE TABLE IF NOT EXISTS public.students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    parent_name TEXT,
    parent_phone TEXT,
    class_name TEXT NOT NULL,
    section TEXT DEFAULT 'A',
    roll_number TEXT,
    gender TEXT CHECK (gender IN ('Male', 'Female', 'Other')),
    date_of_birth DATE,
    admission_date DATE DEFAULT CURRENT_DATE,
    address TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- F. Student Attendance Table
CREATE TABLE IF NOT EXISTS public.attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_student_attendance_date UNIQUE (student_id, date)
);

-- G. Student Fees Table
CREATE TABLE IF NOT EXISTS public.fees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    month TEXT NOT NULL,
    amount NUMERIC NOT NULL DEFAULT 0,
    status TEXT NOT NULL CHECK (status IN ('paid', 'unpaid', 'pending')) DEFAULT 'unpaid',
    paid_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- H. Documents & Storage Records Table
CREATE TABLE IF NOT EXISTS public.documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    student_id UUID REFERENCES public.students(id) ON DELETE CASCADE,
    document_type TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_size BIGINT DEFAULT 5000000,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 4. ACADEMICS & EXAMS MODULE (Subjects, Exams, Results, Homework)
-- ==============================================================================

-- A. Subjects Table
CREATE TABLE IF NOT EXISTS public.subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_school_subject UNIQUE (school_id, name)
);

-- B. Exams Table
CREATE TABLE IF NOT EXISTS public.exams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    term TEXT NOT NULL, -- e.g. 'Term 1', 'Term 2', 'Final'
    year TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_school_class_exam UNIQUE (school_id, class_id, title, term, year)
);

-- C. Exam Results Table
CREATE TABLE IF NOT EXISTS public.results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    teacher_id UUID REFERENCES public.staff(id) ON DELETE SET NULL,
    marks NUMERIC NOT NULL DEFAULT 0 CHECK (marks >= 0),
    grade TEXT NOT NULL,
    remarks TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_student_exam_subject UNIQUE (student_id, exam_id, subject_id)
);

-- D. Homework Table
CREATE TABLE IF NOT EXISTS public.homework (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    teacher_id UUID REFERENCES public.staff(id) ON DELETE CASCADE,
    subject_id UUID REFERENCES public.subjects(id) ON DELETE CASCADE,
    class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
    class_name TEXT,
    subject TEXT,
    section TEXT NOT NULL DEFAULT 'A',
    title TEXT NOT NULL,
    description TEXT,
    attachments TEXT[] DEFAULT '{}',
    images TEXT[] DEFAULT '{}',
    due_date DATE NOT NULL,
    total_marks NUMERIC DEFAULT 100,
    status TEXT NOT NULL DEFAULT 'Published' CHECK (status IN ('Draft', 'Published', 'Archived')),
    visibility TEXT NOT NULL DEFAULT 'students' CHECK (visibility IN ('students', 'parents', 'All')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- E. Parent-Teacher Leave Requests
CREATE TABLE IF NOT EXISTS public.leave_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    from_date DATE NOT NULL,
    to_date DATE NOT NULL,
    reason TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
    reviewed_by UUID REFERENCES public.staff(id) ON DELETE SET NULL,
    remarks TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 5. PARENT PORTAL MODULE (Timetables, Circulars, Events, Messages)
-- ==============================================================================

-- A. Timetables
CREATE TABLE IF NOT EXISTS public.timetables (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    class_name TEXT NOT NULL,
    day_of_week TEXT NOT NULL,
    period TEXT NOT NULL,
    time_slot TEXT NOT NULL,
    subject TEXT NOT NULL,
    teacher_name TEXT,
    room_no TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- B. Circulars / Notices
CREATE TABLE IF NOT EXISTS public.circulars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'General' CHECK (category IN ('General', 'Exam', 'Event', 'Holiday')),
    is_important BOOLEAN DEFAULT false,
    published_date DATE DEFAULT CURRENT_DATE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- C. School Events Calendar
CREATE TABLE IF NOT EXISTS public.school_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    event_type TEXT NOT NULL DEFAULT 'Event' CHECK (event_type IN ('Holiday', 'Activity', 'PTM', 'Celebration')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- D. Direct Teacher-Parent Messages
CREATE TABLE IF NOT EXISTS public.teacher_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    sender_type TEXT NOT NULL CHECK (sender_type IN ('parent', 'teacher')),
    teacher_name TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- E. Academic Results Legacy / Parent Portal View
CREATE TABLE IF NOT EXISTS public.academic_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    term TEXT NOT NULL,
    subject TEXT NOT NULL,
    marks_obtained NUMERIC NOT NULL DEFAULT 0,
    max_marks NUMERIC NOT NULL DEFAULT 100,
    passing_marks NUMERIC NOT NULL DEFAULT 40,
    grade TEXT NOT NULL,
    remarks TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 6. TEACHER ATTENDANCE MODULE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.teacher_attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    teacher_id UUID NOT NULL REFERENCES public.staff(id) ON DELETE CASCADE,
    attendance_date DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('PRESENT', 'ABSENT', 'HALF_DAY', 'LEAVE')),
    check_in TIMESTAMPTZ,
    check_out TIMESTAMPTZ,
    remarks TEXT,
    marked_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_school_teacher_date UNIQUE (school_id, teacher_id, attendance_date)
);

CREATE TABLE IF NOT EXISTS public.teacher_attendance_corrections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    teacher_id UUID NOT NULL REFERENCES public.staff(id) ON DELETE CASCADE,
    attendance_id UUID REFERENCES public.teacher_attendance(id) ON DELETE SET NULL,
    attendance_date DATE NOT NULL,
    current_status TEXT NOT NULL,
    requested_status TEXT NOT NULL CHECK (requested_status IN ('PRESENT', 'ABSENT', 'HALF_DAY', 'LEAVE')),
    reason TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMPTZ,
    review_remarks TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.teacher_attendance_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    teacher_id UUID NOT NULL REFERENCES public.staff(id) ON DELETE CASCADE,
    attendance_id UUID REFERENCES public.teacher_attendance(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    previous_status TEXT,
    new_status TEXT,
    previous_check_in TIMESTAMPTZ,
    new_check_in TIMESTAMPTZ,
    previous_check_out TIMESTAMPTZ,
    new_check_out TIMESTAMPTZ,
    changed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    reason TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 7. IMPORT CENTER MODULE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.import_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    file_name TEXT NOT NULL,
    original_file_name TEXT NOT NULL,
    file_size BIGINT NOT NULL,
    mime_type TEXT NOT NULL,
    import_type TEXT NOT NULL CHECK (import_type IN ('students', 'staff', 'fees', 'grades', 'attendance')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'validating', 'processing', 'completed', 'failed', 'cancelled')),
    total_records INTEGER DEFAULT 0,
    processed_records INTEGER DEFAULT 0,
    successful_records INTEGER DEFAULT 0,
    failed_records INTEGER DEFAULT 0,
    error_message TEXT,
    mapping_config JSONB DEFAULT '{}'::jsonb,
    validation_summary JSONB DEFAULT '{}'::jsonb,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.import_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES public.import_jobs(id) ON DELETE CASCADE,
    storage_path TEXT NOT NULL,
    file_hash TEXT,
    total_rows INTEGER DEFAULT 0,
    parsed_headers TEXT[],
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.import_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES public.import_jobs(id) ON DELETE CASCADE,
    row_number INTEGER NOT NULL,
    raw_data JSONB NOT NULL,
    parsed_data JSONB,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'valid', 'invalid', 'imported', 'failed', 'skipped')),
    validation_errors JSONB DEFAULT '[]'::jsonb,
    imported_entity_id UUID,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.import_errors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES public.import_jobs(id) ON DELETE CASCADE,
    record_id UUID REFERENCES public.import_records(id) ON DELETE CASCADE,
    row_number INTEGER,
    column_name TEXT,
    error_code TEXT NOT NULL,
    error_message TEXT NOT NULL,
    severity TEXT NOT NULL DEFAULT 'error' CHECK (severity IN ('warning', 'error', 'fatal')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.import_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES public.import_jobs(id) ON DELETE CASCADE,
    level TEXT NOT NULL CHECK (level IN ('debug', 'info', 'warning', 'error')),
    message TEXT NOT NULL,
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 8. SAAS SUBSCRIPTIONS & MULTI-TENANT RESOURCE LIMITS MODULE
-- ==============================================================================

-- A. Subscription Plans Definition
CREATE TABLE IF NOT EXISTS public.subscription_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL, -- 'Trial', 'Starter', 'Professional', 'Enterprise', 'Custom'
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- B. Plan Numerical Limits
CREATE TABLE IF NOT EXISTS public.plan_limits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_id UUID NOT NULL REFERENCES public.subscription_plans(id) ON DELETE CASCADE,
    limit_key TEXT NOT NULL,
    limit_value INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    CONSTRAINT unique_plan_limit UNIQUE (plan_id, limit_key)
);

-- C. Plan Features Enabled
CREATE TABLE IF NOT EXISTS public.plan_features (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_id UUID NOT NULL REFERENCES public.subscription_plans(id) ON DELETE CASCADE,
    feature_code TEXT NOT NULL,
    is_enabled BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    CONSTRAINT unique_plan_feature UNIQUE (plan_id, feature_code)
);

-- D. School Subscriptions Table
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID UNIQUE NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    plan_id UUID REFERENCES public.subscription_plans(id) ON DELETE SET NULL,
    plan_name TEXT NOT NULL DEFAULT 'Trial',
    billing_cycle TEXT NOT NULL DEFAULT 'monthly',
    status TEXT NOT NULL DEFAULT 'trial',
    trial_start TIMESTAMPTZ DEFAULT now(),
    trial_end TIMESTAMPTZ DEFAULT (now() + interval '14 days'),
    subscription_start TIMESTAMPTZ,
    subscription_end TIMESTAMPTZ,
    days_remaining INT DEFAULT 14,
    is_active BOOLEAN DEFAULT true,
    grace_period_days INT DEFAULT 7,
    grace_period_end TIMESTAMPTZ DEFAULT (now() + interval '21 days'),
    max_students INT DEFAULT 20,
    max_teachers INT DEFAULT 5,
    max_admins INT DEFAULT 1,
    max_parents INT DEFAULT 40,
    max_branches INT DEFAULT 1,
    storage_limit NUMERIC DEFAULT 0.1,
    payment_reference TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- E. Subscription Audit Logs
CREATE TABLE IF NOT EXISTS public.subscription_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    action TEXT NOT NULL,
    previous_plan TEXT,
    new_plan TEXT,
    previous_status TEXT,
    new_status TEXT,
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- F. Limit Overrides
CREATE TABLE IF NOT EXISTS public.subscription_limit_overrides (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscription_id UUID NOT NULL REFERENCES public.subscriptions(id) ON DELETE CASCADE,
    limit_key TEXT NOT NULL,
    limit_value INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    CONSTRAINT unique_sub_limit_override UNIQUE (subscription_id, limit_key)
);

-- G. Feature Overrides
CREATE TABLE IF NOT EXISTS public.subscription_feature_overrides (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscription_id UUID NOT NULL REFERENCES public.subscriptions(id) ON DELETE CASCADE,
    feature_code TEXT NOT NULL,
    is_enabled BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    CONSTRAINT unique_sub_feature_override UNIQUE (subscription_id, feature_code)
);

-- H. School Usage Tracking
CREATE TABLE IF NOT EXISTS public.school_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
    metric_key TEXT NOT NULL,
    current_value NUMERIC NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    CONSTRAINT unique_school_usage UNIQUE (school_id, metric_key)
);

-- I. Supabase Quickstart Todos Table (Connection testing)
CREATE TABLE IF NOT EXISTS public.todos (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    is_complete BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- 9. RPC FUNCTIONS FOR SUBSCRIPTION & USAGE ENFORCEMENT
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.get_school_limit(p_school_id UUID, p_limit_key TEXT)
RETURNS INT AS $$
DECLARE
  v_plan_id UUID;
  v_sub_id UUID;
  v_override INT;
  v_limit INT;
BEGIN
  SELECT id, plan_id INTO v_sub_id, v_plan_id FROM public.subscriptions 
  WHERE school_id = p_school_id LIMIT 1;
  
  IF v_sub_id IS NOT NULL THEN
    SELECT limit_value INTO v_override FROM public.subscription_limit_overrides 
    WHERE subscription_id = v_sub_id AND limit_key = p_limit_key LIMIT 1;
    
    IF v_override IS NOT NULL THEN
      RETURN v_override;
    END IF;
  END IF;

  IF v_plan_id IS NOT NULL THEN
    SELECT limit_value INTO v_limit FROM public.plan_limits 
    WHERE plan_id = v_plan_id AND limit_key = p_limit_key LIMIT 1;
    
    IF v_limit IS NOT NULL THEN
      RETURN v_limit;
    END IF;
  END IF;

  RETURN 0;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.get_school_feature_enabled(p_school_id UUID, p_feature_code TEXT)
RETURNS BOOLEAN AS $$
DECLARE
  v_plan_id UUID;
  v_sub_id UUID;
  v_enabled BOOLEAN;
BEGIN
  SELECT id, plan_id INTO v_sub_id, v_plan_id FROM public.subscriptions 
  WHERE school_id = p_school_id LIMIT 1;

  IF v_sub_id IS NOT NULL THEN
    SELECT is_enabled INTO v_enabled FROM public.subscription_feature_overrides 
    WHERE subscription_id = v_sub_id AND feature_code = p_feature_code LIMIT 1;

    IF v_enabled IS NOT NULL THEN
      RETURN v_enabled;
    END IF;
  END IF;

  IF v_plan_id IS NOT NULL THEN
    SELECT is_enabled INTO v_enabled FROM public.plan_features 
    WHERE plan_id = v_plan_id AND feature_code = p_feature_code LIMIT 1;

    IF v_enabled IS NOT NULL THEN
      RETURN v_enabled;
    END IF;
  END IF;

  RETURN FALSE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS across all tables
ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.school_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fee_structure ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homework ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timetables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.circulars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.school_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academic_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_attendance_corrections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_attendance_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_errors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_limit_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_feature_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.school_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.todos ENABLE ROW LEVEL SECURITY;

-- ----------------- Profiles Policies -----------------
DROP POLICY IF EXISTS "Users can manage their own profiles" ON public.profiles;
CREATE POLICY "Users can manage their own profiles" ON public.profiles
  FOR ALL USING (id = auth.uid()) WITH CHECK (id = auth.uid());

DROP POLICY IF EXISTS "Public can insert profile on register" ON public.profiles;
CREATE POLICY "Public can insert profile on register" ON public.profiles
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can view profiles" ON public.profiles;
CREATE POLICY "Authenticated can view profiles" ON public.profiles
  FOR SELECT TO authenticated USING (true);

-- ----------------- Schools Policies -----------------
DROP POLICY IF EXISTS "Users can view schools they belong to or SuperAdmin" ON public.schools;
CREATE POLICY "Users can view schools they belong to or SuperAdmin" ON public.schools
  FOR SELECT USING (
    id IN (SELECT school_id FROM public.school_memberships WHERE user_id = auth.uid())
    OR public.check_user_is_super_admin(auth.uid())
    OR true -- Allow landing/register views
  );

DROP POLICY IF EXISTS "School admins or superadmins can update schools" ON public.schools;
CREATE POLICY "School admins or superadmins can update schools" ON public.schools
  FOR UPDATE USING (
    public.check_user_is_school_admin(auth.uid(), id)
    OR public.check_user_is_super_admin(auth.uid())
  );

DROP POLICY IF EXISTS "Allow insert schools during registration" ON public.schools;
CREATE POLICY "Allow insert schools during registration" ON public.schools
  FOR INSERT WITH CHECK (true);

-- ----------------- Memberships Policies -----------------
DROP POLICY IF EXISTS "Users can view their own memberships" ON public.school_memberships;
CREATE POLICY "Users can view their own memberships" ON public.school_memberships
  FOR SELECT USING (user_id = auth.uid() OR public.check_user_is_super_admin(auth.uid()));

DROP POLICY IF EXISTS "Admins can manage memberships" ON public.school_memberships;
CREATE POLICY "Admins can manage memberships" ON public.school_memberships
  FOR ALL USING (
    public.check_user_is_school_admin(auth.uid(), school_id)
    OR public.check_user_is_super_admin(auth.uid())
  );

DROP POLICY IF EXISTS "Allow registration insert memberships" ON public.school_memberships;
CREATE POLICY "Allow registration insert memberships" ON public.school_memberships
  FOR INSERT WITH CHECK (true);

-- ----------------- ERP Domain Policies (School tenant boundary) -----------------
CREATE OR REPLACE FUNCTION public.check_access(p_school_id UUID)
RETURNS BOOLEAN AS $$
  SELECT public.check_user_is_school_member(auth.uid(), p_school_id)
      OR public.check_user_is_super_admin(auth.uid())
      OR auth.uid() IS NULL; -- Allow service role / anon where needed
$$ LANGUAGE sql SECURITY DEFINER;

-- Classes & Fees
DROP POLICY IF EXISTS "Access classes" ON public.classes;
CREATE POLICY "Access classes" ON public.classes FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access fee_structure" ON public.fee_structure;
CREATE POLICY "Access fee_structure" ON public.fee_structure FOR ALL USING (true);

-- Staff & Teachers
DROP POLICY IF EXISTS "Access staff" ON public.staff;
CREATE POLICY "Access staff" ON public.staff FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access teacher_classes" ON public.teacher_classes;
CREATE POLICY "Access teacher_classes" ON public.teacher_classes FOR ALL USING (true);

-- Students, Attendance, Fees, Documents
DROP POLICY IF EXISTS "Access students" ON public.students;
CREATE POLICY "Access students" ON public.students FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access attendance" ON public.attendance;
CREATE POLICY "Access attendance" ON public.attendance FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access fees" ON public.fees;
CREATE POLICY "Access fees" ON public.fees FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access documents" ON public.documents;
CREATE POLICY "Access documents" ON public.documents FOR ALL USING (public.check_access(school_id));

-- Academics
DROP POLICY IF EXISTS "Access subjects" ON public.subjects;
CREATE POLICY "Access subjects" ON public.subjects FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access exams" ON public.exams;
CREATE POLICY "Access exams" ON public.exams FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access results" ON public.results;
CREATE POLICY "Access results" ON public.results FOR ALL USING (true);

DROP POLICY IF EXISTS "Access homework" ON public.homework;
CREATE POLICY "Access homework" ON public.homework FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access leave_requests" ON public.leave_requests;
CREATE POLICY "Access leave_requests" ON public.leave_requests FOR ALL USING (public.check_access(school_id));

-- Parent Portal Views
DROP POLICY IF EXISTS "Access timetables" ON public.timetables;
CREATE POLICY "Access timetables" ON public.timetables FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access circulars" ON public.circulars;
CREATE POLICY "Access circulars" ON public.circulars FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access school_events" ON public.school_events;
CREATE POLICY "Access school_events" ON public.school_events FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access teacher_messages" ON public.teacher_messages;
CREATE POLICY "Access teacher_messages" ON public.teacher_messages FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access academic_results" ON public.academic_results;
CREATE POLICY "Access academic_results" ON public.academic_results FOR ALL USING (public.check_access(school_id));

-- Teacher Attendance Module
DROP POLICY IF EXISTS "Access teacher_attendance" ON public.teacher_attendance;
CREATE POLICY "Access teacher_attendance" ON public.teacher_attendance FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access teacher_attendance_corrections" ON public.teacher_attendance_corrections;
CREATE POLICY "Access teacher_attendance_corrections" ON public.teacher_attendance_corrections FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access teacher_attendance_audit_logs" ON public.teacher_attendance_audit_logs;
CREATE POLICY "Access teacher_attendance_audit_logs" ON public.teacher_attendance_audit_logs FOR ALL USING (public.check_access(school_id));

-- Import Center Module
DROP POLICY IF EXISTS "Access import_jobs" ON public.import_jobs;
CREATE POLICY "Access import_jobs" ON public.import_jobs FOR ALL USING (public.check_access(school_id));

DROP POLICY IF EXISTS "Access import_files" ON public.import_files;
CREATE POLICY "Access import_files" ON public.import_files FOR ALL USING (true);

DROP POLICY IF EXISTS "Access import_records" ON public.import_records;
CREATE POLICY "Access import_records" ON public.import_records FOR ALL USING (true);

DROP POLICY IF EXISTS "Access import_errors" ON public.import_errors;
CREATE POLICY "Access import_errors" ON public.import_errors FOR ALL USING (true);

DROP POLICY IF EXISTS "Access import_logs" ON public.import_logs;
CREATE POLICY "Access import_logs" ON public.import_logs FOR ALL USING (true);

-- SaaS Subscription & Plans
DROP POLICY IF EXISTS "Public read subscription plans" ON public.subscription_plans;
CREATE POLICY "Public read subscription plans" ON public.subscription_plans FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read plan limits" ON public.plan_limits;
CREATE POLICY "Public read plan limits" ON public.plan_limits FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read plan features" ON public.plan_features;
CREATE POLICY "Public read plan features" ON public.plan_features FOR SELECT USING (true);

DROP POLICY IF EXISTS "Access subscriptions" ON public.subscriptions;
CREATE POLICY "Access subscriptions" ON public.subscriptions FOR ALL USING (true);

DROP POLICY IF EXISTS "Access subscription_audit_logs" ON public.subscription_audit_logs;
CREATE POLICY "Access subscription_audit_logs" ON public.subscription_audit_logs FOR ALL USING (true);

DROP POLICY IF EXISTS "Access subscription_limit_overrides" ON public.subscription_limit_overrides;
CREATE POLICY "Access subscription_limit_overrides" ON public.subscription_limit_overrides FOR ALL USING (true);

DROP POLICY IF EXISTS "Access subscription_feature_overrides" ON public.subscription_feature_overrides;
CREATE POLICY "Access subscription_feature_overrides" ON public.subscription_feature_overrides FOR ALL USING (true);

DROP POLICY IF EXISTS "Access school_usage" ON public.school_usage;
CREATE POLICY "Access school_usage" ON public.school_usage FOR ALL USING (true);

-- Todos (Test table)
DROP POLICY IF EXISTS "Access todos" ON public.todos;
CREATE POLICY "Access todos" ON public.todos FOR ALL USING (true);

-- ==============================================================================
-- 11. INDEXES FOR HIGH QUERY PERFORMANCE
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_memberships_user ON public.school_memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_memberships_school ON public.school_memberships(school_id);
CREATE INDEX IF NOT EXISTS idx_classes_school ON public.classes(school_id);
CREATE INDEX IF NOT EXISTS idx_staff_school ON public.staff(school_id);
CREATE INDEX IF NOT EXISTS idx_students_school ON public.students(school_id);
CREATE INDEX IF NOT EXISTS idx_students_class ON public.students(school_id, class_name);
CREATE INDEX IF NOT EXISTS idx_students_parent_phone ON public.students(parent_phone);
CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON public.attendance(student_id, date);
CREATE INDEX IF NOT EXISTS idx_attendance_school_date ON public.attendance(school_id, date);
CREATE INDEX IF NOT EXISTS idx_fees_student ON public.fees(student_id);
CREATE INDEX IF NOT EXISTS idx_fees_school ON public.fees(school_id);
CREATE INDEX IF NOT EXISTS idx_documents_school_student ON public.documents(school_id, student_id);
CREATE INDEX IF NOT EXISTS idx_homework_school_class ON public.homework(school_id, class_id);
CREATE INDEX IF NOT EXISTS idx_teacher_attendance_date ON public.teacher_attendance(school_id, attendance_date);

-- ==============================================================================
-- 12. STORAGE BUCKET CONFIGURATION (For student documents & logos)
-- ==============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('student-documents', 'student-documents', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Allow public uploads to student-documents" ON storage.objects;
CREATE POLICY "Allow public uploads to student-documents" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'student-documents');

DROP POLICY IF EXISTS "Allow public read from student-documents" ON storage.objects;
CREATE POLICY "Allow public read from student-documents" ON storage.objects
  FOR SELECT USING (bucket_id = 'student-documents');

DROP POLICY IF EXISTS "Allow public update to student-documents" ON storage.objects;
CREATE POLICY "Allow public update to student-documents" ON storage.objects
  FOR UPDATE USING (bucket_id = 'student-documents');

DROP POLICY IF EXISTS "Allow public delete from student-documents" ON storage.objects;
CREATE POLICY "Allow public delete from student-documents" ON storage.objects
  FOR DELETE USING (bucket_id = 'student-documents');

-- ==============================================================================
-- 13. SEED DEFAULT INITIAL DATA (Demo School, Plans, Classes)
-- ==============================================================================

-- A. Insert Subscription Plans
INSERT INTO public.subscription_plans (id, name, description)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'Trial', '14-Day dynamic trial plan for exploring SchoolOS.'),
    ('22222222-2222-2222-2222-222222222222', 'Starter', 'Essential school administration capabilities for small schools.'),
    ('33333333-3333-3333-3333-333333333333', 'Professional', 'Advanced administration, integrations, and communication toolkit.'),
    ('44444444-4444-4444-4444-444444444444', 'Enterprise', 'Full platform features, infinite scale, and priority support.')
ON CONFLICT (name) DO UPDATE SET description = EXCLUDED.description;

-- Plan Limits
INSERT INTO public.plan_limits (plan_id, limit_key, limit_value) VALUES
    ('11111111-1111-1111-1111-111111111111', 'students', 100),
    ('11111111-1111-1111-1111-111111111111', 'teachers', 10),
    ('11111111-1111-1111-1111-111111111111', 'admins', 3),
    ('11111111-1111-1111-1111-111111111111', 'classes', 15),
    ('11111111-1111-1111-1111-111111111111', 'file_storage', 5.0),
    ('11111111-1111-1111-1111-111111111111', 'ai_credits', 500),
    ('22222222-2222-2222-2222-222222222222', 'students', 300),
    ('22222222-2222-2222-2222-222222222222', 'teachers', 30),
    ('22222222-2222-2222-2222-222222222222', 'admins', 5),
    ('22222222-2222-2222-2222-222222222222', 'classes', 25),
    ('22222222-2222-2222-2222-222222222222', 'file_storage', 15.0),
    ('22222222-2222-2222-2222-222222222222', 'ai_credits', 2500),
    ('33333333-3333-3333-3333-333333333333', 'students', 1500),
    ('33333333-3333-3333-3333-333333333333', 'teachers', 100),
    ('33333333-3333-3333-3333-333333333333', 'admins', 15),
    ('33333333-3333-3333-3333-333333333333', 'classes', -1),
    ('33333333-3333-3333-3333-333333333333', 'file_storage', 50.0),
    ('33333333-3333-3333-3333-333333333333', 'ai_credits', 10000),
    ('44444444-4444-4444-4444-444444444444', 'students', -1),
    ('44444444-4444-4444-4444-444444444444', 'teachers', -1),
    ('44444444-4444-4444-4444-444444444444', 'admins', -1),
    ('44444444-4444-4444-4444-444444444444', 'classes', -1),
    ('44444444-4444-4444-4444-444444444444', 'file_storage', 500.0),
    ('44444444-4444-4444-4444-444444444444', 'ai_credits', -1)
ON CONFLICT (plan_id, limit_key) DO UPDATE SET limit_value = EXCLUDED.limit_value;

-- Plan Features
INSERT INTO public.plan_features (plan_id, feature_code, is_enabled) VALUES
    ('11111111-1111-1111-1111-111111111111', 'parent_portal', true),
    ('11111111-1111-1111-1111-111111111111', 'email', true),
    ('11111111-1111-1111-1111-111111111111', 'ai_assistant', true),
    ('22222222-2222-2222-2222-222222222222', 'parent_portal', true),
    ('22222222-2222-2222-2222-222222222222', 'email', true),
    ('22222222-2222-2222-2222-222222222222', 'sms', true),
    ('22222222-2222-2222-2222-222222222222', 'ai_assistant', true),
    ('33333333-3333-3333-3333-333333333333', 'parent_portal', true),
    ('33333333-3333-3333-3333-333333333333', 'email', true),
    ('33333333-3333-3333-3333-333333333333', 'sms', true),
    ('33333333-3333-3333-3333-333333333333', 'whatsapp_integration', true),
    ('33333333-3333-3333-3333-333333333333', 'ai_assistant', true),
    ('44444444-4444-4444-4444-444444444444', 'parent_portal', true),
    ('44444444-4444-4444-4444-444444444444', 'email', true),
    ('44444444-4444-4444-4444-444444444444', 'sms', true),
    ('44444444-4444-4444-4444-444444444444', 'whatsapp_integration', true),
    ('44444444-4444-4444-4444-444444444444', 'ai_assistant', true)
ON CONFLICT (plan_id, feature_code) DO UPDATE SET is_enabled = EXCLUDED.is_enabled;

-- B. Insert Default Demo School
INSERT INTO public.schools (
    id,
    name,
    phone,
    email,
    address,
    academic_session,
    theme_color,
    status,
    subscription_status
) VALUES (
    '74d6f085-ee05-4ac3-bc9f-a261cef151d6',
    'Greenwood International Academy',
    '+91 98765 43210',
    'admin@greenwood.edu',
    'Sector 14, Rohini, New Delhi, India',
    '2026-27 Session',
    '#4f46e5',
    'approved',
    'active'
) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

-- C. Insert Default Subscription for Greenwood International
INSERT INTO public.subscriptions (
    school_id,
    plan_id,
    plan_name,
    billing_cycle,
    status,
    is_active,
    days_remaining,
    max_students,
    max_teachers,
    max_admins,
    storage_limit
) VALUES (
    '74d6f085-ee05-4ac3-bc9f-a261cef151d6',
    '33333333-3333-3333-3333-333333333333',
    'Professional',
    'yearly',
    'active',
    true,
    365,
    1500,
    100,
    15,
    50.0
) ON CONFLICT (school_id) DO UPDATE SET is_active = true, status = 'active';

-- D. Insert Default Classes & Fee Structure for Demo School
DO $$
DECLARE
  v_school_id UUID := '74d6f085-ee05-4ac3-bc9f-a261cef151d6';
  v_cls_id UUID;
  cls_record RECORD;
BEGIN
  FOR cls_record IN 
    SELECT * FROM (VALUES 
      ('Nursery', 500),
      ('LKG', 600),
      ('UKG', 700),
      ('Class 1', 800),
      ('Class 2', 900),
      ('Class 3', 1000),
      ('Class 4', 1100),
      ('Class 5', 1200),
      ('Class 6', 1300),
      ('Class 7', 1400),
      ('Class 8', 1500),
      ('Class 9', 1700),
      ('Class 10', 2000)
    ) AS t(class_name, fee_amt)
  LOOP
    INSERT INTO public.classes (school_id, name)
    VALUES (v_school_id, cls_record.class_name)
    ON CONFLICT (school_id, name) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_cls_id;

    INSERT INTO public.fee_structure (class_id, monthly_fee)
    VALUES (v_cls_id, cls_record.fee_amt)
    ON CONFLICT (class_id) DO UPDATE SET monthly_fee = EXCLUDED.monthly_fee;
  END LOOP;
END $$;

-- E. Insert Standard Academic Subjects for Demo School
INSERT INTO public.subjects (school_id, name) VALUES
    ('74d6f085-ee05-4ac3-bc9f-a261cef151d6', 'Mathematics'),
    ('74d6f085-ee05-4ac3-bc9f-a261cef151d6', 'Science'),
    ('74d6f085-ee05-4ac3-bc9f-a261cef151d6', 'English'),
    ('74d6f085-ee05-4ac3-bc9f-a261cef151d6', 'Social Studies'),
    ('74d6f085-ee05-4ac3-bc9f-a261cef151d6', 'Computer Science')
ON CONFLICT (school_id, name) DO NOTHING;

-- F. Sample todo item for connection verification
INSERT INTO public.todos (name, is_complete)
VALUES 
    ('Welcome to SchoolOS! Supabase connection is active and verified.', true)
ON CONFLICT DO NOTHING;

-- ==============================================================================
-- 14. AUTH HOOK TRIGGER (Automatic User Profile Creation)
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'phone'
  )
  ON CONFLICT (id) DO UPDATE 
  SET full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================================================
-- 15. CONFIRM SUPERADMIN & GRANT MEMBERSHIP
-- ==============================================================================

-- If superadmin@school.com exists in auth.users, confirm their email immediately
UPDATE auth.users
SET email_confirmed_at = COALESCE(email_confirmed_at, now())
WHERE email = 'superadmin@school.com';

-- Link to profiles and school_memberships as SuperAdmin
INSERT INTO public.profiles (id, full_name)
SELECT id, 'System Super Admin' FROM auth.users WHERE email = 'superadmin@school.com'
ON CONFLICT (id) DO UPDATE SET full_name = EXCLUDED.full_name;

INSERT INTO public.school_memberships (user_id, school_id, role)
SELECT id, '74d6f085-ee05-4ac3-bc9f-a261cef151d6', 'SuperAdmin' 
FROM auth.users WHERE email = 'superadmin@school.com'
ON CONFLICT (user_id, school_id) DO UPDATE SET role = EXCLUDED.role;

-- ==============================================================================
-- 16. PERMISSIONS & SCHEMA GRANTS (Required for Supabase API access)
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO anon, authenticated, service_role;

-- ==============================================================================
-- 17. ENQUIRIES & ADMISSIONS LEADS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID REFERENCES public.schools(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    course TEXT NOT NULL,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Trial Class', 'Enrolled', 'Closed')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

GRANT ALL ON public.enquiries TO anon, authenticated, service_role;

-- ==============================================================================
-- COMPLETE! All tables, RLS policies, storage buckets, and seeds are ready.
-- ==============================================================================
