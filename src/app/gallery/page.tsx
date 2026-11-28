import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { GraduationCap, Laptop, Languages, UserCheck } from "lucide-react";

export const metadata = {
  title: "Campus & Infrastructure Gallery | Rise Academy Gurugram",
  description: "Explore the classrooms, computer lab, and learning spaces at Rise Academy Sector 110, Gurugram.",
};

export default function GalleryPage() {
  const FACILITIES = [
    {
      title: "Smart Classrooms",
      category: "Instructional Spaces",
      icon: GraduationCap,
      color: "text-amber-400",
      description: "Acoustically quiet, spacious lecture rooms equipped with visual aids for intuitive concept demonstrations.",
    },
    {
      title: "Computer & Accounting Lab",
      category: "Practical IT",
      icon: Laptop,
      color: "text-emerald-400",
      description: "Dedicated workstation desks for each student during Tally, Advanced Excel, and Web Design sessions.",
    },
    {
      title: "Interactive Speaking Pods",
      category: "Fluency & Debate",
      icon: Languages,
      color: "text-orange-400",
      description: "Round-table discussion setups fostering active conversational English, extempore, and mock interviews.",
    },
    {
      title: "Doubt Clearing Corners",
      category: "Personal Mentoring",
      icon: UserCheck,
      color: "text-blue-400",
      description: "One-on-one mentor desks where students sit with subject leads after class for complete concept clarity.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#070d1e] text-slate-100">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3.5 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">
              Campus Facilities
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Academy Facilities & Life
            </h1>
            <p className="mt-3 text-base text-slate-300">
              A glimpse into our classrooms, computer lab, and collaborative doubt-solving environment in Sector 110, Gurugram.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FACILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-[#1e3570] bg-[#0b152d] overflow-hidden shadow-xl hover:border-amber-400/50 transition-all hover:-translate-y-1"
                >
                  <div className="aspect-16/9 w-full bg-gradient-to-br from-[#070d1e] to-[#101d3f] flex flex-col items-center justify-center p-8 border-b border-[#162652]">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#0b152d] border border-[#1e3570] shadow-lg mb-3">
                      <Icon className={`h-10 w-10 ${item.color}`} />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
