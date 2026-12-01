'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  Laptop,
  Languages,
  Mail,
  MapPin,
  MessageSquare,
  Navigation as NavigationIcon,
  Phone,
  Play,
  Send,
  Sparkles,
  User,
  Video,
} from 'lucide-react'

import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import { RiseAcademyLogo } from '@/components/ui/RiseAcademyLogo'
import { HorizontalCarousel } from '@/components/ui/horizontal-carousel'
import { LayeredReviewCarousel, type ReviewCardItem } from '@/components/ui/layered-review-carousel'
import { Reveal } from '@/components/ui/reveal'
import { RISE_ACADEMY_COURSE_CATEGORIES } from '@/data/mock/courses'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'
import { supabase } from '@/lib/supabase'

// 1. Existing YouTube Educational Lessons (5 Real Masterclasses)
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

// 2. Existing Rise Academy in Action — Four Official Local Videos
const RISE_ACADEMY_ACTION_VIDEOS = [
  {
    id: 'action-vid-1',
    title: 'Academy Classroom Session 1',
    category: 'Rise Academy in Action',
    driveId: '1A36TNJJjDXCh1k6ZJEWD7aNcqX0HUrqO',
    driveUrl: 'https://drive.google.com/file/d/1A36TNJJjDXCh1k6ZJEWD7aNcqX0HUrqO/view',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.00.mp4',
  },
  {
    id: 'action-vid-2',
    title: 'Academy Classroom Session 2',
    category: 'Rise Academy in Action',
    driveId: '1pPCNo6tkKZUh8FqZZIRuBMin4C4bRUhJ',
    driveUrl: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.45.mp4'.startsWith('/')
      ? 'https://drive.google.com/file/d/1pPCNo6tkKZUh8FqZZIRuBMin4C4bRUhJ/view'
      : '',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.45.mp4',
  },
  {
    id: 'action-vid-3',
    title: 'Academy Classroom Session 3',
    category: 'Rise Academy in Action',
    driveId: '1BnhkF4wDPkToxdmAjZoCy1G2NDDEPWSf',
    driveUrl: 'https://drive.google.com/file/d/1BnhkF4wDPkToxdmAjZoCy1G2NDDEPWSf/view',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.02.mp4',
  },
  {
    id: 'action-vid-4',
    title: 'Academy Classroom Session 4',
    category: 'Rise Academy in Action',
    driveId: '1mD0Lru3vZMIpohCPTtYvb6prFIP10ddC',
    driveUrl: 'https://drive.google.com/file/d/1mD0Lru3vZMIpohCPTtYvb6prFIP10ddC/view',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.09.mp4',
  },
]

// 3. Verified Google Business Profile & Documented Outcomes (No fabricated quotes)
const VERIFIED_TESTIMONIAL_CARDS: ReviewCardItem[] = [
  {
    id: 'google-verified',
    badge: 'Google Business Profile',
    headline: 'Rated 4.9 out of 5.0 by 1,002+ students and parents on Google.',
    body: 'Rise Academy holds a 4.9-star rating across 1,002 documented reviews on Google for personal mentoring, spoken English confidence, and school academic coaching in Sector 110, Gurugram.',
    sourceLabel: 'Official Google Reviews',
    sourceSublabel: ACADEMY_PLACEHOLDERS.googleRating.note,
    rating: ACADEMY_PLACEHOLDERS.googleRating.rating,
    reviewCount: ACADEMY_PLACEHOLDERS.googleRating.reviewCount,
    externalUrl: ACADEMY_PLACEHOLDERS.googleRating.mapsUrl,
    externalLabel: 'Read Reviews on Google',
  },
  {
    id: 'outcome-communication',
    badge: 'Communication & IELTS',
    headline: 'From hesitation to confident English speaking and interview clarity.',
    body: 'Students and job aspirants practice daily conversation, pronunciation, extempore speaking, and mock interviews under the mentorship of Founder Ravil Sir (Delhi University Alumnus, 8.5 IELTS).',
    sourceLabel: 'Spoken English & Personal Growth Wing',
    sourceSublabel: 'Daily Speaking Drills • Mock Interview Review',
    externalUrl: ACADEMY_PLACEHOLDERS.googleRating.mapsUrl,
    externalLabel: 'Explore Google Profile',
  },
  {
    id: 'outcome-boards',
    badge: 'CBSE & State Boards',
    headline: 'Concept-driven school foundations across Classes 1 to 12.',
    body: 'Small batch sizes ensure every student receives individual doubt clearance, NCERT line-by-line clarity, weekly diagnostic testing, and continuous parent-mentor progress updates.',
    sourceLabel: 'School & Academic Coaching Wing',
    sourceSublabel: 'Junior, Middle & Senior Wings',
    externalUrl: ACADEMY_PLACEHOLDERS.googleRating.mapsUrl,
    externalLabel: 'Explore Google Profile',
  },
  {
    id: 'outcome-digital',
    badge: 'Practical Skills Lab',
    headline: 'Hands-on Tally Prime, Advanced Excel, and digital readiness.',
    body: 'Learners train on dedicated 1-on-1 workstations covering real commercial GST ledgers, spreadsheet dashboards, office automation, and responsive web design.',
    sourceLabel: 'Computer & Digital Skills Wing',
    sourceSublabel: '1-on-1 Computer Lab Training',
    externalUrl: ACADEMY_PLACEHOLDERS.googleRating.mapsUrl,
    externalLabel: 'Explore Google Profile',
  },
]

