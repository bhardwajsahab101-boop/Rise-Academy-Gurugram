'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  Heart,
  Laptop,
  MessageCircle,
  Play,
  Users,
} from 'lucide-react'

function InstagramGlyph({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import { LayeredReviewCarousel, type ReviewCardItem } from '@/components/ui/layered-review-carousel'
import { Reveal } from '@/components/ui/reveal'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'
import { supabase } from '@/lib/supabase'

const COURSE_OVERVIEW_CARDS = [
  {
    id: 'school-tuition',
    title: 'School Tuition',
    description: 'Classes 1st–12th in three wings: Junior (1–5), Middle (6–8) and Senior (9–12).',
    chips: [
      'Mathematics',
      'Science',
      'English',
      'Social Science',
      'Accountancy',
      'Economics',
      'Business Studies',
    ],
    href: '/courses#junior-wing',
    cta: 'More about School Tuition',
    icon: BookOpen,
  },
  {
    id: 'spoken-english',
    title: 'Spoken English & Personal Growth',
    description:
      'Speak fluently, present yourself with confidence, and prepare for interviews and English tests.',
    chips: [
      'Spoken English',
      'Personality Development',
      'Interview Preparation',
      'IELTS',
      'PTE',
    ],
    href: '/courses#spoken-english',
    cta: 'More about Spoken English & Personal Growth',
    icon: MessageCircle,
  },
  {
    id: 'computer-digital',
    title: 'Computer & Digital Skills',
    description:
      'Hands-on computer lab courses for students, job seekers, and working professionals.',
    chips: [
      'MS Office',
      'Advanced Excel',
      'Tally Prime',
      'Digital Marketing',
      'Website Designing',
    ],
    href: '/courses#computer-digital',
    cta: 'More about Computer & Digital Skills',
    icon: Laptop,
  },
]

const WHY_RISE_PILLARS = [
  {
    title: 'Personal attention',
    description: 'Teachers make sure no student is left behind.',
  },
  {
    title: 'Concept-based learning',
    description: 'Understanding first, not rote memorisation.',
  },
  {
    title: 'Regular tests & assessments',
    description: 'Frequent tests show what is learnt and what needs work.',
  },
  {
    title: 'Individual progress tracking',
    description: "Each student's progress is followed closely.",
  },
  {
    title: 'Supportive environment',
    description: 'A friendly place where students feel free to ask questions.',
  },
]

const YOUTUBE_LESSONS = [
  {
    id: '6Qjb3TuPw1g',
    title: 'Top 100 idioms and phrases for SSC CGL 2026 and CUET',
  },
  {
    id: 'oTGJlZsUFpw',
    title: 'Figures of speech for SSC CGL 2026 and CUET English',
  },
  {
    id: 'S8ioBIN3x4w',
    title: 'How to crack any job interview',
  },
  {
    id: '3ScxaQTAc5Y',
    title: 'Subject verb agreement — Full chapter',
  },
  {
    id: 'otpJTtVt_34',
    title: 'Sentence starters — Must watch for everyone',
  },
]

const RISE_ACADEMY_ACTION_VIDEOS = [
  {
    id: 'action-vid-1',
    title: 'Student experience at Rise Academy',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.00.mp4',
  },
  {
    id: 'action-vid-2',
    title: 'Parent feedback at the academy',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.05.45.mp4',
  },
  {
    id: 'action-vid-3',
    title: 'Classroom speaking session',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.02.mp4',
  },
  {
    id: 'action-vid-4',
    title: 'Confidence building in class',
    localSrc: '/videos/WhatsApp%20Video%202026-11-27%20at%2021.06.09.mp4',
  },
]

const STUDENT_REVIEW_DECK: ReviewCardItem[] = [
  {
    id: 'rev-sanjay',
    badge: '5.0 ★',
    headline: 'Noticeable improvement in confidence and fluency',
    body: 'I joined the academy to improve my English speaking and communication skills, and I have seen a noticeable improvement in my confidence and fluency.',
    sourceLabel: 'Sanjay Vashist',
    sourceSublabel: 'Google review',
    rating: '5.0',
  },
  {
    id: 'rev-vinit',
    badge: '5.0 ★',
    headline: 'Best spoken English coaching center in Gurgaon',
    body: 'Best spoken English coaching center in Gurgaon. The best place for improvement of overall English and personality development.',
    sourceLabel: 'Vinit Rana',
    sourceSublabel: 'Google review',
    rating: '5.0',
  },
  {
    id: 'rev-google-summary',
    badge: '4.9 ★ Average',
    headline: 'Rated 4.9 across 1,001+ Google reviews',
    body: 'Rise Academy holds a 4.9-star rating across 1,001+ reviews on Google for spoken English fluency, school coaching (Classes 1–12), and 1-on-1 computer training in Sector 110, Gurugram.',
    sourceLabel: 'Verified Google Profile',
    sourceSublabel: 'Sector 110, Gurugram',
    rating: '4.9',
  },
  {
    id: 'rev-mentorship',
    badge: '5.0 ★',
    headline: 'Personal mentorship from Ravil Sir',
    body: 'Ravil sir is definitely the best mentor of my life. Every concept is explained clearly and students practice speaking every day without hesitation.',
    sourceLabel: 'Academy Student',
    sourceSublabel: 'Google review',
    rating: '5.0',
  },
]

const INSTAGRAM_HIGHLIGHTS = [
  { label: 'New Joiners', icon: Users, accent: 'from-[#8D1D1D] to-[#4B1010]' },
  { label: 'Be Fit', icon: Dumbbell, accent: 'from-[#8D1D1D] to-[#4B1010]' },
  { label: 'Family', icon: Heart, accent: 'from-[#8D1D1D] to-[#4B1010]' },
  { label: 'Faculties', icon: GraduationCap, accent: 'from-[#8D1D1D] to-[#4B1010]' },
]

export default function RiseAcademyLandingPage() {
  const [phoneInput, setPhoneInput] = useState('')
  const [callbackSaving, setCallbackSaving] = useState(false)
  const [callbackSubmitted, setCallbackSubmitted] = useState(false)
  const [callbackError, setCallbackError] = useState('')

  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null)
  const [playingActionVideoId, setPlayingActionVideoId] = useState<string | null>(null)

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const cleaned = phoneInput.trim()
    if (!cleaned || cleaned.replace(/\D/g, '').length < 8) {
      setCallbackError('Please enter a valid phone number.')
      return
    }

    setCallbackError('')
    setCallbackSaving(true)

    try {
      const newLead = {
        id: `enq-${Date.now()}`,
        name: 'Callback Request',
        phone: cleaned,
        course: 'Callback Request',
        status: 'New',
        date: new Date().toISOString(),
      }

      try {
        await supabase.from('enquiries').insert({
          name: newLead.name,
          phone: newLead.phone,
          course: newLead.course,
          status: 'New',
        })
      } catch {
        // Graceful fallback to localStorage below
      }

      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('rise_academy_enquiries')
        const list = stored ? JSON.parse(stored) : []
        list.unshift(newLead)
        localStorage.setItem('rise_academy_enquiries', JSON.stringify(list))
      }

      setCallbackSubmitted(true)
    } finally {
      setCallbackSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0F1F] text-white flex flex-col selection:bg-[#C84B1D]/30 selection:text-white">
      <PublicHeader />

      {/* ========================================================
          1. SUNLIT FOREST HERO + CALLBACK + FROSTED PROOF CARDS
      ======================================================== */}
      <section className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24">
        {/* Background Sunlit Forest Photography */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/hero-forest.jpg"
            alt="Warm sunlit redwood forest mist backdrop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right-top"
          />
        </div>

        {/* Soft Top Light Scrim for High-Contrast Dark Charcoal Headline + Bottom Seamless Transition to #0A0F1F */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#EFE3D1]/65 via-[#C4AF94]/25 to-[#0A0F1F]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 -z-10 bg-gradient-to-b from-transparent to-[#0A0F1F]"
        />

        <div className="mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {/* Headline Block */}
          <div className="max-w-xl lg:max-w-2xl space-y-2.5 pt-2 sm:pt-6">
            <p className="text-sm sm:text-base font-medium text-[#2A221B]">
              Rise Academy, coaching in Sector 110, Gurugram
            </p>
            <h1 className="text-[2.1rem] sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#14110F]">
              Strong foundations today. Successful futures tomorrow.
            </h1>
          </div>

          {/* Callback Phone Form */}
          <div id="hero-callback" className="max-w-md lg:max-w-lg scroll-mt-24">
            {callbackSubmitted ? (
              <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-white/60 p-5 text-[#14110F] shadow-lg flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#12B77A] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold">Callback requested</p>
                  <p className="text-xs text-[#2A221B]">
                    Our team will call <span className="font-semibold">{phoneInput}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCallbackSubmitted(false)
                      setPhoneInput('')
                    }}
                    className="text-xs font-semibold text-[#C84B1D] hover:underline cursor-pointer pt-1"
                  >
                    Submit another number
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-3">
                <input
                  type="tel"
                  inputMode="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => {
                    setPhoneInput(e.target.value)
                    if (callbackError) setCallbackError('')
                  }}
                  placeholder="Your phone number"
                  aria-label="Your phone number"
                  className="w-full rounded-full bg-white px-6 py-4 text-sm sm:text-base text-[#14110F] placeholder:text-stone-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C84B1D]"
                />
                {callbackError && (
                  <p className="text-xs font-medium text-[#8B1D0F] px-3">{callbackError}</p>
                )}
                <button
                  type="submit"
                  disabled={callbackSaving}
                  className="w-full rounded-full bg-[#C84B1D] hover:bg-[#B24016] disabled:opacity-60 px-6 py-4 text-sm sm:text-base font-semibold text-white shadow-md shadow-black/20 transition-colors cursor-pointer"
                >
                  {callbackSaving ? 'Requesting callback...' : 'Get a call back'}
                </button>
              </form>
            )}
          </div>

          {/* Two Frosted Glass Proof Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1">
            <div className="md:col-span-5 rounded-3xl bg-[#DFD2C0]/62 backdrop-blur-md border border-white/30 p-6 text-[#14110F] shadow-lg shadow-black/15 flex flex-col justify-between">
              <p className="text-3xl sm:text-4xl font-bold tracking-tight">1,001+</p>
              <p className="mt-4 text-sm text-[#2A221B] leading-snug">
                Google reviews from our students, rated 4.9 on average.
              </p>
            </div>

            <div className="md:col-span-7 rounded-3xl bg-[#D1C1AD]/52 backdrop-blur-md border border-white/25 p-6 text-[#14110F] shadow-lg shadow-black/15 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#14110F] text-xs font-bold text-white">
                    G
                  </span>
                  <span className="text-sm font-semibold text-[#14110F]">Google Review</span>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#1F1A16]">
                  “Best spoken English coaching center in Gurgaon. The best place for improvement of
                  overall English and personality development.”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8D857B]/45 text-xs font-semibold text-[#14110F]">
                  V
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#14110F] leading-tight">Vinit Rana</p>
                  <p className="text-xs text-[#2A221B]/80">Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. OUR COURSES
      ======================================================== */}
      <section id="courses" className="py-14 sm:py-20 bg-[#0A0F1F]">
        <div className="mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Our courses
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#9BA5BA]">
              Rise Academy (राइज़ एकेडमी) is a coaching centre at A-117, Bajghera Road, New Palam
              Vihar, Sector 110, Gurugram. It offers school tuition for Classes 1 to 12, spoken
              English, personality development, interview preparation, IELTS and PTE coaching, and
              computer courses including MS Office, Advanced Excel, Tally, digital marketing and
              website designing. Students rate it 4.9 out of 5 on Google across 1,001 reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {COURSE_OVERVIEW_CARDS.map((card, index) => {
              const Icon = card.icon
              return (
                <Reveal key={card.id} delayMs={index * 90} className="h-full">
                  <article className="h-full rounded-3xl bg-[#13192B] border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-white/20 hover:-translate-y-1 transition-all duration-300">
                    <div className="space-y-4">
                      <Icon className="h-6 w-6 text-[#E0A229]" />
                      <div className="space-y-2">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                          {card.title}
                        </h3>
                        <p className="text-sm text-[#9BA5BA] leading-relaxed">{card.description}</p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {card.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full bg-[#222B40] px-3.5 py-1.5 text-xs font-medium text-[#DCE4F2]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#E0A229] transition-colors"
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. WHAT STUDENTS AND PARENTS SAY (9:16 REEL VIDEOS)
      ======================================================== */}
      <section id="academy-in-action" className="py-14 sm:py-20 bg-[#0A0F1F]">
        <div className="mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-7">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              What students and parents say
            </h2>
            <p className="text-sm sm:text-base text-[#9BA5BA] leading-relaxed">
              Rise Academy students and parents talk about their experience, filmed at the academy.
            </p>
          </div>

          <div
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {RISE_ACADEMY_ACTION_VIDEOS.map((vid) => {
              const isPlaying = playingActionVideoId === vid.id
              return (
                <article
                  key={vid.id}
                  className="relative w-[72vw] sm:w-[260px] aspect-[9/16] shrink-0 snap-start rounded-3xl overflow-hidden bg-[#13192B] border border-white/[0.1] shadow-xl shadow-black/50"
                >
                  {isPlaying ? (
                    <video
                      src={vid.localSrc}
                      controls
                      autoPlay
                      playsInline
                      preload="auto"
                      className="h-full w-full object-cover bg-black"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingActionVideoId(vid.id)}
                      aria-label={`Play ${vid.title}`}
                      className="group relative h-full w-full cursor-pointer block text-left"
                    >
                      <video
                        src={`${vid.localSrc}#t=0.5`}
                        preload="metadata"
                        muted
                        playsInline
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm text-white shadow-xl transition-transform group-hover:scale-110">
                          <Play className="h-6 w-6 fill-white ml-0.5" />
                        </div>
                      </div>
                      <div className="absolute bottom-5 left-4 flex items-center gap-1.5 text-[10px] font-medium text-white/85 pointer-events-none">
                        <InstagramGlyph className="h-3.5 w-3.5" />
                        <span>@RISEACADEMYENGLISH</span>
                      </div>
                    </button>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. WHY RISE ACADEMY
      ======================================================== */}
      <section id="about" className="relative py-14 sm:py-20 bg-[#0A0F1F] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-[#C84B1D]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-6">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Why Rise Academy
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 py-2">
            {WHY_RISE_PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delayMs={index * 90}
                scrollUpward={true}
                scrollStrength={28 + index * 6}
                className={index === WHY_RISE_PILLARS.length - 1 ? 'md:col-span-2' : ''}
              >
                <div className="h-full rounded-2xl bg-[#13192B]/90 border border-white/[0.07] px-5 py-5 space-y-1.5 hover:border-white/20 transition-colors">
                  <h3 className="text-base sm:text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-sm text-[#9BA5BA] leading-relaxed">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. MEET THE FOUNDER (RAVIL SIR)
      ======================================================== */}
      <section id="faculty" className="py-14 sm:py-20 bg-[#0A0F1F]">
        <div className="mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-5">
          <Reveal>
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#D9A136]">Meet the founder</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Ravil Sir</h2>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <article className="rounded-3xl bg-[#131A2D] border border-white/[0.08] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="relative h-24 w-24 shrink-0 rounded-full overflow-hidden border border-white/15 bg-[#0D1221]">
                <Image
                  src="/images/ravil-sir-instagram.jpg"
                  alt="Ravil Sir — Founder of Rise Academy"
                  fill
                  sizes="96px"
                  className="object-cover object-center"
                />
              </div>

              <p className="text-sm sm:text-base text-[#DCE4F2] leading-relaxed max-w-2xl">
                Ravil Sir founded Rise Academy and UniKids School. A Delhi University alumnus with an
                IELTS band score of 8.5, he teaches spoken English, grammar and exam English
                himself: the classes below are his.
              </p>
            </div>

            <blockquote className="border-l-2 border-white/25 pl-4 space-y-1">
              <p className="text-sm sm:text-[15px] text-[#DCE4F2]">
                “Ravil sir is definitely the best mentor of my life.”
              </p>
              <footer className="text-xs text-[#8D97AF]">Vinit Rana, Google review</footer>
            </blockquote>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ========================================================
          6. INSIDE OUR CLASSES (YOUTUBE LESSONS)
      ======================================================== */}
      <section id="videos" className="relative py-14 sm:py-20 bg-[#0A0F1F] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-[#C84B1D]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-7">
          <Reveal>
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Inside our classes
              </h2>
              <p className="text-sm sm:text-base text-[#9BA5BA] leading-relaxed">
                Real classes with Ravil Sir: spoken English, grammar, and preparation for SSC CGL,
                CUET and job interviews.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {YOUTUBE_LESSONS.map((video, index) => {
              const isPlaying = playingVideoId === video.id
              return (
                <Reveal key={video.id} delayMs={index * 70}>
                  <article className="rounded-3xl bg-[#13192B] border border-white/[0.08] overflow-hidden flex flex-col hover:border-white/20 transition-colors">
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
                        aria-label={`Play ${video.title}`}
                        className="group relative h-full w-full cursor-pointer overflow-hidden block"
                      >
                        <img
                          src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                          alt={video.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/65 backdrop-blur-sm text-white shadow-xl transition-transform group-hover:scale-110">
                            <Play className="h-5 w-5 fill-white ml-0.5" />
                          </div>
                        </div>
                      </button>
                    )}
                  </div>

                  <div className="px-5 py-4">
                    <h3 className="text-sm sm:text-base font-medium text-[#E2E8F5] leading-snug">
                      {video.title}
                    </h3>
                  </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <div>
            <a
              href={ACADEMY_PLACEHOLDERS.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#22293C] hover:bg-[#2C354E] border border-white/[0.08] px-6 py-3.5 text-sm font-medium text-white transition-colors"
            >
              Watch more classes on YouTube
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. WHAT OUR STUDENTS SAY (STACKED GOOGLE REVIEW DECK)
      ======================================================== */}
      <section id="testimonials" className="relative py-14 sm:py-20 bg-[#0A0F1F] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-[#D9A136]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#D9A136]">
                4.9 ★ from 1,001 Google reviews
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                What our students say
              </h2>
              <p className="text-sm sm:text-base text-[#9BA5BA] leading-relaxed">
                Real reviews from Rise Academy students on Google. Swipe the top card, tap one behind
                it, or use the arrow keys.
              </p>
              <div className="pt-2">
                <a
                  href={ACADEMY_PLACEHOLDERS.googleRating.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#22293C] hover:bg-[#2C354E] border border-white/[0.08] px-5 py-3 text-sm font-medium text-white transition-colors"
                >
                  Read all 1,001 reviews on Google
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <LayeredReviewCarousel items={STUDENT_REVIEW_DECK} />
          </Reveal>
        </div>
      </section>

      {/* ========================================================
          8. FOLLOW US ON INSTAGRAM (@RISEACADEMYENGLISH)
      ======================================================== */}
      <section id="instagram" className="relative py-14 sm:py-20 bg-[#0A0F1F] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-[#C84B1D]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl lg:max-w-5xl px-5 sm:px-6 lg:px-8 space-y-6">
          <Reveal>
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-[#D9A136]">@riseacademyenglish</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Follow us on Instagram
              </h2>
              <p className="text-sm sm:text-base text-[#9BA5BA] leading-relaxed">
                Classes, new joiners, our faculty and everyday life at Rise Academy, posted by Ravil
                Sir and the team.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="max-w-md rounded-3xl bg-[#0D111E] border border-white/[0.08] p-6 space-y-5 shadow-2xl shadow-black/50">
            {/* IG Handle Header */}
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <InstagramGlyph className="h-4.5 w-4.5 text-white" />
              <span>riseacademyenglish</span>
            </div>

            {/* Avatar + Stats */}
            <div className="flex items-center gap-5">
              <div className="rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2.5px] shrink-0">
                <div className="relative h-20 w-20 rounded-full overflow-hidden bg-[#0D111E] border-2 border-[#0D111E]">
                  <Image
                    src="/images/ravil-sir-instagram.jpg"
                    alt="Rise Academy @riseacademyenglish profile avatar"
                    fill
                    sizes="80px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <p className="text-sm font-semibold text-white">Rise Academy</p>
                <div className="grid grid-cols-3 gap-2 text-left">
                  <div>
                    <p className="text-sm font-bold text-white">277</p>
                    <p className="text-xs text-[#8D97AF]">posts</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">994</p>
                    <p className="text-xs text-[#8D97AF]">followers</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">324</p>
                    <p className="text-xs text-[#8D97AF]">following</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-1.5 text-xs sm:text-sm">
              <p className="text-[#8D97AF]">Education</p>
              <ul className="space-y-1 text-[#E2E8F5]">
                <li>🎓 Educator | Entrepreneur</li>
                <li>🚀 Founder — Rise Academy</li>
                <li>🌱 Founder — UniKids School</li>
                <li>🏆 8.5 IELTS | 🎓 Delhi University Alumni</li>
              </ul>
            </div>

            {/* IG Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="https://www.instagram.com/riseacademyenglish/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-xl bg-[#4B5DF7] hover:bg-[#3F51E6] py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                Follow
              </a>
              <a
                href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-xl bg-[#1C2234] hover:bg-[#252D43] py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                Message
              </a>
            </div>

            {/* Story Highlights */}
            <div className="grid grid-cols-4 gap-3 pt-1">
              {INSTAGRAM_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex flex-col items-center gap-1.5 text-center">
                    <div className="rounded-full border border-white/20 p-[2px]">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b ${item.accent} text-[#E0A229]`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                    <span className="text-[11px] text-[#DCE4F2] truncate w-full">{item.label}</span>
                  </div>
                )
              })}
            </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
