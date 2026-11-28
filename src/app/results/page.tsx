import Link from 'next/link'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'
import { Award, CheckCircle2, ShieldCheck, ArrowRight, Check } from 'lucide-react'

export const metadata = {
  title: 'Academic Results & Merit Archive | Rise Academy Gurugram',
  description: 'Verified academic performance, board results, and student fluency milestones at Rise Academy Gurugram.',
}

export default function ResultsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070d1e] text-slate-100">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3.5 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">
              Verified Merit Records
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Academic Results & Milestones
            </h1>
            <p className="mt-3 text-base text-slate-300">
              Rise Academy is dedicated to complete verification and transparency. We present real student progress and examination outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-3xl border border-[#1e3570] bg-[#0b152d] p-8 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/20 text-orange-400">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">CBSE Board Academics</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Consistent distinction marks across Class 10 & 12 Board Exams in Science, Mathematics, English, Accountancy, and Economics.
              </p>
              <ul className="pt-2 border-t border-[#162652] space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Deep NCERT & exemplar conceptual drill</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Comprehensive board pre-exam simulations</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-[#1e3570] bg-[#0b152d] p-8 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Fluency & IELTS / PTE</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Empowering students with natural English conversation fluency and high IELTS / PTE band performance under Ravil Sir's 8.5 band mentorship.
              </p>
              <ul className="pt-2 border-t border-[#162652] space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Mock job interviews with video evaluation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Elimination of spoken hesitation</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-[#1e3570] bg-[#0b152d] p-8 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Practical Computer & Tally</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Real-world employment readiness in GST accounting, financial spreadsheets, website designing, and digital office productivity.
              </p>
              <ul className="pt-2 border-t border-[#162652] space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>100% hands-on computer lab training</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Practical skill certificates upon evaluation</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 px-6 py-3.5 text-xs font-bold text-slate-950 shadow-md hover:from-orange-400 hover:to-amber-500 transition-all"
            >
              <span>Enquire for Next Academic Batch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
