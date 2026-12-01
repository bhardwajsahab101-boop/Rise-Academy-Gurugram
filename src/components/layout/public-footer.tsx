import Link from "next/link";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { RiseAcademyLogo } from "@/components/ui/RiseAcademyLogo";
import { MobileContactBar } from "@/components/layout/mobile-contact-bar";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Star, ExternalLink, MessageSquare } from "lucide-react";

export function PublicFooter() {
  return (
    <>
      <footer className="border-t border-white/[0.08] bg-[#0A0F1F] text-slate-300 pb-24 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Column 1: Brand & Google Verification */}
            <div className="md:col-span-4 space-y-5">
              <Link href="/" className="inline-block">
                <RiseAcademyLogo size={42} showText={true} lightText={true} />
              </Link>
              <p className="text-sm leading-relaxed text-stone-400 max-w-sm">
                Speak with Confidence. Rise with Excellence. A premier coaching institution in Sector 110, Gurugram dedicated to English communication, school academics (Classes 1–12), and practical career skills.
              </p>

              <div className="rounded-xl border border-[#c89d47]/25 bg-[#0e1015] p-4 max-w-xs">
                <div className="flex items-center gap-2 text-[#e4c57e] font-semibold text-xs">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#c89d47] text-[#c89d47]" />
                    ))}
                  </div>
                  <span>{ACADEMY_PLACEHOLDERS.googleRating.rating} / 5.0</span>
                </div>
                <p className="text-xs text-[#f5f2eb] mt-1.5 font-medium">
                  {ACADEMY_PLACEHOLDERS.googleRating.reviewCount} Verified Reviews on Google
                </p>
                <a
                  href={ACADEMY_PLACEHOLDERS.googleRating.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#c89d47] hover:text-[#e4c57e] transition-colors"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div className="md:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#c89d47]">
                Navigation
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-300">
                <li><Link href="/" className="hover:text-[#e4c57e] transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-[#e4c57e] transition-colors">About</Link></li>
                <li><Link href="/courses" className="hover:text-[#e4c57e] transition-colors">Courses</Link></li>
                <li><Link href="/faculty" className="hover:text-[#e4c57e] transition-colors">Faculty</Link></li>
                <li><Link href="/results" className="hover:text-[#e4c57e] transition-colors">Results</Link></li>
                <li><Link href="/gallery" className="hover:text-[#e4c57e] transition-colors">Gallery</Link></li>
                <li><Link href="/contact" className="hover:text-[#e4c57e] transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Column 3: Programs & Portals */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#c89d47]">
                Programs &amp; Portals
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-300">
                <li><Link href="/courses#junior-wing" className="hover:text-[#e4c57e] transition-colors">Junior Wing (Classes 1–5)</Link></li>
                <li><Link href="/courses#middle-wing" className="hover:text-[#e4c57e] transition-colors">Middle Wing (Classes 6–8)</Link></li>
                <li><Link href="/courses#senior-wing" className="hover:text-[#e4c57e] transition-colors">Senior Wing (Classes 9–12)</Link></li>
                <li><Link href="/courses#spoken-english" className="hover:text-[#e4c57e] transition-colors">Spoken English &amp; IELTS / PTE</Link></li>
                <li><Link href="/courses#computer-digital" className="hover:text-[#e4c57e] transition-colors">Computer, Tally &amp; Digital Skills</Link></li>
                <li className="pt-2 border-t border-[#1c202c]">
                  <Link href="/login" className="hover:text-[#e4c57e] transition-colors inline-flex items-center gap-1.5 text-xs font-medium text-stone-300">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#c89d47]" />
                    <span>Admin Management Portal</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Official Contact */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#c89d47]">
                Official Contact
              </h4>
              <ul className="mt-4 space-y-3 text-xs text-stone-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#c89d47] mt-0.5" />
                  <a
                    href={ACADEMY_PLACEHOLDERS.googleRating.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-relaxed hover:text-[#e4c57e] transition-colors"
                  >
                    {ACADEMY_PLACEHOLDERS.address}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                    className="flex items-center gap-2.5 hover:text-[#e4c57e] transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#c89d47]" />
                    <span>{ACADEMY_PLACEHOLDERS.phoneFormatted}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" />
                    <span>WhatsApp: {ACADEMY_PLACEHOLDERS.phoneFormatted}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${ACADEMY_PLACEHOLDERS.email}`}
                    className="flex items-center gap-2.5 hover:text-[#e4c57e] transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#c89d47]" />
                    <span>{ACADEMY_PLACEHOLDERS.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#c89d47] mt-0.5" />
                  <span className="leading-relaxed text-stone-400">{ACADEMY_PLACEHOLDERS.officeHours}</span>
                </li>
              </ul>

              <div className="mt-4 pt-3 border-t border-[#1c202c] flex items-center gap-4 text-xs">
                <a
                  href={ACADEMY_PLACEHOLDERS.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-[#e4c57e] transition-colors"
                >
                  YouTube
                </a>
                <a
                  href={ACADEMY_PLACEHOLDERS.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-emerald-400 transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={ACADEMY_PLACEHOLDERS.googleRating.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-[#e4c57e] transition-colors"
                >
                  Google Profile
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#1c202c] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
            <p>© 2026 Rise Academy. All rights reserved.</p>
            <p>A-117, Bajghera Road, Sector 110, Gurugram, Haryana 122017</p>
          </div>
        </div>
      </footer>
      <MobileContactBar />
    </>
  );
}
