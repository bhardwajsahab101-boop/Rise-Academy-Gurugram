import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { CoursesPreview } from "@/components/public/courses-preview";
import { Sparkles } from "lucide-react";

export const metadata = {
  title: "Academic Courses & Wings | Rise Academy Gurugram",
  description: "School Tuitions Classes 1–12, Spoken English, IELTS, and Practical Computer & Tally Skills at Rise Academy Gurugram.",
};

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070d1e] text-slate-100">
      <PublicHeader />
      <main className="flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3.5 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Official Curriculum
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Courses & Academic Wings
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            From Junior foundations to Senior Board exams, English fluency, and job-ready digital applications — explore the full spectrum of coaching at Rise Academy.
          </p>
        </div>
        <CoursesPreview />
      </main>
      <PublicFooter />
    </div>
  );
}
