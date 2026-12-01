import Link from "next/link";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Academic Results & Merit Archive | Rise Academy Gurugram",
  description:
    "Verified academic performance, board results, and student fluency milestones at Rise Academy Gurugram.",
};

export default function ResultsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08090b] text-[#f5f2eb] w-full max-w-full overflow-x-hidden">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
              Verified Merit Records
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f7f4ed] tracking-tight">
              Academic Results &amp; Milestones
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Rise Academy is dedicated to complete transparency. We present verified milestones across school boards, English fluency, and practical digital skills.
            </p>
          </div>

          {/* Large Editorial Typographic Figures */}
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

          {/* 3 Achievement Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c89d47]">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>School Board Academics</span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#f7f4ed]">
                CBSE Board Academics
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Consistent distinction marks across Class 10 &amp; 12 Board Exams in Science, Mathematics, English, Accountancy, and Economics.
              </p>
              <ul className="pt-2 space-y-2 text-xs text-stone-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Deep NCERT &amp; exemplar conceptual drill</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Comprehensive board pre-exam simulations</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c89d47]">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Communication &amp; Careers</span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#f7f4ed]">
                Fluency &amp; IELTS / PTE
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Empowering students with natural English conversation fluency and high IELTS / PTE band performance under Ravil Sir&apos;s 8.5 band mentorship.
              </p>
              <ul className="pt-2 space-y-2 text-xs text-stone-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Mock job interviews with video evaluation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Elimination of spoken hesitation</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c89d47]">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Digital Skills &amp; IT</span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#f7f4ed]">
                Practical Computer &amp; Tally
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Real-world employment readiness in GST accounting, financial spreadsheets, website designing, and digital office productivity.
              </p>
              <ul className="pt-2 space-y-2 text-xs text-stone-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>100% hands-on computer lab training</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#c89d47]" />
                  <span>Practical skill certificates upon evaluation</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-7 py-3.5 text-xs sm:text-sm font-semibold text-[#08090b] transition-colors"
            >
              <span>Enquire for Next Academic Batch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
