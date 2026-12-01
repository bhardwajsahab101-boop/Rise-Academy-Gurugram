import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { CoursesPreview } from "@/components/public/courses-preview";

export const metadata = {
  title: "Academic Courses & Wings | Rise Academy Gurugram",
  description:
    "School Tuitions Classes 1–12, Spoken English, IELTS, and Practical Computer & Tally Skills at Rise Academy Gurugram.",
};

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08090b] text-[#f5f2eb] w-full max-w-full overflow-x-hidden">
      <PublicHeader />
      <main className="flex-1 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
            Official Curriculum
          </span>
          <h1 className="font-serif mt-2 text-4xl sm:text-5xl font-semibold text-[#f7f4ed] tracking-tight">
            Courses &amp; Academic Wings
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
            From Junior foundations to Senior Board exams, Spoken English &amp; IELTS fluency, and job-ready Computer &amp; Tally applications — explore every program at Rise Academy.
          </p>
        </div>
        <CoursesPreview />
      </main>
      <PublicFooter />
    </div>
  );
}
