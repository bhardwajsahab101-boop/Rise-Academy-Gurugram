import React from "react";
import Link from "next/link";
import Image from "next/image";
import { RISE_ACADEMY_COURSE_CATEGORIES } from "@/data/mock/courses";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { HorizontalCarousel } from "@/components/ui/horizontal-carousel";
import { Check, ArrowRight, GraduationCap, Languages, Laptop, MessageSquare } from "lucide-react";

export function CoursesPreview() {
  return (
    <section className="py-6 bg-[#0A0F1F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {RISE_ACADEMY_COURSE_CATEGORIES.map((category) => (
          <div
            key={category.id}
            id={category.id}
            className="rounded-2xl border border-white/[0.08] bg-[#13192B] p-6 sm:p-10"
          >
            {/* Category Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#1c202c]">
              <div>
                <div className="flex items-center gap-2">
                  {category.id === "school-academics" && (
                    <GraduationCap className="h-4 w-4 text-[#c89d47]" />
                  )}
                  {category.id === "spoken-english" && (
                    <Languages className="h-4 w-4 text-[#e4c57e]" />
                  )}
                  {category.id === "computer-digital" && (
                    <Laptop className="h-4 w-4 text-emerald-400" />
                  )}
                  <span className="text-xs uppercase font-semibold tracking-[0.18em] text-[#c89d47]">
                    {category.badge}
                  </span>
                </div>
                <h2 className="font-serif mt-1.5 text-2xl sm:text-4xl font-semibold text-[#f7f4ed]">
                  {category.name}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
                  {category.description}
                </p>
              </div>

              <a
                href={`${ACADEMY_PLACEHOLDERS.whatsappUrl}?text=${encodeURIComponent(
                  `Hi Rise Academy, I would like to enquire about the ${category.name} batches.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] px-5 py-2.5 text-xs font-semibold text-[#08090b] transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

            {/* Programs within this category */}
            <div className="mt-8">
              <HorizontalCarousel label={`${category.name} programs`} desktopCols={3}>
                {category.programs.map((program) => (
                  <article
                    key={program.id}
                    id={program.id}
                    className="group h-full flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E1424] overflow-hidden hover:border-[#c89d47]/50 transition-colors"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-[#0A0F1F] border-b border-white/[0.08] overflow-hidden">
                        <Image
                          src={program.imagePath}
                          alt={program.imageAlt}
                          width={640}
                          height={360}
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/80 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#e4c57e]">
                            {program.wingOrType}
                          </span>
                          {program.classes && (
                            <span className="rounded-full border border-[#c89d47]/40 bg-[#0A0F1F]/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#f5f2eb]">
                              {program.classes}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-[#f7f4ed]">
                            {program.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-relaxed">
                            {program.description}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-2">
                            Subjects &amp; Modules
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {program.subjectsOrModules.map((sub, i) => (
                              <span
                                key={i}
                                className="rounded-md bg-[#14171f] border border-[#222633] px-2 py-0.5 text-[11px] text-stone-200"
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#1c202c]">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-2">
                            Program Highlights
                          </p>
                          <ul className="space-y-1.5 text-xs text-stone-300">
                            {program.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mx-6 mb-6 pt-4 border-t border-[#1c202c] flex items-center justify-between text-xs gap-2">
                      <Link
                        href="/contact"
                        className="font-semibold text-[#e4c57e] hover:text-[#f7f4ed] inline-flex items-center gap-1"
                      >
                        <span>Admissions Enquiry</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                        className="text-stone-400 hover:text-[#f5f2eb]"
                      >
                        Call: {ACADEMY_PLACEHOLDERS.phone}
                      </a>
                    </div>
                  </article>
                ))}
              </HorizontalCarousel>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
