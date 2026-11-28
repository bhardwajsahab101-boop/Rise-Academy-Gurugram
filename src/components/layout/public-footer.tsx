import Link from "next/link";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { RiseAcademyLogo } from "@/components/ui/RiseAcademyLogo";
import { MapPin, Phone, Mail, Clock, UserCheck, ShieldCheck, Star, ExternalLink, MessageSquare } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#162652] bg-[#070d1e] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Column 1: Brand & Identity */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <RiseAcademyLogo size={42} showText={true} lightText={true} />
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              A premier coaching institution in Gurugram dedicated to academic excellence, disciplined concept learning, and student career transformation.
            </p>
            
            {/* Google Business Profile Verified Badge */}
            <div className="rounded-xl border border-amber-500/30 bg-[#0b152d] p-3 text-xs shadow-sm">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span>{ACADEMY_PLACEHOLDERS.googleRating.rating} / 5.0</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1 font-medium">
                {ACADEMY_PLACEHOLDERS.googleRating.reviewCount} Verified Reviews
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                {ACADEMY_PLACEHOLDERS.googleRating.note}
              </p>
              <a
                href={ACADEMY_PLACEHOLDERS.googleRating.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-orange-400 hover:text-orange-300 transition-colors"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Quick Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li><Link href="/" className="hover:text-amber-300 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-amber-300 transition-colors">About Rise Academy</Link></li>
              <li><Link href="/courses" className="hover:text-amber-300 transition-colors">Courses & Wings</Link></li>
              <li><Link href="/#videos" className="hover:text-amber-300 transition-colors">Video Lessons & Gallery</Link></li>
              <li><Link href="/faculty" className="hover:text-amber-300 transition-colors">Faculty & Mentors</Link></li>
              <li><Link href="/results" className="hover:text-amber-300 transition-colors">Results & Achievements</Link></li>
              <li><Link href="/gallery" className="hover:text-amber-300 transition-colors">Campus Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-amber-300 transition-colors">Admissions & Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Portals & Programs */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Programs & Portals
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider text-orange-400">
                Course Wings
              </li>
              <li><Link href="/courses#junior-wing" className="hover:text-amber-300 transition-colors">Junior Wing (Classes 1–5)</Link></li>
              <li><Link href="/courses#middle-wing" className="hover:text-amber-300 transition-colors">Middle Wing (Classes 6–8)</Link></li>
              <li><Link href="/courses#senior-wing" className="hover:text-amber-300 transition-colors">Senior Wing (Classes 9–12)</Link></li>
              <li><Link href="/courses#spoken-english" className="hover:text-amber-300 transition-colors">Spoken English & IELTS / PTE</Link></li>
              <li><Link href="/courses#computer-digital" className="hover:text-amber-300 transition-colors">Computer, Tally & Digital Skills</Link></li>
              <li className="pt-2 text-slate-400 font-semibold text-[11px] uppercase tracking-wider text-orange-400">
                Institutional Portals
              </li>
              {/* Student Portal temporarily hidden per request */}
              <li>
                <Link href="/login" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                  <span>Admin Management ERP</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Official Contact
            </h4>
            <ul className="mt-4 space-y-3 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-orange-400 mt-0.5" />
                <span className="leading-relaxed">{ACADEMY_PLACEHOLDERS.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                  className="flex items-center gap-2 hover:text-amber-300 transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-orange-400" />
                  <span>{ACADEMY_PLACEHOLDERS.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span>WhatsApp: {ACADEMY_PLACEHOLDERS.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${ACADEMY_PLACEHOLDERS.email}`}
                  className="flex items-center gap-2 hover:text-amber-300 transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange-400" />
                  <span>{ACADEMY_PLACEHOLDERS.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 shrink-0 text-orange-400 mt-0.5" />
                <span className="leading-relaxed">{ACADEMY_PLACEHOLDERS.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 border-t border-[#162652] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© 2026 Rise Academy. All rights reserved. The Best Coaching in Gurugram.</p>
          <p className="mt-2 sm:mt-0 text-[11px] text-slate-500">
            A-117, Bajghera Road, Sector 110, Gurugram, Haryana 122017
          </p>
        </div>
      </div>
    </footer>
  );
}
