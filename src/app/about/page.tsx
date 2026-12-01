import Image from "next/image";
import Link from "next/link";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { ArrowRight, Award, BadgeCheck, Compass, MessageSquare, Target } from "lucide-react";

export const metadata = {
  title: "About Us | Rise Academy Gurugram",
  description:
    "Learn about Rise Academy's educational philosophy, English communication mentorship, and personal attention under Ravil Sir.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0A0F1F] text-white w-full max-w-full overflow-x-hidden">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Editorial Intro Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
                Institutional Profile
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#f7f4ed] leading-[1.08]">
                Speak with Confidence. Rise with Excellence.
              </h1>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                <strong className="text-[#f7f4ed] font-semibold">Rise Academy</strong> is a premier coaching institution in Sector 110, New Palam Vihar, Gurugram. Founded with a vision to deliver genuine conceptual education, we unite spoken English fluency, school coaching (Classes 1–12), and practical digital skills under attentive mentorship.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-6 py-3 text-xs sm:text-sm font-semibold text-[#08090b] transition-colors"
                >
                  <span>Explore Our Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c89d47]/40 bg-[#0e1015] hover:border-[#c89d47] px-6 py-3 text-xs sm:text-sm font-medium text-[#f5f2eb] transition-colors"
                >
                  <span>Contact Admissions</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-[#13192B] shadow-2xl shadow-black/50">
                <Image
                  src="/images/intro-mentorship.jpg"
                  alt="Rise Academy study volumes and warm desk lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/80 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Mission, Methodology & Standards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/[0.08]">
            <div className="rounded-2xl border border-white/[0.08] bg-[#13192B] p-7 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#222B40] border border-white/[0.08] text-[#e4c57e]">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#f7f4ed]">Our Mission</h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                To build strong foundational concepts today so students succeed across board examinations, university admissions, and future professional careers tomorrow.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#13192B] p-7 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#222B40] border border-white/[0.08] text-[#e4c57e]">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#f7f4ed]">Our Methodology</h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Concept-based learning over rote memorization. We pair structured classroom instruction with weekly assessment drills and dedicated doubt resolution.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#13192B] p-7 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#222B40] border border-white/[0.08] text-emerald-400">
                <Award className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#f7f4ed]">Our Standards</h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Complete transparency, verified academic qualifications, and an unwavering commitment to the holistic intellectual growth of every learner.
              </p>
            </div>
          </div>

          {/* Founder Feature */}
          <div className="rounded-2xl border border-[#c89d47]/35 bg-[#13192B] p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-3">
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-[#181c26] border border-[#c89d47]/40 font-serif text-4xl font-semibold text-[#e4c57e]">
                  R
                </div>
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-[#f7f4ed]">Ravil Sir</h2>
                  <p className="text-xs font-semibold text-[#c89d47] uppercase tracking-widest mt-1">
                    Founder &amp; Academic Director
                  </p>
                  <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
                    <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Delhi University Alumnus • 8.5 IELTS</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4 text-sm text-stone-300 leading-relaxed">
                <p className="font-serif text-xl sm:text-2xl text-[#f7f4ed] italic leading-snug">
                  &ldquo;At Rise Academy, our guiding philosophy is personal mentorship. A student who struggles with mathematics or hesitates to speak English does not lack intelligence — they simply need individual attention, patient explanation, and an encouraging environment.&rdquo;
                </p>
                <p>
                  &ldquo;We have helped hundreds of students in Gurugram transform from anxious learners into confident scholars and articulate communicators. Our campus is open to every parent and student seeking genuine academic growth.&rdquo;
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-5 py-2.5 text-xs font-semibold text-[#08090b] transition-colors"
                  >
                    <span>Schedule Campus Visit</span>
                  </Link>
                  <a
                    href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/25 hover:bg-emerald-950/45 px-5 py-2.5 text-xs font-semibold text-emerald-400 transition-colors"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
