import { HorizontalCarousel } from "@/components/ui/horizontal-carousel";
import { User, GraduationCap, Award, Laptop, BadgeCheck } from "lucide-react";

export function FacultyPreview() {
  const DIRECTOR = {
    name: "Ravil Sir",
    designation: "Founder & Academic Director",
    subject: "English Fluency, IELTS & Interview Prep",
    qualification: "Delhi University Alumnus • 8.5 IELTS Scorer",
    bio: "Academic director dedicated to building student communication fluency, conceptual foundation, and stage confidence.",
  };

  const DEPARTMENT_LEADS = [
    {
      name: "Senior Science & Math Mentors",
      designation: "Academic Science Department",
      subject: "Physics, Chemistry, Biology & Mathematics",
      qualification: "Senior Board & Foundation Specialists",
      bio: "Focusing on CBSE NCERT line-by-line clarity, numerical problem solving, and chapter-wise diagnostic tests for Classes 6 to 12.",
      icon: GraduationCap,
    },
    {
      name: "Commerce Stream Mentors",
      designation: "Head of Commerce Studies",
      subject: "Accountancy, Economics & Business Studies",
      qualification: "Senior Commerce Educators",
      bio: "Dedicated commerce educators breaking down complex journal entries, financial statements, and micro/macro economics.",
      icon: Award,
    },
    {
      name: "IT & Digital Skills Mentors",
      designation: "Computer & Practical Skills Lab",
      subject: "MS Office, Advanced Excel, Tally & Web Design",
      qualification: "Practical IT & Accounting Instructors",
      bio: "Practical instructors providing 100% hands-on lab sessions on GST invoicing, spreadsheet modeling, and web layout design.",
      icon: Laptop,
    },
  ];

  return (
    <section className="py-6 bg-[#0A0F1F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Director Card */}
          <article className="lg:col-span-5 rounded-2xl border border-[#c89d47]/40 bg-[#13192B] p-7 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#181c26] border border-[#c89d47]/40 text-[#e4c57e]">
                  <User className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#c89d47]">
                    {DIRECTOR.designation}
                  </span>
                  <h2 className="font-serif text-3xl font-semibold text-[#f7f4ed] mt-0.5">
                    {DIRECTOR.name}
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#e4c57e]">
                {DIRECTOR.subject}
              </p>

              <p className="text-sm text-stone-300 leading-relaxed">
                {DIRECTOR.bio}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#1c202c] flex items-center justify-between text-xs text-stone-400">
              <span>{DIRECTOR.qualification}</span>
              <BadgeCheck className="h-4 w-4 text-[#c89d47]" />
            </div>
          </article>

          {/* Department Mentors */}
          <div className="lg:col-span-7">
            <HorizontalCarousel label="Faculty and academic mentors" desktopCols={3} className="h-full">
              {DEPARTMENT_LEADS.map((faculty) => {
                const Icon = faculty.icon;
                return (
                  <article
                    key={faculty.name}
                    className="h-full rounded-2xl border border-white/[0.08] bg-[#13192B] p-6 flex flex-col justify-between hover:border-[#c89d47]/45 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#222B40] border border-white/[0.08] text-[#e4c57e]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c89d47]">
                          {faculty.designation}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-[#f7f4ed] mt-1">
                          {faculty.name}
                        </h3>
                        <p className="text-xs text-stone-400 mt-1">
                          {faculty.subject}
                        </p>
                      </div>
                      <p className="text-xs text-stone-300 leading-relaxed">
                        {faculty.bio}
                      </p>
                    </div>
                    <div className="mt-6 pt-3 border-t border-[#1c202c] text-[11px] text-stone-400">
                      {faculty.qualification}
                    </div>
                  </article>
                );
              })}
            </HorizontalCarousel>
          </div>
        </div>
      </div>
    </section>
  );
}