const TEACHING_PILLARS = [
  {
    title: 'Personal Attention',
    description: 'Small batch sizes ensure every student receives dedicated faculty interaction and prompt doubt clearance.',
  },
  {
    title: 'Concept-Based Learning',
    description: 'We break complex topics into intuitive first principles so students understand the why before the how.',
  },
  {
    title: 'Regular Assessments',
    description: 'Weekly tests, chapter diagnostics, and timed pre-board simulations build true exam temperament.',
  },
  {
    title: 'Individual Tracking',
    description: 'Continuous performance monitoring and parent-mentor check-ins align home and academy guidance.',
  },
  {
    title: 'Supportive Environment',
    description: 'A disciplined, encouraging space where learners overcome hesitation and speak with confidence.',
  },
]

export default function RiseAcademyLandingPage() {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null)
  const [playingActionVideoId, setPlayingActionVideoId] = useState<string | null>(null)
  const [activeCourseTab, setActiveCourseTab] = useState('all')

  const [formSubmitted, setFormSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'Spoken English & Communication Fluency',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) return

    setSubmitting(true)
    try {
      const newLead = {
        id: `enq-${Date.now()}`,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        course: formData.course,
        message: formData.message.trim() || undefined,
        status: 'New',
        date: new Date().toISOString(),
      }

      try {
        await supabase.from('enquiries').insert({
          name: newLead.name,
          phone: newLead.phone,
          email: newLead.email || null,
          course: newLead.course,
          message: newLead.message || null,
          status: 'New',
        })
      } catch {
        // Fallback handled below
      }

      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('rise_academy_enquiries')
        const list = stored ? JSON.parse(stored) : []
        list.unshift(newLead)
        localStorage.setItem('rise_academy_enquiries', JSON.stringify(list))
      }

      setFormSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  const allPrograms = useMemo(
    () =>
      RISE_ACADEMY_COURSE_CATEGORIES.flatMap((category) =>
        category.programs.map((program) => ({
          ...program,
          categoryId: category.id,
          categoryName: category.name,
          categoryBadge: category.badge,
        }))
      ),
    []
  )

  const selectedCategory =
    activeCourseTab === 'all'
      ? null
      : RISE_ACADEMY_COURSE_CATEGORIES.find((c) => c.id === activeCourseTab) ||
        RISE_ACADEMY_COURSE_CATEGORIES[0]

  const displayedPrograms = useMemo(() => {
    if (activeCourseTab === 'all') return allPrograms
    const cat = selectedCategory || RISE_ACADEMY_COURSE_CATEGORIES[0]
    return cat.programs.map((program) => ({
      ...program,
      categoryId: cat.id,
      categoryName: cat.name,
      categoryBadge: cat.badge,
    }))
  }, [activeCourseTab, allPrograms, selectedCategory])

  return (
    <div className="min-h-screen bg-[#08090b] text-[#f5f2eb] font-sans selection:bg-[#c89d47]/30 selection:text-[#f5f2eb] flex flex-col w-full max-w-full overflow-x-hidden">
      <PublicHeader />

      {/* ========================================================
          B. CINEMATIC HERO SECTION
      ======================================================== */}
      <section className="relative isolate min-h-[88svh] flex items-center overflow-hidden border-b border-[#222633]">
        {/* Atmospheric Photography Backdrop */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-academy.jpg"
            alt="Rise Academy English communication and mentorship session"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          {/* Directional Dark Obsidian + Warm Amber Lighting Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090b] via-[#08090b]/80 to-[#08090b]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-transparent to-[#08090b]/50" />
          <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#c89d47]/12 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl space-y-7">
            <p className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#e4c57e]">
              <span className="h-[1px] w-6 bg-[#c89d47]" />
              <span>RISE ACADEMY | ENGLISH LANGUAGE &amp; PERSONAL DEVELOPMENT</span>
            </p>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-tight text-[#f7f4ed] leading-[1.06]">
              Speak with Confidence.
              <span className="block text-[#e4c57e] mt-1">
                Rise with Excellence.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-xl font-normal">
              Build your English communication skills, develop confidence, and prepare yourself for new opportunities with Rise Academy.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#courses"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-7 py-3.5 text-sm font-semibold text-[#08090b] transition-colors shadow-lg shadow-black/40"
              >
                <span>Explore Our Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c89d47]/40 bg-[#0e1015]/80 hover:border-[#c89d47] hover:bg-[#14171f] px-7 py-3.5 text-sm font-medium text-[#f5f2eb] transition-colors"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll to academy introduction"
          className="hidden sm:flex flex-col items-center gap-2 absolute z-10 bottom-6 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.2em] text-stone-400 hover:text-[#e4c57e] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#c89d47]" />
        </a>
      </section>

      {/* ========================================================
          C. ACADEMY INTRODUCTION (Editorial Split Layout)
      ======================================================== */}
      <section id="about" className="py-20 md:py-28 bg-[#0b0c10] border-b border-[#1c202c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                  Sector 110, Gurugram
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-[1.12]">
                  Strong Foundations Today. Successful Futures Tomorrow.
                </h2>
                <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-xl">
                  At <strong className="text-[#f7f4ed] font-semibold">Rise Academy</strong>, education goes beyond rote memorization. Founded by Delhi University alumnus and 8.5 IELTS scorer <strong className="text-[#f7f4ed] font-semibold">Ravil Sir</strong>, our academy unites spoken English mastery, school academic coaching (Classes 1–12), and practical computer skills under personal mentorship.
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#e4c57e] hover:text-[#f7f4ed] transition-colors group"
                  >
                    <span>Learn more about Rise Academy</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                    <BadgeCheck className="h-4 w-4" />
                    <span>{ACADEMY_PLACEHOLDERS.googleRating.rating} ★ ({ACADEMY_PLACEHOLDERS.googleRating.reviewCount} Google Reviews)</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#c89d47]/25 bg-[#101217] shadow-2xl shadow-black/50">
                  <Image
                    src="/images/intro-mentorship.jpg"
                    alt="Warm study desk and curated academic volumes at Rise Academy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090b]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <RiseAcademyLogo size={40} />
                      <div>
                        <p className="text-sm font-semibold text-[#f7f4ed]">Mentorship Under Ravil Sir</p>
                        <p className="text-xs text-stone-300">Delhi University Alumnus • 8.5 IELTS</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Alternating Row: 5 Teaching Pillars Editorial Grid + Founder Statement */}
          <Reveal delayMs={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-12 border-t border-[#1c202c]">
              <div className="lg:col-span-5 space-y-5 lg:order-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                  Founder&apos;s Perspective
                </span>
                <blockquote className="font-serif text-2xl sm:text-3xl text-[#f7f4ed] leading-snug italic">
                  &ldquo;Whether a student is preparing for board exams, working to speak English without hesitation, or learning practical accounting, we walk beside them at every step.&rdquo;
                </blockquote>
                <div className="pt-2">
                  <p className="text-sm font-semibold text-[#e4c57e]">Ravil Sir</p>
                  <p className="text-xs text-stone-400">Founder &amp; Academic Director, Rise Academy</p>
                </div>
              </div>

              <div className="lg:col-span-7 lg:order-1 divide-y divide-[#1c202c] border-y border-[#1c202c]">
                {TEACHING_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                    <h3 className="sm:w-52 shrink-0 text-sm font-semibold text-[#e4c57e]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================
          D. COURSES & PROGRAMS (Image-Led Editorial Carousel)
      ======================================================== */}
      <section id="courses" className="py-20 md:py-28 bg-[#08090b] border-b border-[#1c202c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                  Academic &amp; Career Curriculum
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-tight">
                  Courses Designed for Mastery
                </h2>
                <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                  Structured programs across Spoken English &amp; IELTS, School Tuitions (Classes 1–12), and practical Computer &amp; Tally training.
                </p>
              </div>

              <Link
                href="/courses"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#e4c57e] hover:text-[#f7f4ed] transition-colors shrink-0"
              >
                <span>View Full Course Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-10 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setActiveCourseTab('all')}
                className={`inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activeCourseTab === 'all'
                    ? 'bg-[#c89d47] text-[#08090b]'
                    : 'border border-[#252a38] bg-[#101217] text-stone-300 hover:border-[#c89d47]/50 hover:text-[#f5f2eb]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>All Programs ({allPrograms.length})</span>
              </button>

              {RISE_ACADEMY_COURSE_CATEGORIES.map((category) => {
                const isActive = activeCourseTab === category.id
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCourseTab(category.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#c89d47] text-[#08090b]'
                        : 'border border-[#252a38] bg-[#101217] text-stone-300 hover:border-[#c89d47]/50 hover:text-[#f5f2eb]'
                    }`}
                  >
                    {category.id === 'school-academics' && <GraduationCap className="h-3.5 w-3.5" />}
                    {category.id === 'spoken-english' && <Languages className="h-3.5 w-3.5" />}
                    {category.id === 'computer-digital' && <Laptop className="h-3.5 w-3.5" />}
                    <span>{category.name}</span>
                  </button>
                )
              })}
            </div>

            {/* Editorial Course Carousel */}
            <div className="mt-8">
              <HorizontalCarousel
                key={activeCourseTab}
                label="Academic programs and courses"
                desktopCols={3}
                headerLeft={
                  <p className="text-xs text-stone-400">
                    Showing <span className="text-[#e4c57e] font-semibold">{displayedPrograms.length}</span> programs
                    {selectedCategory ? ` in ${selectedCategory.name}` : ' across all wings'}
                  </p>
                }
              >
                {displayedPrograms.map((program) => (
                  <article
                    key={program.id}
                    className="group h-full flex flex-col justify-between rounded-2xl border border-[#222633] bg-[#0e1015] overflow-hidden hover:border-[#c89d47]/50 transition-colors"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-[#101217] overflow-hidden border-b border-[#1c202c]">
                        <Image
                          src={program.imagePath}
                          alt={program.imageAlt}
                          width={640}
                          height={360}
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090b]/80 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#e4c57e]">
                            {program.categoryName}
                          </span>
                          {program.classes && (
                            <span className="rounded-full border border-[#c89d47]/40 bg-[#08090b]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#f5f2eb]">
                              {program.classes}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div>
                          <p className="text-[11px] font-medium text-stone-400">{program.wingOrType}</p>
                          <h3 className="font-serif text-2xl font-semibold text-[#f7f4ed] mt-1 leading-snug">
                            {program.title}
                          </h3>
                          <p className="mt-2.5 text-xs sm:text-sm text-stone-300 leading-relaxed">
                            {program.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {program.subjectsOrModules.slice(0, 4).map((item, idx) => (
                            <span
                              key={idx}
                              className="rounded-md bg-[#14171f] border border-[#222633] px-2.5 py-1 text-[11px] text-stone-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mx-6 mb-6 pt-4 border-t border-[#1c202c] flex items-center justify-between gap-2">
                      <a
                        href={`${ACADEMY_PLACEHOLDERS.whatsappUrl}?text=${encodeURIComponent(
                          `Hi Rise Academy, I am interested in ${program.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e4c57e] hover:text-[#f7f4ed] transition-colors"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="#contact"
                        className="text-xs text-stone-400 hover:text-[#f5f2eb] transition-colors"
                      >
                        Book Consultation
                      </a>
                    </div>
                  </article>
                ))}
              </HorizontalCarousel>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================
          INSIDE OUR CLASSES — EXISTING YOUTUBE & ACADEMY VIDEOS
      ======================================================== */}
      <section id="videos" className="py-20 md:py-28 bg-[#0b0c10] border-b border-[#1c202c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                Inside Our Classes
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-tight">
                Learn With Rise Academy
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Watch featured English grammar, spoken communication, and interview lessons alongside recorded classroom moments.
              </p>
            </div>
          </Reveal>
          {/* Part 2: 4 Rise Academy in Action Official Videos */}
          <div id="academy-in-action">
            <HorizontalCarousel
              label="Rise Academy in Action official videos"
              desktopCols={4}
              headerLeft={
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#f7f4ed] flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#c89d47]" />
                    <span>Rise Academy in Action</span>
                  </h3>
                  <p className="text-xs text-stone-400">
                    Recorded classroom sessions and student practice moments in full 9:16 portrait view.
                  </p>
                </div>
              }
              headerRight={
                <span className="text-xs text-[#e4c57e] font-medium border border-[#c89d47]/30 bg-[#14171f] px-3 py-1 rounded-full">
                  4 Official Videos
                </span>
              }
            >
              {RISE_ACADEMY_ACTION_VIDEOS.map((item) => {
                const isPlaying = playingActionVideoId === item.id
                return (
                  <div
                    key={item.id}
                    className="h-full w-full rounded-2xl border border-[#222633] bg-[#0e1015] overflow-hidden flex flex-col justify-between hover:border-[#c89d47]/50 transition-colors"
                  >
                    <div className="relative w-full aspect-[9/16] bg-black overflow-hidden">
                      {isPlaying ? (
                        <video
                          src={item.localSrc}
                          controls
                          autoPlay
                          playsInline
                          preload="auto"
                          className="h-full w-full object-contain bg-black"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlayingActionVideoId(item.id)}
                          aria-label={`Play ${item.title}`}
                          className="group relative h-full w-full cursor-pointer overflow-hidden flex items-center justify-center bg-black text-left"
                        >
                          <video
                            src={`${item.localSrc}#t=0.5`}
                            preload="metadata"
                            muted
                            playsInline
                            className="h-full w-full object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 motion-reduce:transition-none"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 pointer-events-none" />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#c89d47] text-[#08090b] shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                              <Play className="h-5 w-5 fill-[#08090b] ml-0.5" />
                            </div>
                          </div>
                          <span className="absolute top-3 left-3 rounded-full bg-black/75 border border-[#c89d47]/30 px-2.5 py-0.5 text-[10px] font-semibold text-[#e4c57e] pointer-events-none">
                            Official Video
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <p className="text-[11px] text-[#c89d47] font-medium">{item.category}</p>
                        <h4 className="font-semibold text-[#f5f2eb] text-sm mt-0.5">{item.title}</h4>
                      </div>

                      <div className="pt-2 border-t border-[#1c202c] flex items-center justify-between text-xs gap-2">
                        {isPlaying ? (
                          <button
                            type="button"
                            onClick={() => setPlayingActionVideoId(null)}
                            className="text-[11px] text-stone-400 hover:text-white cursor-pointer"
                          >
                            Close Player
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPlayingActionVideoId(item.id)}
                            className="font-semibold text-[#e4c57e] hover:text-white flex items-center gap-1 text-[11px] cursor-pointer"
                          >
                            <Play className="h-3 w-3 fill-current" />
                            <span>Play Video</span>
                          </button>
                        )}
                        <a
                          href={item.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-medium text-stone-400 hover:text-[#e4c57e] transition-colors"
                        >
                          <span>Google Drive</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                )
              })}
            </HorizontalCarousel>
          </div>

          {/* Part 1: 5 Featured YouTube Lessons */}
          <div className="pt-12 border-t border-[#1c202c]">
          <HorizontalCarousel
            label="Featured YouTube video lessons"
            desktopCols={3}
            headerLeft={
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-[#f7f4ed] flex items-center gap-2">
                  <Video className="h-4 w-4 text-[#c89d47]" />
                  <span>Featured Video Lessons</span>
                </h3>
                <p className="text-xs text-stone-400">Play directly in the privacy-enhanced player or open on YouTube.</p>
              </div>
            }
            headerRight={
              <span className="hidden sm:inline-block text-xs text-[#e4c57e] font-medium">
                5 Masterclasses
              </span>
            }
          >
            {YOUTUBE_LESSONS.map((video) => {
              const isPlaying = playingVideoId === video.id
              return (
                <div
                  key={video.id}
                  className="h-full flex flex-col rounded-2xl border border-[#222633] bg-[#0e1015] overflow-hidden hover:border-[#c89d47]/50 transition-colors"
                >
                  <div className="relative aspect-video w-full bg-black">
                    {isPlaying ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingVideoId(video.id)}
                        aria-label={`Play YouTube lesson: ${video.title}`}
                        className="group relative h-full w-full cursor-pointer overflow-hidden text-left block"
                      >
                        <img
                          src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                          alt={video.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#c89d47] text-[#08090b] shadow-lg transition-transform group-hover:scale-110 motion-reduce:transition-none">
                            <Play className="h-5 w-5 fill-[#08090b] ml-0.5" />
                          </div>
                        </div>
                        <span className="absolute bottom-3 left-3 rounded-full bg-black/75 border border-[#c89d47]/30 px-2.5 py-0.5 text-[10px] font-semibold text-[#e4c57e]">
                          {video.category}
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-stone-400 mb-1">
                        <span className="text-[#c89d47] font-medium">{video.tag}</span>
                        <span className="font-mono text-[10px]">ID: {video.id}</span>
                      </div>
                      <h4 className="font-semibold text-[#f5f2eb] text-sm line-clamp-2 leading-snug">
                        {video.title}
                      </h4>
                    </div>

                    <div className="pt-3 border-t border-[#1c202c] flex items-center justify-between text-xs">
                      {isPlaying ? (
                        <button
                          type="button"
                          onClick={() => setPlayingVideoId(null)}
                          className="text-xs text-stone-400 hover:text-white cursor-pointer"
                        >
                          Close Player
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlayingVideoId(video.id)}
                          className="font-semibold text-[#e4c57e] hover:text-white flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="h-3 w-3 fill-current" />
                          <span>Play Here</span>
                        </button>
                      )}
                      <a
                        href={`https://www.youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[11px] font-medium text-stone-400 hover:text-[#e4c57e] transition-colors"
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </HorizontalCarousel>
          </div>
        </div>
      </section>

      {/* ========================================================
          E. FACULTY & ACADEMIC MENTORSHIP (Editorial Layout)
      ======================================================== */}
      <section id="faculty" className="py-20 md:py-28 bg-[#08090b] border-b border-[#1c202c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                  Faculty &amp; Mentorship
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-tight">
                  Guided by Dedicated Educators
                </h2>
                <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                  Our faculty combines conceptual rigor, attentive listening, and structured assessment across every learning wing.
                </p>
              </div>
              <Link
                href="/faculty"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#e4c57e] hover:text-[#f7f4ed] transition-colors shrink-0"
              >
                <span>Meet Our Faculty</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Featured Director Editorial Card + 3 Mentor Wings */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <article className="lg:col-span-5 rounded-2xl border border-[#c89d47]/40 bg-[#101217] p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#181c26] border border-[#c89d47]/40 text-[#e4c57e]">
                    <User className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#c89d47]">
                      Founder &amp; Academic Director
                    </span>
                    <h3 className="font-serif text-3xl font-semibold text-[#f7f4ed] mt-0.5">
                      Ravil Sir
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-medium text-[#e4c57e]">
                  English Communication, IELTS &amp; Student Mentorship
                </p>

                <p className="text-sm text-stone-300 leading-relaxed">
                  Delhi University Alumnus with an 8.5 IELTS band score. Mentors students in spoken English fluency, personality development, job interview cracking, and academic motivation.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1c202c] flex items-center justify-between text-xs text-stone-400">
                <span>Delhi University Alumnus • 8.5 IELTS</span>
                <BadgeCheck className="h-4 w-4 text-[#c89d47]" />
              </div>
            </article>

            <div className="lg:col-span-7">
              <HorizontalCarousel label="Department faculty mentors" desktopCols={3} className="h-full">
                <article className="h-full rounded-2xl border border-[#222633] bg-[#0e1015] p-6 flex flex-col justify-between hover:border-[#c89d47]/40 transition-colors">
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#14171f] border border-[#252a38] text-[#e4c57e]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c89d47]">
                        Academic Science Wing
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#f7f4ed] mt-1">
                        Senior Science &amp; Math Mentors
                      </h3>
                      <p className="text-xs text-stone-400 mt-1">
                        Physics, Chemistry, Biology &amp; Mathematics
                      </p>
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Specialized subject leads focusing on CBSE NCERT line-by-line clarity, numerical problem solving, and chapter-wise diagnostic tests for Classes 6 to 12.
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-[#1c202c] text-[11px] text-stone-400">
                    Classes 6–12 Board Specialists
                  </div>
                </article>

                <article className="h-full rounded-2xl border border-[#222633] bg-[#0e1015] p-6 flex flex-col justify-between hover:border-[#c89d47]/40 transition-colors">
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#14171f] border border-[#252a38] text-emerald-400">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c89d47]">
                        Commerce Department
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#f7f4ed] mt-1">
                        Commerce Faculty Mentors
                      </h3>
                      <p className="text-xs text-stone-400 mt-1">
                        Accountancy, Economics &amp; Business Studies
                      </p>
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Dedicated commerce educators breaking down complex journal entries, balance sheet reconciliations, micro/macro economics, and business case studies.
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-[#1c202c] text-[11px] text-stone-400">
                    Classes 11 &amp; 12 Specialized Guidance
                  </div>
                </article>

                <article className="h-full rounded-2xl border border-[#222633] bg-[#0e1015] p-6 flex flex-col justify-between hover:border-[#c89d47]/40 transition-colors">
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#14171f] border border-[#252a38] text-[#e4c57e]">
                      <Laptop className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c89d47]">
                        Computer &amp; Skills Lab
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#f7f4ed] mt-1">
                        IT &amp; Digital Skills Instructors
                      </h3>
                      <p className="text-xs text-stone-400 mt-1">
                        MS Office, Advanced Excel, Tally &amp; Web Design
                      </p>
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Practical computer trainers providing 100% hands-on lab sessions on GST invoicing, spreadsheet modeling, financial reporting, and responsive web layouts.
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-[#1c202c] text-[11px] text-stone-400">
                    Job-Ready Practical Training
                  </div>
                </article>
              </HorizontalCarousel>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          F. STUDENT TESTIMONIALS — LAYERED PERSPECTIVE CAROUSEL
      ======================================================== */}
      <section id="testimonials" className="py-20 md:py-28 bg-[#0b0c10] border-b border-[#1c202c] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                Verified Reputation
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-tight">
                What Our Students Say
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Real experiences from students who have developed their communication skills and confidence at Rise Academy.
              </p>
            </div>
          </Reveal>

          <LayeredReviewCarousel items={VERIFIED_TESTIMONIAL_CARDS} />
        </div>
      </section>

      {/* ========================================================
          G. RESULTS & ACHIEVEMENTS (Editorial Typography Layout)
      ======================================================== */}
      <section id="results" className="py-20 md:py-28 bg-[#08090b] border-b border-[#1c202c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                  Verified Outcomes
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-tight">
                  Results Built on Discipline
                </h2>
                <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                  Honest academic milestones across CBSE board exams, English fluency, IELTS preparation, and practical computer certification.
                </p>
              </div>
              <Link
                href="/results"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#e4c57e] hover:text-[#f7f4ed] transition-colors shrink-0"
              >
                <span>View Results Archive</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Large Editorial Typographic Metrics (Verified Project Constants Only) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-y border-[#1c202c]">
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#e4c57e]">
                {ACADEMY_PLACEHOLDERS.googleRating.rating}
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-stone-400">
                Google Rating (Out of 5.0)
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#f7f4ed]">
                {ACADEMY_PLACEHOLDERS.googleRating.reviewCount}
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-stone-400">
                Documented Google Reviews
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#f7f4ed]">
                8.5
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-stone-400">
                IELTS Band Mentorship
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#f7f4ed]">
                1–12
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-stone-400">
                CBSE &amp; State School Wings
              </p>
            </div>
          </div>

          {/* 3 Editorial Outcome Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c89d47]">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>School Board Academics</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#f7f4ed]">
                Consistent High Scorers in CBSE 10th &amp; 12th
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                Driven by rigorous past-year question paper drills, NCERT exemplar mastery, and timed pre-board mock exam simulations.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-stone-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Mathematics, Science &amp; Commerce streams</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Individual weakness diagnosis</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c89d47]">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Communication &amp; Careers</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#f7f4ed]">
                Fluent Speakers &amp; Job Interviews Cleared
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                Learners who once hesitated to introduce themselves express ideas fluently in interviews, seminars, and corporate teams.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-stone-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Targeted IELTS &amp; PTE preparation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Corporate mock interviews with video review</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c89d47]">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Digital Skills &amp; IT</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#f7f4ed]">
                Practical Tally &amp; Excel Certified
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                Graduates operate accounting software, manage GST billing, build executive spreadsheets, and design modern websites independently.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-stone-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Hands-on practice on real ledgers</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Practical skill credentials</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          I. FINAL CALL TO ACTION BANNER
      ======================================================== */}
      <section className="relative isolate overflow-hidden py-20 md:py-24 border-b border-[#1c202c]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-academy.jpg"
            alt="Rise Academy classroom atmosphere"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08090b] via-[#08090b]/80 to-[#08090b]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-tight">
            Your Journey to Better English Starts Here.
          </h2>
          <p className="text-sm sm:text-base text-stone-300 max-w-xl mx-auto leading-relaxed">
            Take the next step toward stronger communication skills and greater confidence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-7 py-3.5 text-sm font-semibold text-[#08090b] transition-colors"
            >
              <span>Explore Courses</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#c89d47]/45 bg-[#0e1015]/85 hover:border-[#c89d47] px-7 py-3.5 text-sm font-medium text-[#f5f2eb] transition-colors"
            >
              <span>Contact Rise Academy</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          CONTACT, GOOGLE MAPS & ADMISSIONS ENQUIRY SECTION
      ======================================================== */}
      <section id="contact" className="py-20 md:py-28 bg-[#0b0c10]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
              Campus &amp; Admissions
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#f7f4ed] leading-tight">
              Visit Our Academy or Enquire Today
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Visit Rise Academy in Sector 110, New Palam Vihar, Gurugram, meet Ravil Sir and our faculty, and plan your learning roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Map + Direct Contact */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl border border-[#222633] bg-[#0e1015] overflow-hidden">
                <div className="p-4 border-b border-[#1c202c] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#f5f2eb]">
                    <MapPin className="h-4 w-4 text-[#c89d47]" />
                    <span>Official Location Map</span>
                  </div>
                  <a
                    href={ACADEMY_PLACEHOLDERS.googleRating.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#e4c57e] hover:underline"
                  >
                    <span>Get Directions</span>
                    <NavigationIcon className="h-3 w-3" />
                  </a>
                </div>

                <div className="aspect-[16/10] w-full bg-[#101217]">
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

                <div className="p-4 border-t border-[#1c202c] text-xs text-stone-300 flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#c89d47] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#f5f2eb]">A-117, Bajghera Road, New Palam Vihar</strong>
                    <p className="text-stone-400">Block B, Chowk, Sector 110, Gurugram, Haryana 122017, India.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                  className="rounded-xl border border-[#222633] bg-[#0e1015] p-4 flex items-center gap-3 hover:border-[#c89d47]/50 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14171f] border border-[#252a38] text-[#e4c57e]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-stone-400 uppercase tracking-wider">Call Directly</p>
                    <p className="text-xs font-semibold text-[#f5f2eb]">{ACADEMY_PLACEHOLDERS.phoneFormatted}</p>
                  </div>
                </a>

                <a
                  href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-emerald-500/30 bg-[#0e1015] p-4 flex items-center gap-3 hover:border-emerald-500/60 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-emerald-400 uppercase tracking-wider">WhatsApp Chat</p>
                    <p className="text-xs font-semibold text-[#f5f2eb]">Instant Response</p>
                  </div>
                </a>

                <a
                  href={`mailto:${ACADEMY_PLACEHOLDERS.email}`}
                  className="rounded-xl border border-[#222633] bg-[#0e1015] p-4 flex items-center gap-3 hover:border-[#c89d47]/50 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14171f] border border-[#252a38] text-[#e4c57e]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[11px] text-stone-400 uppercase tracking-wider">Official Email</p>
                    <p className="text-xs font-semibold text-[#f5f2eb] truncate">{ACADEMY_PLACEHOLDERS.email}</p>
                  </div>
                </a>

                <div className="rounded-xl border border-[#222633] bg-[#0e1015] p-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14171f] border border-[#252a38] text-[#e4c57e]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-stone-400 uppercase tracking-wider">Office Hours</p>
                    <p className="text-xs font-semibold text-[#f5f2eb]">Mon – Sat: 8 AM – 8 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Admissions Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#c89d47]/35 bg-[#0e1015] p-6 sm:p-8 shadow-2xl shadow-black/40">
                <div className="space-y-1.5 mb-6">
                  <span className="text-xs font-semibold text-[#c89d47] uppercase tracking-widest">
                    Fast-Track Admissions
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f7f4ed]">
                    Submit an Enquiry
                  </h3>
                  <p className="text-xs text-stone-400">
                    Share your learning goals and our coordinator will schedule a trial session or campus consultation.
                  </p>
                </div>

                {formSubmitted ? (
                  <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/25 p-6 text-center space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-[#08090b] mx-auto">
                      <Check className="h-6 w-6 stroke-[2.5]" />
                    </div>
                    <h4 className="font-serif text-2xl font-semibold text-[#f7f4ed]">Enquiry Received</h4>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      Thank you, <strong className="text-white">{formData.name}</strong>. We have logged your enquiry for <strong className="text-[#e4c57e]">{formData.course}</strong>. Our counselor will reach out at <strong className="text-white">{formData.phone}</strong> shortly.
                    </p>
                    <a
                      href={`${ACADEMY_PLACEHOLDERS.whatsappUrl}?text=${encodeURIComponent(
                        `Hi Rise Academy, I just submitted an admissions enquiry for ${formData.course}. My name is ${formData.name}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Chat Instantly on WhatsApp</span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="home-enquiry-name" className="block text-xs font-medium text-stone-300 mb-1.5">
                        Student or Parent Name *
                      </label>
                      <input
                        id="home-enquiry-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="home-enquiry-phone" className="block text-xs font-medium text-stone-300 mb-1.5">
                          Contact Phone Number *
                        </label>
                        <input
                          id="home-enquiry-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 7042481547"
                          className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="home-enquiry-email" className="block text-xs font-medium text-stone-300 mb-1.5">
                          Email Address (Optional)
                        </label>
                        <input
                          id="home-enquiry-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@email.com"
                          className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="home-enquiry-course" className="block text-xs font-medium text-stone-300 mb-1.5">
                        Select Program of Interest *
                      </label>
                      <select
                        id="home-enquiry-course"
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] focus:border-[#c89d47] focus:outline-none"
                      >
                        <option value="Spoken English & Communication Fluency">
                          Spoken English &amp; Communication Fluency
                        </option>
                        <option value="Personality Development & Interview Preparation">
                          Personality Development &amp; Interview Preparation
                        </option>
                        <option value="IELTS / PTE Academic Preparation">
                          IELTS / PTE Academic Preparation
                        </option>
                        <option value="School Tuition — Junior Wing (Classes 1–5)">
                          School Tuition — Junior Wing (Classes 1–5)
                        </option>
                        <option value="School Tuition — Middle Wing (Classes 6–8)">
                          School Tuition — Middle Wing (Classes 6–8)
                        </option>
                        <option value="School Tuition — Senior Wing (Classes 9–12)">
                          School Tuition — Senior Wing (Classes 9–12)
                        </option>
                        <option value="Computer Basics & MS Office">
                          Computer Basics &amp; MS Office
                        </option>
                        <option value="Advanced Excel & Tally ERP (GST Accounting)">
                          Advanced Excel &amp; Tally ERP (GST Accounting)
                        </option>
                        <option value="Digital Marketing & Website Designing">
                          Digital Marketing &amp; Website Designing
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="home-enquiry-message" className="block text-xs font-medium text-stone-300 mb-1.5">
                        Message / Student Grade
                      </label>
                      <textarea
                        id="home-enquiry-message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your learning goals or questions..."
                        className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] py-3.5 text-xs font-semibold text-[#08090b] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? 'Submitting...' : 'Submit Admissions Enquiry'}</span>
                    </button>

                    <p className="text-[11px] text-center text-stone-400">
                      Or connect directly with Ravil Sir on WhatsApp:{' '}
                      <a
                        href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 font-semibold hover:underline"
                      >
                        {ACADEMY_PLACEHOLDERS.phoneFormatted}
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
