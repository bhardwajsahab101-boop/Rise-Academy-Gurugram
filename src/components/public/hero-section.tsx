import Link from "next/link";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Award, CheckCircle2 } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0e1017] via-[#090a0d] to-[#07080a] py-20 lg:py-32 border-b border-[#1b1f29]">
      {/* Refined subtle ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-amber-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300 mb-8 tracking-wide">
          <Award className="h-3.5 w-3.5 text-amber-400" />
          <span>Premier Coaching Foundation & Competitive Exam Mentorship</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Where Academic Rigor Meets{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
            Proven Results
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed">
          {ACADEMY_PLACEHOLDERS.tagline}. High-discipline mentorship, structured problem-solving frameworks, and dedicated student evaluation.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/courses">
            <Button size="lg" className="gap-2">
              <span>Explore Programs</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" size="lg">
              Admissions Inquiry
            </Button>
          </Link>
        </div>

        {/* Value pillars */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8 border-t border-[#1e2330]/70 text-left">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Concept-First Pedagogy</h4>
              <p className="text-xs text-stone-400 mt-1">Foundational mastery before advanced problem sets.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Continuous Evaluation</h4>
              <p className="text-xs text-stone-400 mt-1">Transparent attendance tracking and periodic assessments.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <BookOpen className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Mentorship Culture</h4>
              <p className="text-xs text-stone-400 mt-1">Individualized doubt resolution desks for every student.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
