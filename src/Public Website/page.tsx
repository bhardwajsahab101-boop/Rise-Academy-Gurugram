'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  User,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  UserCheck,
  Sparkles,
  Target,
  Users,
  Compass,
  Building,
  Check,
  MessageSquareQuote,
  Send,
  HelpCircle,
  FileCheck,
  Play,
  ExternalLink,
  Video,
  Star,
  Monitor,
  Laptop,
  Languages,
  BadgeCheck,
  ChevronRight,
  MessageSquare,
  Navigation as NavigationIcon
} from 'lucide-react'

import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import { RiseAcademyLogo } from '@/components/ui/RiseAcademyLogo'
import { RISE_ACADEMY_COURSE_CATEGORIES } from '@/data/mock/courses'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'

// 1. YouTube Educational Lessons
const YOUTUBE_LESSONS = [
  {
    id: 'S8ioBIN3x4w',
    title: 'How to Crack Any Job Interview',
    category: 'Interview Preparation',
    tag: 'Career Success',
  },
  {
    id: 'oTGJlZsUFpw',
    title: 'Figures of Speech in English Grammar',
    category: 'English Grammar',
    tag: 'Academic Mastery',
  },
  {
    id: '3ScxaQTAc5Y',
    title: 'Subject Verb Agreement — Full Chapter',
    category: 'English Grammar',
    tag: 'Core Foundation',
  },
  {
    id: '6Qjb3TuPw1g',
    title: 'Top 100 Phrases for SSC CGL 2026',
    category: 'Competitive Exams',
    tag: 'Exam Strategy',
  },
  {
    id: 'otpJTtVt_34',
    title: 'Sentence Starters — Must Watch for Everyone',
    category: 'English Communication',
    tag: 'Spoken English',
  },
]

// 2. Rise Academy in Action — Four Official Academy Videos
const RISE_ACADEMY_ACTION_VIDEOS = [
  {
    id: 'action-vid-1',
    title: 'Academy Video 1',
    category: 'Rise Academy in Action',
    driveId: '1A36TNJJjDXCh1k6ZJEWD7aNcqX0HUrqO',
    driveUrl: 'https://drive.google.com/file/d/1A36TNJJjDXCh1k6ZJEWD7aNcqX0HUrqO/view',
    driveEmbedUrl: 'https://drive.google.com/file/d/1A36TNJJjDXCh1k6ZJEWD7aNcqX0HUrqO/preview',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.00.mp4',
    filename: 'WhatsApp Video 2026-11-27 at 21.05.00.mp4',
    thumbnailColor: 'from-[#0b152d] to-[#1e3570]',
  },
  {
    id: 'action-vid-2',
    title: 'Academy Video 2',
    category: 'Rise Academy in Action',
    driveId: '1pPCNo6tkKZUh8FqZZIRuBMin4C4bRUhJ',
    driveUrl: 'https://drive.google.com/file/d/1pPCNo6tkKZUh8FqZZIRuBMin4C4bRUhJ/view',
    driveEmbedUrl: 'https://drive.google.com/file/d/1pPCNo6tkKZUh8FqZZIRuBMin4C4bRUhJ/preview',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.45.mp4',
    filename: 'WhatsApp Video 2026-11-27 at 21.05.45.mp4',
    thumbnailColor: 'from-[#1e293b] to-[#ea580c]/60',
  },
  {
    id: 'action-vid-3',
    title: 'Academy Video 3',
    category: 'Rise Academy in Action',
    driveId: '1BnhkF4wDPkToxdmAjZoCy1G2NDDEPWSf',
    driveUrl: 'https://drive.google.com/file/d/1BnhkF4wDPkToxdmAjZoCy1G2NDDEPWSf/view',
    driveEmbedUrl: 'https://drive.google.com/file/d/1BnhkF4wDPkToxdmAjZoCy1G2NDDEPWSf/preview',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.02.mp4',
    filename: 'WhatsApp Video 2026-11-27 at 21.06.02.mp4',
    thumbnailColor: 'from-[#0f172a] to-[#16a34a]/60',
  },
  {
    id: 'action-vid-4',
    title: 'Academy Video 4',
    category: 'Rise Academy in Action',
    driveId: '1mD0Lru3vZMIpohCPTtYvb6prFIP10ddC',
    driveUrl: 'https://drive.google.com/file/d/1mD0Lru3vZMIpohCPTtYvb6prFIP10ddC/view',
    driveEmbedUrl: 'https://drive.google.com/file/d/1mD0Lru3vZMIpohCPTtYvb6prFIP10ddC/preview',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.09.mp4',
    filename: 'WhatsApp Video 2026-11-27 at 21.06.09.mp4',
    thumbnailColor: 'from-[#0b152d] to-[#f59e0b]/60',
  },
]

