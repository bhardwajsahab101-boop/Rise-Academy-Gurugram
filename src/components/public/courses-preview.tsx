import React from "react";
import Link from "next/link";
import { RISE_ACADEMY_COURSE_CATEGORIES } from "@/data/mock/courses";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { Check, ArrowRight, GraduationCap, Languages, Laptop, MessageSquare } from "lucide-react";

export function CoursesPreview() {
  return (
    <section className="py-12 bg-[#070d1e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {RISE_ACADEMY_COURSE_CATEGORIES.map((category) => (
          <div
            key={category.id}
            id={category.id}
            className="rounded-3xl border border-[#1e3570] bg-[#0b152d] p-6 sm:p-10 shadow-xl shadow-black/20"
          >
            {/* Category Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#162652]">
              <div>
                <div className="flex items-center gap-2">
                  {category.id === "school-academics" && (
                    <GraduationCap className="h-5 w-5 text-orange-400" />
                  )}
                  {category.id === "spoken-english" && (
                    <Languages className="h-5 w-5 text-amber-400" />
                  )}
                  {category.id === "computer-digital" && (
                    <Laptop className="h-5 w-5 text-emerald-400" />
                  )}
                  <span className="text-xs uppercase font-bold tracking-wider text-orange-400">
                    {category.badge}
                  </span>
                </div>
                <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-slate-300 max-w-3xl">
                  {category.description}
                </p>
              </div>

              <a
                href={`https://wa.me/917042481547?text=Hi%20Rise%20Academy,%20I%20would%20like%20to%20enquire%20about%20the%20${encodeURIComponent(category.name)}%20batches.`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md hover:from-orange-400 hover:to-amber-400 transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

            {/* Programs within this category */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {category.programs.map((program) => (
                <div
                  key={program.id}
                  id={program.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#1e3570] bg-[#070d1e] p-6 hover:border-amber-400/50 transition-all shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-orange-950/60 border border-orange-500/30 px-2.5 py-1 text-[11px] font-bold text-orange-400">
                        {program.wingOrType}
                      </span>
                      {program.classes && (
                        <span className="text-xs font-bold text-amber-300">
                          {program.classes}
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {program.title}
                      </h4>
                      <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                        {program.description}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Subjects / Modules Covered:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {program.subjectsOrModules.map((sub, i) => (
                          <span
                            key={i}
                            className="rounded bg-[#101d3f] border border-[#162652] px-2 py-0.5 text-[11px] text-slate-200"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#162652]">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Program Highlights:
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {program.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#162652] flex items-center justify-between text-xs">
                    <Link
                      href="/contact"
                      className="font-bold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
                    >
                      <span>Admissions Enquiry</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    <a
                      href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                      className="text-slate-400 hover:text-white"
                    >
                      Call: {ACADEMY_PLACEHOLDERS.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
