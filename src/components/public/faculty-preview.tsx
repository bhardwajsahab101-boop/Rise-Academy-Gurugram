import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { User, Award, GraduationCap, Laptop, Sparkles } from "lucide-react";

export function FacultyPreview() {
  const FACULTY_LEADS = [
    {
      name: "Ravil Sir",
      designation: "Founder & Academic Director",
      subject: "English Fluency, IELTS & Interview Prep",
      qualification: "Delhi University Alumnus • 8.5 IELTS Scorer",
      bio: "Academic director dedicated to building student communication fluency, conceptual foundation, and stage confidence.",
      isDirector: true,
    },
    {
      name: "Senior Science & Math Mentors",
      designation: "Academic Science Department",
      subject: "Physics, Chemistry, Biology & Mathematics",
      qualification: "Senior Board & Foundation Specialists",
      bio: "Focusing on CBSE NCERT line-by-line clarity, numerical problem solving, and chapter-wise diagnostic tests for Classes 6 to 12.",
      isDirector: false,
    },
    {
      name: "Commerce Stream Mentors",
      designation: "Head of Commerce Studies",
      subject: "Accountancy, Economics & Business Studies",
      qualification: "Senior Commerce Educators",
      bio: "Dedicated commerce educators breaking down complex journal entries, financial statements, and micro/macro economics.",
      isDirector: false,
    },
    {
      name: "IT & Digital Skills Mentors",
      designation: "Computer & Practical Skills Lab",
      subject: "MS Office, Advanced Excel, Tally & Web Design",
      qualification: "Practical IT & Accounting Instructors",
      bio: "Practical instructors providing 100% hands-on lab sessions on GST invoicing, spreadsheet modeling, and web layout design.",
      isDirector: false,
    },
  ];

  return (
    <section className="py-12 bg-[#070d1e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACULTY_LEADS.map((faculty, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-6 flex flex-col justify-between shadow-xl transition-all hover:-translate-y-1 ${
                faculty.isDirector
                  ? "border-amber-500/50 bg-[#0b152d]"
                  : "border-[#1e3570] bg-[#070d1e] hover:border-amber-400/40"
              }`}
            >
              <div className="space-y-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl font-black text-xl shadow-md ${
                    faculty.isDirector
                      ? "bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 shadow-orange-500/20"
                      : "bg-[#101d3f] border border-[#162652] text-amber-400"
                  }`}
                >
                  <User className="h-8 w-8" />
                </div>

                <div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      faculty.isDirector
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {faculty.designation}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-2">
                    {faculty.name}
                  </h4>
                  <p className="text-xs text-orange-400 font-medium">
                    {faculty.subject}
                  </p>
                </div>

                <div className="text-[11px] font-medium text-slate-300 bg-[#0b152d] border border-[#162652] rounded-lg p-2">
                  {faculty.qualification}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {faculty.bio}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#162652] text-[11px] text-slate-400 flex items-center justify-between">
                <span>Verified Credentials</span>
                <Sparkles className="h-3 w-3 text-amber-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
