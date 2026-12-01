import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { GalleryShowcase } from "@/components/public/gallery-showcase";

export const metadata = {
  title: "Campus & Infrastructure Gallery | Rise Academy Gurugram",
  description:
    "Explore the classrooms, computer lab, fluency pods, and recorded classroom moments at Rise Academy Sector 110, Gurugram.",
};

export default function GalleryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08090b] text-[#f5f2eb] w-full max-w-full overflow-x-hidden">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
              Campus Facilities &amp; Moments
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f7f4ed] tracking-tight">
              Academy Facilities &amp; Life
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              A glimpse into our classrooms, computer lab, speaking pods, and recorded classroom moments in Sector 110, Gurugram. Click any item to view full screen.
            </p>
          </div>

          <GalleryShowcase />
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