export default function RiseAcademyLandingPage() {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null)
  const [playingActionVideoId, setPlayingActionVideoId] = useState<string | null>(null)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [activeCourseTab, setActiveCourseTab] = useState('school-academics')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'School & Academic Coaching (Classes 1–12)',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) return
    setFormSubmitted(true)
  }

  const selectedCategory = RISE_ACADEMY_COURSE_CATEGORIES.find(
    (c) => c.id === activeCourseTab
  ) || RISE_ACADEMY_COURSE_CATEGORIES[0]

  return (
    <div className="min-h-screen bg-[#070d1e] text-slate-100 font-sans selection:bg-orange-500/30 selection:text-orange-200 flex flex-col w-full max-w-full overflow-x-hidden">
      <PublicHeader />
      
      {/* ========================================================
          1. HERO SECTION (Navy, White, Orange, Golden Yellow)
      ======================================================== */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 border-b border-[#162652]">
        {/* Ambient background glows */}
        <div className="absolute top-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 -z-10 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[800px] max-w-full bg-[#0b152d] opacity-50 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Official Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-[#101d3f] px-3.5 py-1 text-xs font-bold text-orange-400 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>{ACADEMY_PLACEHOLDERS.tagline}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Sector 110, Gurugram</span>
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
                  Strong Foundations Today.{' '}
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-amber-200">
                    Successful Futures Tomorrow.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
                  Welcome to <strong className="text-white font-semibold">Rise Academy</strong>. We empower students across School Tuitions (Classes 1–12), Spoken English & IELTS fluency, and job-ready Computer & Accounting Skills through disciplined concept mastery and dedicated personal mentoring.
                </p>
              </div>

              {/* Founder Credibility Note */}
              <div className="flex items-center gap-3 rounded-xl border border-[#1e3570] bg-[#0b152d]/80 p-3.5 max-w-xl">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/20 text-orange-400 font-bold">
                  <User className="h-5 w-5" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-white">Mentorship Under Ravil Sir</p>
                  <p className="text-slate-400">Delhi University Alumnus • 8.5 IELTS Scorer • Academic Director</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-orange-500/25 hover:from-orange-400 hover:to-amber-500 transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </Link>
                <a
                  href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-5 py-3.5 text-sm font-bold text-emerald-400 hover:bg-emerald-900/40 transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1e3570] bg-[#0b152d] px-5 py-3.5 text-sm font-semibold text-slate-200 hover:border-amber-400/50 hover:text-white transition-all shadow-sm"
                >
                  <Phone className="h-4 w-4 text-orange-400" />
                  <span>{ACADEMY_PLACEHOLDERS.phone}</span>
                </a>
              </div>

              {/* Key Trust Checkmarks */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Personal Attention</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Concept-Based Learning</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Regular Weekly Tests</span>
                </div>
              </div>
            </div>

            {/* Right Column: Google Verified Card & Emblem Visual */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Google Business Profile Verified Card */}
              <div className="relative rounded-2xl border border-amber-500/40 bg-gradient-to-b from-[#0e1b3d] to-[#070d1e] p-6 shadow-2xl shadow-black/40">
                <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-400 border border-emerald-500/40">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  <span>Verified Profile</span>
                </div>

                <div className="flex items-center gap-3">
                  <RiseAcademyLogo size={52} />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">Rise Academy</h3>
                    <p className="text-xs text-orange-400 font-medium">New Palam Vihar, Sector 110, Gurugram</p>
                  </div>
                </div>

                {/* Rating display */}
                <div className="mt-5 rounded-xl border border-[#1e3570] bg-[#070d1e] p-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-amber-400">
                      {ACADEMY_PLACEHOLDERS.googleRating.rating}
                    </span>
                    <span className="text-xs text-slate-400">out of 5.0</span>
                    <div className="flex items-center ml-auto">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="mt-2 text-xs font-semibold text-slate-200">
                    {ACADEMY_PLACEHOLDERS.googleRating.reviewCount} Verified Reviews on Google
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1 italic">
                    *Documented in official Google Business Profile screenshot
                  </p>
                </div>

                {/* Direct Directions & Call CTA */}
                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <a
                    href={ACADEMY_PLACEHOLDERS.googleRating.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-orange-600/90 hover:bg-orange-500 py-2.5 font-bold text-white transition-colors"
                  >
                    <NavigationIcon className="h-3.5 w-3.5" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-[#1e3570] bg-[#0b152d] hover:bg-[#101d3f] py-2.5 font-semibold text-slate-200 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-amber-400" />
                    <span>Call Academy</span>
                  </a>
                </div>

                <div className="mt-4 pt-3 border-t border-[#162652] text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Address: Block B, Chowk, Sector 110</span>
                  <a
                    href={ACADEMY_PLACEHOLDERS.googleRating.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:underline flex items-center gap-0.5"
                  >
                    <span>View Map</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              </div>

              {/* Quick Academy Pillars Mini-Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-[#162652] bg-[#0b152d] p-3 text-center">
                  <p className="text-xl font-black text-amber-400">1 to 12</p>
                  <p className="text-[10px] text-slate-300 uppercase tracking-wider mt-0.5 font-medium">All Classes</p>
                </div>
                <div className="rounded-xl border border-[#162652] bg-[#0b152d] p-3 text-center">
                  <p className="text-xl font-black text-orange-400">8.5</p>
                  <p className="text-[10px] text-slate-300 uppercase tracking-wider mt-0.5 font-medium">IELTS Mentorship</p>
                </div>
                <div className="rounded-xl border border-[#162652] bg-[#0b152d] p-3 text-center">
                  <p className="text-xl font-black text-emerald-400">100%</p>
                  <p className="text-[10px] text-slate-300 uppercase tracking-wider mt-0.5 font-medium">Hands-on Labs</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. ABOUT RISE ACADEMY
      ======================================================== */}
      <section id="about" className="py-20 md:py-28 bg-[#0b152d] border-b border-[#162652]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Educational Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About Rise Academy
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              At Rise Academy, education is more than memorizing textbook answers. Founded on the conviction that every student possesses unique potential, we emphasize clear conceptual understanding, continuous practice, and individualized mentorship to build strong foundations and lifelong confidence.
            </p>
          </div>

          {/* 5 Core Pillars as highlighted in official academy banners */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
            
            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-5 hover:border-orange-500/40 transition-all hover:-translate-y-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 mb-4 font-bold">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white text-base">Personal Attention</h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Small batch sizes ensure every student receives dedicated faculty interaction, personalized guidance, and prompt doubt clearance.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-5 hover:border-amber-500/40 transition-all hover:-translate-y-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 mb-4 font-bold">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white text-base">Concept-Based Learning</h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                We break complex concepts into intuitive, first-principle fundamentals so students understand the 'why' before the 'how'.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-5 hover:border-emerald-500/40 transition-all hover:-translate-y-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 mb-4 font-bold">
                <FileCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white text-base">Regular Assessments</h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Weekly tests, chapter evaluations, and exam-simulation drills identify weak areas early and reinforce exam temperament.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-5 hover:border-blue-500/40 transition-all hover:-translate-y-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 mb-4 font-bold">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white text-base">Individual Tracking</h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Continuous performance monitoring and periodic parent-mentor meetings ensure seamless coordination between home and academy.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-5 hover:border-purple-500/40 transition-all hover:-translate-y-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 mb-4 font-bold">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white text-base">Supportive Environment</h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                An encouraging, disciplined space where students feel safe asking questions, overcoming hesitation, and aiming higher.
              </p>
            </div>

          </div>

          {/* Founder Profile Feature */}
          <div className="mt-14 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-[#070d1e] via-[#0b152d] to-[#101d3f] p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 font-black shadow-lg shadow-orange-500/20 mb-3">
                  <RiseAcademyLogo size={48} />
                </div>
                <h4 className="text-xl font-bold text-white">Ravil Sir</h4>
                <p className="text-xs text-amber-400 font-semibold">Founder & Academic Director</p>
                <p className="text-xs text-slate-400 mt-1">Delhi University Alumnus • 8.5 IELTS</p>
              </div>

              <div className="md:col-span-8 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>
                  "Rise Academy was founded with a clear mission: to provide the young minds of Gurugram with genuine, concept-focused academic mentorship and essential career skills without unfulfilled promises or commercial shortcuts."
                </p>
                <p>
                  "Whether a child is striving for top scores in Class 10/12 board exams, working to speak English with confidence and fluency, or learning practical accounting and computer skills to secure their first job, our faculty is dedicated to walking beside them every step of the journey."
                </p>
                <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-200">
                  <span className="flex items-center gap-1.5 text-amber-400">
                    <CheckCircle2 className="h-4 w-4" /> Personal Mentorship
                  </span>
                  <span className="flex items-center gap-1.5 text-orange-400">
                    <CheckCircle2 className="h-4 w-4" /> Fluent Communication
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" /> Practical Digital Training
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          3. COURSES & PROGRAMS (3 Official Categories)
      ======================================================== */}
      <section id="courses" className="py-20 md:py-28 border-b border-[#162652]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#0b152d] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Comprehensive Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Academic Programs & Courses
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Tailored coaching across school academic stages, spoken English fluency, and practical computer applications to build competence and career confidence.
            </p>
          </div>

          {/* 3 Main Category Tabs */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {RISE_ACADEMY_COURSE_CATEGORIES.map((category) => {
              const isActive = activeCourseTab === category.id
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCourseTab(category.id)}
                  className={`flex items-center gap-2.5 rounded-xl px-5 py-3 text-xs sm:text-sm font-bold transition-all shadow-md ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-orange-500/20 scale-105'
                      : 'border border-[#1e3570] bg-[#0b152d] text-slate-300 hover:border-amber-400/50 hover:text-white'
                  }`}
                >
                  {category.id === 'school-academics' && <GraduationCap className="h-4 w-4" />}
                  {category.id === 'spoken-english' && <Languages className="h-4 w-4" />}
                  {category.id === 'computer-digital' && <Laptop className="h-4 w-4" />}
                  <span>{category.name}</span>
                </button>
              )
            })}
          </div>

          {/* Selected Category Header Banner */}
          <div className="mt-10 rounded-2xl border border-[#1e3570] bg-[#0b152d] p-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-orange-400 tracking-wider">
                {selectedCategory.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                {selectedCategory.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                {selectedCategory.description}
              </p>
            </div>
            <a
              href={ACADEMY_PLACEHOLDERS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition-colors"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Enquire for Batch Timings</span>
            </a>
          </div>

          {/* Programs Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {selectedCategory.programs.map((program) => (
              <div
                key={program.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 hover:border-amber-500/50 transition-all hover:-translate-y-1 shadow-lg shadow-black/20"
              >
                <div className="space-y-4">
                  
                  {/* Wing / Program Badge */}
                  <div className="flex items-center justify-between">
                    <span className="rounded-md border border-orange-500/30 bg-orange-950/40 px-2.5 py-1 text-[11px] font-bold text-orange-400">
                      {program.wingOrType}
                    </span>
                    {program.classes && (
                      <span className="text-xs font-bold text-amber-300">
                        {program.classes}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-white">
                      {program.title}
                    </h4>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  {/* Subjects / Modules Covered */}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Key Subjects / Modules:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {program.subjectsOrModules.map((item, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-[#101d3f] border border-[#162652] px-2 py-0.5 text-[11px] text-slate-200 font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Program Highlights */}
                  <div className="pt-2 border-t border-[#162652] space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Pedagogical Highlights:
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {program.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Card Action Footer */}
                <div className="mt-6 pt-4 border-t border-[#162652] flex items-center justify-between">
                  <a
                    href={`https://wa.me/917042481547?text=Hi%20Rise%20Academy,%20I%20am%20interested%20in%20learning%20more%20about%20${encodeURIComponent(program.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                  <a
                    href="#contact"
                    className="text-xs text-slate-400 hover:text-white transition-colors"
                  >
                    Book Consultation
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          4. LEARN WITH RISE ACADEMY — YOUTUBE LESSONS & VIDEOS
      ======================================================== */}
      <section id="videos" className="py-20 md:py-28 bg-[#0b152d] border-b border-[#162652]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Educational Video Library
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Learn With Rise Academy
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore our lessons, improve your skills, and learn from Rise Academy. Watch high-yield English grammar, spoken communication, and interview masterclasses.
            </p>
          </div>

          {/* Part 1: Five Real YouTube Video Lessons */}
          <div className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Video className="h-4 w-4 text-orange-400" />
                  <span>Featured Video Lessons</span>
                </h3>
                <p className="text-xs text-slate-400">Click any video to play directly with responsive, privacy-enhanced YouTube player.</p>
              </div>
              <span className="hidden sm:inline-block text-xs text-amber-400 font-semibold">
                5 Masterclasses
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {YOUTUBE_LESSONS.map((video) => {
                const isPlaying = playingVideoId === video.id

                return (
                  <div
                    key={video.id}
                    className="flex flex-col rounded-2xl border border-[#1e3570] bg-[#070d1e] overflow-hidden shadow-lg shadow-black/25 hover:border-amber-500/40 transition-all"
                  >
                    {/* Video Player Container */}
                    <div className="relative aspect-video w-full bg-slate-950">
                      {isPlaying ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      ) : (
                        <div
                          onClick={() => setPlayingVideoId(video.id)}
                          className="group relative h-full w-full cursor-pointer overflow-hidden"
                        >
                          {/* YouTube HQ Thumbnail preview */}
                          <img
                            src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                            alt={video.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                          {/* Overlay gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                          
                          {/* Play button */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-xl shadow-orange-500/30 transition-transform group-hover:scale-110">
                              <Play className="h-6 w-6 fill-slate-950 ml-0.5" />
                            </div>
                          </div>

                          {/* Category Tag pill */}
                          <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <span className="rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-sm border border-amber-500/30">
                              {video.category}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Video Info & YouTube fallback action */}
                    <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                          <span className="text-orange-400 font-semibold">{video.tag}</span>
                          <span className="font-mono text-[10px]">ID: {video.id}</span>
                        </div>
                        <h4 className="font-bold text-white text-sm line-clamp-2 leading-snug">
                          {video.title}
                        </h4>
                      </div>

                      <div className="pt-2 border-t border-[#162652] flex items-center justify-between text-xs">
                        {isPlaying ? (
                          <button
                            onClick={() => setPlayingVideoId(null)}
                            className="text-[11px] text-slate-400 hover:text-white"
                          >
                            Close Player
                          </button>
                        ) : (
                          <button
                            onClick={() => setPlayingVideoId(video.id)}
                            className="font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                          >
                            <Play className="h-3 w-3 fill-amber-400" />
                            <span>Play Here</span>
                          </button>
                        )}
                        <a
                          href={`https://www.youtube.com/watch?v=${video.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-orange-400 transition-colors"
                        >
                          <span>Watch on YouTube</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                  </div>
                )
              })}
            </div>
          </div>

          {/* Part 2: Rise Academy in Action */}
          <div id="academy-in-action" className="mt-16 pt-12 border-t border-[#162652]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-400" />
                  <span>Rise Academy in Action</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Real recorded video moments of the academy, classrooms, and students in action.
                </p>
              </div>
              <span className="text-xs text-amber-400/90 font-medium bg-[#101d3f] border border-orange-500/30 px-3 py-1 rounded-full">
                4 Official Videos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {RISE_ACADEMY_ACTION_VIDEOS.map((item) => {
                const isPlaying = playingActionVideoId === item.id

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#1e3570] bg-[#070d1e] overflow-hidden flex flex-col justify-between hover:border-amber-500/50 transition-all shadow-xl shadow-black/30 max-w-[340px] w-full mx-auto"
                  >
                    {/* Video Player / Thumbnail Container - 9:16 Portrait Aspect Ratio */}
                    <div 
                      className="relative w-full aspect-[9/16] bg-slate-950 overflow-hidden"
                      style={{ aspectRatio: '9 / 16' }}
                    >
                      {isPlaying ? (
                        <video
                          src={item.localSrc}
                          controls
                          autoPlay
                          playsInline
                          preload="auto"
                          className="h-full w-full object-contain bg-black"
                        >
                          <source src={item.localSrc} type="video/mp4" />
                          <p className="text-xs text-slate-400 p-2 text-center">
                            Your browser does not support HTML5 video.{' '}
                            <a href={item.driveUrl} target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">
                              View on Google Drive
                            </a>
                          </p>
                        </video>
                      ) : (
                        <div
                          onClick={() => setPlayingActionVideoId(item.id)}
                          className="group relative h-full w-full cursor-pointer overflow-hidden flex items-center justify-center bg-black"
                        >
                          {/* Video element for preview frame / poster - Full 9:16 portrait display without cropping */}
                          <video
                            src={`${item.localSrc}#t=0.5`}
                            preload="metadata"
                            muted
                            playsInline
                            className="h-full w-full object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                          />
                          {/* Subtle gradient overlay to enhance readability without hiding faces */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 pointer-events-none" />

                          {/* Play button */}
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-xl shadow-orange-500/40 transition-transform duration-300 group-hover:scale-110">
                              <Play className="h-6 w-6 fill-slate-950 ml-0.5" />
                            </div>
                          </div>

                          {/* Top badge */}
                          <div className="absolute top-3 left-3 pointer-events-none">
                            <span className="rounded-md bg-black/80 px-2.5 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md border border-amber-500/30 flex items-center gap-1.5 shadow-sm">
                              <Video className="h-3 w-3 text-amber-400" />
                              <span>Official Video</span>
                            </span>
                          </div>

                          {/* Bottom Click-to-play prompt */}
                          <div className="absolute bottom-3 right-3 pointer-events-none">
                            <span className="rounded-md bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-slate-200 backdrop-blur-md border border-white/10 shadow-sm">
                              Click to Play
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Content & Action Bar */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-[#070d1e]">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                          <span className="text-orange-400 font-semibold">{item.category}</span>
                          <span className="font-mono text-[9px] text-slate-500" title={item.driveId}>
                            ID: {item.driveId.slice(0, 8)}...
                          </span>
                        </div>
                        <h4 className="font-bold text-white text-sm leading-snug">
                          {item.title}
                        </h4>
                      </div>

                      <div className="pt-2 border-t border-[#162652] flex items-center justify-between text-xs gap-2">
                        {isPlaying ? (
                          <button
                            onClick={() => setPlayingActionVideoId(null)}
                            className="text-[11px] text-slate-400 hover:text-white transition-colors cursor-pointer"
                          >
                            Close Player
                          </button>
                        ) : (
                          <button
                            onClick={() => setPlayingActionVideoId(item.id)}
                            className="font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 text-[11px] cursor-pointer"
                          >
                            <Play className="h-3 w-3 fill-amber-400" />
                            <span>Play Video</span>
                          </button>
                        )}
                        <a
                          href={item.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-orange-400 transition-colors"
                          title="Open original video file on Google Drive"
                        >
                          <span>Google Drive</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          5. FACULTY & MENTORSHIP
      ======================================================== */}
      <section id="faculty" className="py-20 md:py-28 border-b border-[#162652]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#0b152d] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Experienced Educators
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Faculty & Academic Mentorship
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Our educators bring academic dedication, empathetic listening, and proven pedagogy to ensure each student masters their curriculum.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Director Card */}
            <div className="rounded-2xl border border-amber-500/50 bg-[#0b152d] p-6 shadow-xl shadow-black/20 flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 font-black text-xl shadow-md shadow-orange-500/20">
                  <User className="h-8 w-8" />
                </div>
                <div>
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/30">
                    Founder & Academic Director
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">Ravil Sir</h3>
                  <p className="text-xs text-orange-400 font-medium">English Communication, IELTS & Student Mentorship</p>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Delhi University Alumnus with an 8.5 IELTS band score. Mentors students in fluency, personality development, job interview cracking, and academic motivation.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#162652] text-[11px] text-slate-400">
                <span>Verified Academic Credentials</span>
              </div>
            </div>

            {/* Science & Math Lead */}
            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 flex flex-col justify-between hover:border-amber-500/40 hover:-translate-y-1 transition-all">
              <div className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-400 font-black text-xl">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <div>
                  <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-[10px] font-bold text-blue-400">
                    Academic Science Wing
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">Senior Science & Math Mentors</h3>
                  <p className="text-xs text-slate-400 font-medium">Physics, Chemistry, Biology & Mathematics</p>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Specialized subject leads focusing on CBSE NCERT line-by-line clarity, numerical problem solving, and chapter-wise diagnostic tests for Classes 6 to 12.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#162652] text-[11px] text-slate-400">
                <span>Classes 6–12 Board Specialists</span>
              </div>
            </div>

            {/* Commerce Stream Lead */}
            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 flex flex-col justify-between hover:border-amber-500/40 hover:-translate-y-1 transition-all">
              <div className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 font-black text-xl">
                  <Award className="h-8 w-8" />
                </div>
                <div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                    Commerce Department
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">Commerce Faculty Mentors</h3>
                  <p className="text-xs text-slate-400 font-medium">Accountancy, Economics & Business Studies</p>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Dedicated commerce educators breaking down complex journal entries, balance sheet reconciliations, micro/macro economics, and business case studies.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#162652] text-[11px] text-slate-400">
                <span>Classes 11 & 12 Specialized Guidance</span>
              </div>
            </div>

            {/* Digital Tech & Accounting Lead */}
            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 flex flex-col justify-between hover:border-amber-500/40 hover:-translate-y-1 transition-all">
              <div className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-400 font-black text-xl">
                  <Laptop className="h-8 w-8" />
                </div>
                <div>
                  <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[10px] font-bold text-purple-400">
                    Computer & Skills Lab
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">IT & Digital Skills Instructors</h3>
                  <p className="text-xs text-slate-400 font-medium">MS Office, Advanced Excel, Tally & Web Design</p>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Practical computer trainers providing 100% hands-on lab sessions on GST invoicing, spreadsheet modeling, financial reporting, and responsive web layouts.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#162652] text-[11px] text-slate-400">
                <span>Job-Ready Practical Training</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          6. RESULTS & MERIT ARCHIVE
      ======================================================== */}
      <section id="results" className="py-20 md:py-28 bg-[#0b152d] border-b border-[#162652]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Student Accomplishments
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Academic Results & Merit Archive
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Honest achievement milestones across school board examinations, spoken English confidence transformations, and employment readiness.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded bg-orange-500/20 px-2.5 py-0.5 text-xs font-bold text-orange-400">
                  School Board Academics
                </span>
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Consistent High Scorers in CBSE 10th & 12th</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Our students consistently achieve stellar marks across Mathematics, Science, and Commerce streams, driven by rigorous past-year question paper drills and personalized weakness diagnosis.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-[#162652]">
                <li className="flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Extensive coverage of NCERT & exemplar problems</span>
                </li>
                <li className="flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Timed pre-board mock exam simulations</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-400">
                  Communication & Careers
                </span>
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Fluent Speakers & Job Interview Cleared</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Hundreds of students and job aspirants who once hesitated to introduce themselves now express ideas fluently in interviews, academic seminars, and corporate environments.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-[#162652]">
                <li className="flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Targeted IELTS / PTE band performance</span>
                </li>
                <li className="flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Corporate mock interviews with video review</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                  Digital Skills & IT
                </span>
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Practical Tally & Excel Certified</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Graduates of our practical digital courses operate accounting software, handle GST billing, build executive spreadsheets, and manage websites with complete independence.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-[#162652]">
                <li className="flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Hands-on practice on real commercial ledgers</span>
                </li>
                <li className="flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Certified practical skill credentials</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          7. CAMPUS & INFRASTRUCTURE GALLERY
      ======================================================== */}
      <section id="gallery" className="py-20 md:py-28 border-b border-[#162652]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#0b152d] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Learning Facilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Campus & Academic Infrastructure
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Clean, quiet, and fully equipped facilities designed to keep students focused, motivated, and engaged.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="group rounded-2xl border border-[#1e3570] bg-[#0b152d] overflow-hidden hover:border-amber-500/50 transition-all">
              <div className="relative aspect-4/3 w-full bg-gradient-to-br from-[#070d1e] to-[#101d3f] p-5 flex flex-col justify-between">
                <span className="rounded bg-black/60 px-2 py-1 text-[10px] font-bold text-orange-400 w-fit backdrop-blur-sm">
                  Smart Classrooms
                </span>
                <div className="flex justify-center items-center py-6">
                  <GraduationCap className="h-12 w-12 text-amber-400/80 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-[11px] text-slate-300 text-center font-medium">Spacious & Well-Ventilated Classrooms</p>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-white text-sm">Comfortable Study Spaces</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Ergonomic seating, clear visual boards, and audio-visual setups for concept demonstrations.
                </p>
              </div>
            </div>

            <div className="group rounded-2xl border border-[#1e3570] bg-[#0b152d] overflow-hidden hover:border-amber-500/50 transition-all">
              <div className="relative aspect-4/3 w-full bg-gradient-to-br from-[#070d1e] to-[#162652] p-5 flex flex-col justify-between">
                <span className="rounded bg-black/60 px-2 py-1 text-[10px] font-bold text-emerald-400 w-fit backdrop-blur-sm">
                  Computer Lab
                </span>
                <div className="flex justify-center items-center py-6">
                  <Laptop className="h-12 w-12 text-emerald-400/80 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-[11px] text-slate-300 text-center font-medium">Dedicated Computer Workstations</p>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-white text-sm">1-on-1 PC Practice Lab</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Individual computers for every student during practical Tally, Advanced Excel, and Web Design sessions.
                </p>
              </div>
            </div>

            <div className="group rounded-2xl border border-[#1e3570] bg-[#0b152d] overflow-hidden hover:border-amber-500/50 transition-all">
              <div className="relative aspect-4/3 w-full bg-gradient-to-br from-[#070d1e] to-[#101d3f] p-5 flex flex-col justify-between">
                <span className="rounded bg-black/60 px-2 py-1 text-[10px] font-bold text-amber-400 w-fit backdrop-blur-sm">
                  Fluency Corner
                </span>
                <div className="flex justify-center items-center py-6">
                  <Languages className="h-12 w-12 text-amber-400/80 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-[11px] text-slate-300 text-center font-medium">Interactive Speaking Circles</p>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-white text-sm">Speaking & Discussion Pods</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Round-table discussion setups for extempore, group debates, and mock job interviews.
                </p>
              </div>
            </div>

            <div className="group rounded-2xl border border-[#1e3570] bg-[#0b152d] overflow-hidden hover:border-amber-500/50 transition-all">
              <div className="relative aspect-4/3 w-full bg-gradient-to-br from-[#070d1e] to-[#1e3570] p-5 flex flex-col justify-between">
                <span className="rounded bg-black/60 px-2 py-1 text-[10px] font-bold text-orange-400 w-fit backdrop-blur-sm">
                  Mentorship Desks
                </span>
                <div className="flex justify-center items-center py-6">
                  <UserCheck className="h-12 w-12 text-orange-400/80 group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-[11px] text-slate-300 text-center font-medium">1-on-1 Doubt Clarification</p>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-white text-sm">Dedicated Doubt Clearing</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Personal faculty desks where students can sit with mentors after class to solve doubts.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          8. GOOGLE MAPS & CONTACT / ADMISSIONS SECTION
      ======================================================== */}
      <section id="contact" className="py-20 md:py-28 bg-[#0b152d]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Visit Our Academy or Enquire Today
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We welcome parents and students to visit our campus in Sector 110, Gurugram, meet our faculty, and discuss personalized learning roadmaps.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 6 Columns: Interactive Google Map + Verified Contact Card */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Interactive Google Maps Embed */}
              <div className="rounded-2xl border border-[#1e3570] bg-[#070d1e] overflow-hidden shadow-xl shadow-black/30">
                <div className="p-4 border-b border-[#162652] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-orange-400" />
                    <span className="text-xs font-bold text-white">Official Location Map</span>
                  </div>
                  <a
                    href={ACADEMY_PLACEHOLDERS.googleRating.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="aspect-16/10 w-full bg-slate-900">
                  <iframe
                    title="Rise Academy Gurugram Map Location"
                    src="https://maps.google.com/maps?q=A-117%2C%20Bajghera%20Road%2C%20New%20Palam%20Vihar%2C%20Block%20B%2C%20Chowk%2C%20Sector%20110%2C%20Gurugram%2C%20Haryana%20122017&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    className="border-0 w-full h-full"
                    allowFullScreen={false}
                    loading="lazy"
                  />
                </div>

                <div className="p-4 bg-[#070d1e] border-t border-[#162652] text-xs text-slate-300 flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">A-117, Bajghera Road, New Palam Vihar</strong>
                    <p className="text-slate-400">Block B, Chowk, Sector 110, Gurugram, Haryana 122017, India.</p>
                  </div>
                </div>
              </div>

              {/* Verified Contact Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                  className="rounded-xl border border-[#1e3570] bg-[#070d1e] p-4 flex items-center gap-3 hover:border-amber-400/50 transition-colors group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/20 text-orange-400 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase">Call Directly</p>
                    <p className="text-xs font-bold text-white">{ACADEMY_PLACEHOLDERS.phoneFormatted}</p>
                  </div>
                </a>

                <a
                  href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-emerald-500/30 bg-[#070d1e] p-4 flex items-center gap-3 hover:border-emerald-500/60 transition-colors group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-emerald-400 font-semibold uppercase">WhatsApp Chat</p>
                    <p className="text-xs font-bold text-white">Instant Response</p>
                  </div>
                </a>

                <a
                  href={`mailto:${ACADEMY_PLACEHOLDERS.email}`}
                  className="rounded-xl border border-[#1e3570] bg-[#070d1e] p-4 flex items-center gap-3 hover:border-amber-400/50 transition-colors group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] text-slate-400 font-semibold uppercase">Official Email</p>
                    <p className="text-xs font-bold text-white truncate">{ACADEMY_PLACEHOLDERS.email}</p>
                  </div>
                </a>

                <div className="rounded-xl border border-[#1e3570] bg-[#070d1e] p-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase">Office Hours</p>
                    <p className="text-xs font-bold text-white">Mon – Sat: 8 AM – 8 PM</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right 6 Columns: Interactive Admissions Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-amber-500/40 bg-[#070d1e] p-6 sm:p-8 shadow-2xl shadow-black/40">
                
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                    Fast-Track Admissions
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Submit an Enquiry
                  </h3>
                  <p className="text-xs text-slate-400">
                    Fill out the form below. Our academic counseling coordinator will get in touch to schedule a trial session or campus consultation.
                  </p>
                </div>

                {formSubmitted ? (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-6 text-center space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-slate-950 mx-auto font-bold">
                      <Check className="h-6 w-6 stroke-[3]" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Enquiry Received!</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Thank you, <strong className="text-white">{formData.name}</strong>. We have logged your enquiry for <strong className="text-amber-400">{formData.course}</strong>. Our academic counselor will call you at <strong className="text-white">{formData.phone}</strong> shortly.
                    </p>
                    <div className="pt-2">
                      <a
                        href={`https://wa.me/917042481547?text=Hi%20Rise%20Academy,%20I%20just%20submitted%20an%20admissions%20enquiry%20for%20${encodeURIComponent(formData.course)}.%20My%20name%20is%20${encodeURIComponent(formData.name)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-500 transition-colors"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>Chat Instantly on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Student or Parent Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#1e3570] bg-[#0b152d] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          Contact Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 7042481547"
                          className="w-full rounded-xl border border-[#1e3570] bg-[#0b152d] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@email.com"
                          className="w-full rounded-xl border border-[#1e3570] bg-[#0b152d] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Select Program of Interest *
                      </label>
                      <select
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        className="w-full rounded-xl border border-[#1e3570] bg-[#0b152d] px-4 py-3 text-xs text-white focus:border-amber-400 focus:outline-none"
                      >
                        <option value="School Tuition — Junior Wing (Classes 1–5)">
                          School Tuition — Junior Wing (Classes 1–5)
                        </option>
                        <option value="School Tuition — Middle Wing (Classes 6–8)">
                          School Tuition — Middle Wing (Classes 6–8)
                        </option>
                        <option value="School Tuition — Senior Wing (Classes 9–12)">
                          School Tuition — Senior Wing (Classes 9–12)
                        </option>
                        <option value="Spoken English & Communication Fluency">
                          Spoken English & Communication Fluency
                        </option>
                        <option value="Personality Development & Interview Preparation">
                          Personality Development & Interview Preparation
                        </option>
                        <option value="IELTS / PTE Academic Preparation">
                          IELTS / PTE Academic Preparation
                        </option>
                        <option value="Computer Basics & MS Office">
                          Computer Basics & MS Office
                        </option>
                        <option value="Advanced Excel & Tally ERP (GST Accounting)">
                          Advanced Excel & Tally ERP (GST Accounting)
                        </option>
                        <option value="Digital Marketing & Website Designing">
                          Digital Marketing & Website Designing
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Message / Query / Student Grade
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about the student's current grade, target goals, or questions..."
                        className="w-full rounded-xl border border-[#1e3570] bg-[#0b152d] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 py-3.5 text-xs font-bold text-slate-950 shadow-lg shadow-orange-500/25 hover:from-orange-400 hover:to-amber-500 transition-all cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Admissions Enquiry</span>
                    </button>
                    
                    <p className="text-[11px] text-center text-slate-400">
                      Or connect directly with Ravil Sir on WhatsApp:{' '}
                      <a
                        href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 font-semibold hover:underline"
                      >
                        +91 {ACADEMY_PLACEHOLDERS.phone}
                      </a>
                    </p>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
