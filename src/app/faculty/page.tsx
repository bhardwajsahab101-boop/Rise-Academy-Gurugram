import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { FacultyPreview } from "@/components/public/faculty-preview";
import { Sparkles } from "lucide-react";

export const metadata = {
  title: "Faculty & Mentors | Rise Academy Gurugram",
  description: "Meet the academic mentors and subject leads at Rise Academy under Founder Ravil Sir.",
};

export default function FacultyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070d1e] text-slate-100">
      <PublicHeader />
      <main className="flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3.5 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Academic Mentorship
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Faculty & Subject Leads
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Dedicated educators combining conceptual mastery, patient doubt clearance, and continuous motivation.
          </p>
        </div>
        <FacultyPreview />
      </main>
      <PublicFooter />
    </div>
  );
}
