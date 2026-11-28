import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { Target, Compass, Award, Users, BookOpen, FileCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us | Rise Academy Gurugram",
  description: "Learn about Rise Academy's educational philosophy, personal attention, and leadership under Ravil Sir.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070d1e] text-slate-100">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider">
              Institutional Profile
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              About Rise Academy
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              <strong className="text-white font-semibold">Rise Academy</strong> is a premier coaching academy located at Sector 110, New Palam Vihar, Gurugram. Founded with a vision to deliver genuine conceptual education, our institution focuses on academic rigor, personal mentorship, spoken communication confidence, and modern digital career skills.
            </p>
          </div>

          {/* Academic Pillars */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-[#1e3570] bg-[#0b152d] p-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Mission</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                To build strong foundational concepts today so students succeed across board examinations, university admissions, and future professional careers tomorrow.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#0b152d] p-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Methodology</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Concept-based learning over rote memorization. We pair structured classroom instruction with weekly assessment drills and dedicated doubt resolution.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1e3570] bg-[#0b152d] p-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Standards</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Complete transparency, verified academic qualifications, and an unwavering commitment to the holistic intellectual development of every child.
              </p>
            </div>
          </div>

          {/* Founder Section */}
          <div className="mt-16 rounded-3xl border border-amber-500/40 bg-gradient-to-r from-[#070d1e] via-[#0b152d] to-[#101d3f] p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 text-center lg:text-left">
                <div className="inline-flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 font-black text-3xl shadow-xl shadow-orange-500/20 mb-4">
                  R
                </div>
                <h3 className="text-2xl font-bold text-white">Ravil Sir</h3>
                <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mt-1">Founder & Academic Director</p>
                <p className="text-xs text-slate-400 mt-1">Delhi University Alumnus • 8.5 IELTS</p>
              </div>

              <div className="lg:col-span-8 space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  "At Rise Academy, our guiding philosophy is personal mentorship. A student who struggles with mathematics or hesitates to speak English does not lack intelligence — they simply need individual attention, patient explanation, and an encouraging environment."
                </p>
                <p>
                  "We have helped hundreds of students in Gurugram transform from anxious learners into confident scholars and articulate communicators. Our campus is open to every parent and student seeking genuine academic growth."
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md hover:from-orange-400 hover:to-amber-400 transition-colors"
                  >
                    <span>Schedule Campus Visit</span>
                  </Link>
                  <a
                    href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-[#070d1e] px-5 py-2.5 text-xs font-bold text-emerald-400 hover:bg-emerald-950/40 transition-colors"
                  >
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
