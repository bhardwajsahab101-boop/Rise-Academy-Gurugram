import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { FacultyPreview } from "@/components/public/faculty-preview";

export const metadata = {
  title: "Faculty & Mentors | Rise Academy Gurugram",
  description:
    "Meet the academic mentors and subject leads at Rise Academy under Founder Ravil Sir.",
};

export default function FacultyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08090b] text-[#f5f2eb] w-full max-w-full overflow-x-hidden">
      <PublicHeader />
      <main className="flex-1 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
            Academic Mentorship
          </span>
          <h1 className="font-serif mt-2 text-4xl sm:text-5xl font-semibold text-[#f7f4ed] tracking-tight">
            Our Faculty &amp; Subject Leads
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-300 max-w-2xl leading-relaxed">
            Dedicated educators combining conceptual mastery, patient doubt clearance, and continuous student mentorship.
          </p>
        </div>
        <FacultyPreview />
      </main>
      <PublicFooter />
    </div>
  );
}
