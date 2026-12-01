'use client'

import React, { useState, useEffect, FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { RiseAcademyLogo } from '@/components/ui/RiseAcademyLogo'
import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Phone,
  GraduationCap,
  Award,
  Sparkles,
  ShieldCheck,
  MapPin,
  MessageSquare,
  X,
  HelpCircle
} from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()

  // Form Fields
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  // Validation & Error States
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [generalError, setGeneralError] = useState('')
  const [shouldShake, setShouldShake] = useState(false)
  const [successRing, setSuccessRing] = useState(false)

  // Rate Limiting (Brute-force Protection)
  const [failedAttempts, setFailedAttempts] = useState(0)
  const [lockoutTime, setLockoutTime] = useState<number | null>(null)
  const [secondsRemaining, setSecondsRemaining] = useState(0)

  // Forgot Password Modal State
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotLoading, setForgotLoading] = useState(false)
  const [forgotSuccess, setForgotSuccess] = useState('')
  const [forgotError, setForgotError] = useState('')

  // Check if session already exists on mount
  useEffect(() => {
    async function checkSession() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          router.replace('/dashboard')
        }
      } catch (e) {
        // Continue to login
      }
    }
    void checkSession()
  }, [router])

  // Handle countdown for lockout
  useEffect(() => {
    if (!lockoutTime) return

    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((lockoutTime - Date.now()) / 1000))
      setSecondsRemaining(remaining)
      if (remaining === 0) {
        setLockoutTime(null)
        setFailedAttempts(0)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [lockoutTime])

  // Email Validation
  const validateEmail = (val: string) => {
    setEmail(val)
    const trimmed = val.trim()
    if (!trimmed) {
      setEmailError('Email address is required')
      return false
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!regex.test(trimmed)) {
      setEmailError('Please enter a valid email address')
      return false
    }
    setEmailError('')
    return true
  }

  // Password Validation
  const validatePassword = (val: string) => {
    setPassword(val)
    if (!val) {
      setPasswordError('Password is required')
      return false
    }
    if (val.length < 6) {
      setPasswordError('Password must be at least 6 characters long')
      return false
    }
    setPasswordError('')
    return true
  }

  // Handle Sign In Submission
  async function handleLogin(e: FormEvent) {
    e.preventDefault()

    // Check Lockout
    if (lockoutTime && Date.now() < lockoutTime) {
      setShouldShake(true)
      setTimeout(() => setShouldShake(false), 500)
      return
    }

    // Run Validations
    const isEmailValid = validateEmail(email)
    const isPasswordValid = validatePassword(password)
    if (!isEmailValid || !isPasswordValid) {
      setShouldShake(true)
      setTimeout(() => setShouldShake(false), 500)
      return
    }

    setLoading(true)
    setGeneralError('')

    try {
      if (!isSupabaseConfigured) {
        setGeneralError('Authentication service is not configured. Please verify your environment settings.')
        setLoading(false)
        setShouldShake(true)
        setTimeout(() => setShouldShake(false), 500)
        return
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      })

      if (error) {
        const nextAttempts = failedAttempts + 1
        setFailedAttempts(nextAttempts)

        if (nextAttempts >= 5) {
          const blockUntil = Date.now() + 30 * 1000
          setLockoutTime(blockUntil)
          setSecondsRemaining(30)
          setGeneralError('Too many failed attempts. Access temporarily locked for 30 seconds.')
        } else {
          setGeneralError(
            error.message === 'Invalid login credentials'
              ? 'Invalid email or password. Please verify your credentials and try again.'
              : error.message || 'Unable to sign in. Please verify your credentials.'
          )
        }

        setLoading(false)
        setShouldShake(true)
        setTimeout(() => setShouldShake(false), 500)
        return
      }

      if (data?.user) {
        setSuccessRing(true)
        setTimeout(() => {
          router.push('/dashboard')
        }, 700)
      }
    } catch (e: any) {
      console.error('Login error:', e)
      const isFetchError = e?.message?.includes('Failed to fetch') || e?.name === 'TypeError'
      setGeneralError(
        isFetchError
          ? 'Network error: Unable to connect to the authentication server. Please check your internet connection.'
          : (e?.message || 'An unexpected error occurred during sign in.')
      )
      setLoading(false)
      setShouldShake(true)
      setTimeout(() => setShouldShake(false), 500)
    }
  }

  // Handle Forgot Password Submission
  async function handleForgotPassword(e: FormEvent) {
    e.preventDefault()
    setForgotError('')
    setForgotSuccess('')

    const trimmed = forgotEmail.trim()
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!trimmed || !regex.test(trimmed)) {
      setForgotError('Please enter a valid email address.')
      return
    }

    setForgotLoading(true)
    try {
      const redirectUrl = typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined
      const { error } = await supabase.auth.resetPasswordForEmail(trimmed, {
        redirectTo: redirectUrl
      })

      if (error) {
        setForgotError(error.message || 'Unable to process password reset request.')
      } else {
        setForgotSuccess(
          'Password reset instructions have been sent to your email address. Please check your inbox and spam folder.'
        )
      }
    } catch (err: any) {
      setForgotError(err?.message || 'An unexpected error occurred. Please try again.')
    } finally {
      setForgotLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0F1F] flex font-sans antialiased text-slate-850">
      
      {/* ========================================================
          LEFT PANEL — Rise Academy Welcome & Institutional Identity
          ======================================================== */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-5/12 bg-[#0A0F1F] border-r border-white/[0.08] flex-col justify-between p-10 xl:p-14 relative overflow-hidden select-none">
        
        {/* Subtle Decorative Geometry & Warm Gold Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(#252a38_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#c89d47]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#c89d47]/8 rounded-full blur-3xl pointer-events-none" />

        {/* 1. Header: Logo & Branding */}
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3.5 group">
            <RiseAcademyLogo size={46} showText={false} />
            <div className="flex flex-col">
              <span className="text-xl xl:text-2xl font-semibold font-serif text-[#f7f4ed] tracking-tight leading-none group-hover:text-[#e4c57e] transition-colors">
                Rise Academy
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-widest text-[#c89d47] mt-1">
                {ACADEMY_PLACEHOLDERS.tagline}
              </span>
            </div>
          </Link>
        </div>

        {/* 2. Hero Content: Headline, Welcome & Genuine Trust Highlights */}
        <div className="relative z-10 my-auto py-8 space-y-7 max-w-lg">
          
          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13192B] border border-white/[0.08] text-[#e4c57e] text-xs font-medium shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#c89d47] shrink-0" />
            <span>Speak with Confidence. Rise with Excellence.</span>
          </div>

          {/* Academic Headline */}
          <div className="space-y-3">
            <h1 className="font-serif text-3xl xl:text-5xl font-semibold text-[#f7f4ed] tracking-tight leading-tight">
              Your Journey to Excellence Starts Here
            </h1>
            <p className="text-sm xl:text-base text-stone-300 leading-relaxed font-normal">
              Access your learning journey, stay connected with your academy, and keep track of your academic progress.
            </p>
          </div>

          {/* Institutional Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            
            <div className="p-4 rounded-xl bg-[#13192B] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-[#e4c57e]">
                <GraduationCap className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-300">Leadership</span>
              </div>
              <p className="text-xs font-medium text-stone-300 leading-snug">
                Under the mentorship of Ravil Sir (DU Alumnus, 8.5 IELTS)
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#13192B] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400">
                <Award className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-300">Rating</span>
              </div>
              <p className="text-xs font-medium text-stone-300 leading-snug">
                4.9 ★ Rating on Google ({ACADEMY_PLACEHOLDERS.googleRating.reviewCount} documented reviews)
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#13192B] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-[#c89d47]">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-300">Curriculum</span>
              </div>
              <p className="text-xs font-medium text-stone-300 leading-snug">
                CBSE, ICSE, Board Foundations &amp; Spoken English
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#13192B] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-[#e4c57e]">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-300">Campus</span>
              </div>
              <p className="text-xs font-medium text-stone-300 leading-snug">
                Sector 110, New Palam Vihar, Gurugram
              </p>
            </div>

          </div>

        </div>

        {/* 3. Footer: Contact & Integrity */}
        <div className="relative z-10 pt-6 border-t border-[#222633] flex items-center justify-between text-xs text-stone-400 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Official Institutional Portal</span>
          </div>
          <span className="font-mono text-[11px] text-stone-400">{ACADEMY_PLACEHOLDERS.phoneFormatted}</span>
        </div>

      </div>

      {/* ========================================================
          RIGHT PANEL — Clean White Login Area
          ======================================================== */}
      <div className="w-full lg:w-1/2 xl:w-7/12 bg-white flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-16 min-h-screen">
        
        {/* Top Bar: Mobile Brand Header & Back to Web Link */}
        <div className="flex items-center justify-between w-full">
          {/* Visible on Mobile & Tablet */}
          <div className="flex items-center gap-3 lg:hidden">
            <RiseAcademyLogo size={36} showText={false} />
            <div className="flex flex-col">
              <span className="text-base font-black font-serif text-[#0b152d] leading-none">Rise Academy</span>
              <span className="text-[9px] uppercase font-bold tracking-wider text-orange-600 mt-0.5">Gurugram</span>
            </div>
          </div>

          {/* Back to Website Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0b152d] py-2 px-3.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/60 hover:bg-slate-100 transition ml-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Website</span>
          </Link>
        </div>

        {/* Main Login Form Container */}
        <div className="max-w-md w-full mx-auto my-auto py-8">
          <div className={`space-y-6 ${shouldShake ? 'animate-shake' : ''}`}>
            
            {/* Header Titles */}
            <div className="space-y-1.5 text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b152d] tracking-tight">
                Welcome Back
              </h2>
              <p className="text-sm text-slate-600 font-normal">
                Sign in to access your Rise Academy portal.
              </p>
            </div>

            {/* General Error Banner */}
            {generalError && (
              <div
                role="alert"
                className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-3.5 text-xs font-medium flex items-start gap-2.5 animate-fadeIn"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="leading-relaxed">{generalError}</div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4" noValidate>
              
              {/* Email Address Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="portal-email"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="portal-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    disabled={loading || !!lockoutTime}
                    value={email}
                    onChange={(e) => validateEmail(e.target.value)}
                    className={`w-full bg-white border text-sm text-slate-900 font-medium rounded-xl pl-10 pr-4 py-3 outline-none transition ${
                      emailError
                        ? 'border-rose-400 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/10'
                        : 'border-slate-200 focus:border-[#0b152d] focus:ring-2 focus:ring-[#0b152d]/10'
                    } disabled:opacity-60 disabled:cursor-not-allowed`}
                    required
                  />
                </div>
                {emailError && (
                  <p className="text-xs text-rose-600 font-semibold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{emailError}</span>
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="portal-password"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotModal(true)
                      setForgotEmail(email)
                      setForgotError('')
                      setForgotSuccess('')
                    }}
                    className="text-xs font-bold text-slate-500 hover:text-orange-600 transition cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="portal-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    disabled={loading || !!lockoutTime}
                    value={password}
                    onChange={(e) => validatePassword(e.target.value)}
                    className={`w-full bg-white border text-sm text-slate-900 font-medium rounded-xl pl-10 pr-12 py-3 outline-none transition ${
                      passwordError
                        ? 'border-rose-400 focus:border-rose-600 focus:ring-2 focus:ring-rose-500/10'
                        : 'border-slate-200 focus:border-[#0b152d] focus:ring-2 focus:ring-[#0b152d]/10'
                    } disabled:opacity-60 disabled:cursor-not-allowed`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {passwordError && (
                  <p className="text-xs text-rose-600 font-semibold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{passwordError}</span>
                  </p>
                )}
              </div>

              {/* Options: Remember Me */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    id="remember-session"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#0b152d] focus:ring-[#0b152d]/20 cursor-pointer"
                  />
                  <span className="text-xs font-medium text-slate-600">
                    Remember my login
                  </span>
                </label>
              </div>

              {/* Primary Sign In Button */}
              <button
                type="submit"
                disabled={loading || !!lockoutTime}
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm tracking-wide text-white transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 ${
                  successRing
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-[#0b152d] hover:bg-[#162652] active:scale-[0.99] border border-[#0b152d]'
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : successRing ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Sign In Successful</span>
                  </>
                ) : lockoutTime ? (
                  <span>Access Locked ({secondsRemaining}s)</span>
                ) : (
                  <>
                    <span>Sign In to Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

            {/* Contact Academy Assistance Strip */}
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-700 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0b152d]">
                <HelpCircle className="w-4 h-4 text-orange-600" />
                <span>Need assistance with your portal account?</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Contact the Rise Academy administrative desk for account activation, role access, or inquiries:
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-bold">
                <a
                  href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-orange-600 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-orange-600" />
                  <span>{ACADEMY_PLACEHOLDERS.phoneFormatted}</span>
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href={`mailto:${ACADEMY_PLACEHOLDERS.email}`}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-orange-600 transition"
                >
                  <Mail className="w-3.5 h-3.5 text-orange-600" />
                  <span>{ACADEMY_PLACEHOLDERS.email}</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 pt-6 border-t border-slate-100">
          <span>© 2026 Rise Academy. All rights reserved.</span>
          <div className="flex items-center gap-4 text-xs font-medium">
            <Link href="/" className="hover:text-slate-900 transition">About Academy</Link>
            <span>•</span>
            <Link href="/#contact" className="hover:text-slate-900 transition">Admissions Desk</Link>
          </div>
        </div>

      </div>

      {/* ========================================================
          FORGOT PASSWORD MODAL (Accessible & Integrated with Supabase)
          ======================================================== */}
      {showForgotModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-password-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-fadeIn relative">
            
            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => {
                setShowForgotModal(false)
                setForgotError('')
                setForgotSuccess('')
              }}
              aria-label="Close dialog"
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-1">
              <h3 id="forgot-password-title" className="text-xl font-bold text-[#0b152d]">
                Reset Your Password
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter your registered academy email address and we will dispatch a secure password reset link to your inbox.
              </p>
            </div>

            {/* Success Feedback */}
            {forgotSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{forgotSuccess}</span>
              </div>
            )}

            {/* Error Feedback */}
            {forgotError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{forgotError}</span>
              </div>
            )}

            {/* Forgot Password Form */}
            {!forgotSuccess ? (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="reset-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Registered Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="reset-email"
                      type="email"
                      placeholder="name@example.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      disabled={forgotLoading}
                      className="w-full bg-white border border-slate-200 text-sm text-slate-900 font-medium rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#0b152d] focus:ring-2 focus:ring-[#0b152d]/10 transition disabled:opacity-60"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#0b152d] hover:bg-[#162652] text-xs font-bold text-white transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {forgotLoading ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send Reset Link</span>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="w-full py-3 px-4 rounded-xl bg-[#0b152d] hover:bg-[#162652] text-xs font-bold text-white transition cursor-pointer"
              >
                Return to Sign In
              </button>
            )}

          </div>
        </div>
      )}

    </div>
  )
}
