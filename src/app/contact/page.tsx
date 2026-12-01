'use client'

import React, { useState } from 'react'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'
import { ACADEMY_PLACEHOLDERS } from '@/lib/constants/placeholders'
import { MapPin, Phone, Mail, Clock, CheckCircle2, MessageSquare, Send, ExternalLink } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'Spoken English & Fluency',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) return

    setLoading(true)
    try {
      const newLead = {
        id: `enq-${Date.now()}`,
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        course: form.course,
        message: form.message.trim() || undefined,
        status: 'New',
        date: new Date().toISOString(),
      }

      try {
        await supabase.from('enquiries').insert({
          name: newLead.name,
          phone: newLead.phone,
          email: newLead.email || null,
          course: newLead.course,
          message: newLead.message || null,
          status: 'New',
        })
      } catch {
        // Graceful fallback to localStorage
      }

      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('rise_academy_enquiries')
        const list = stored ? JSON.parse(stored) : []
        list.unshift(newLead)
        localStorage.setItem('rise_academy_enquiries', JSON.stringify(list))
      }

      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0F1F] text-white w-full max-w-full overflow-x-hidden">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c89d47]">
              Official Contact &amp; Admissions
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f7f4ed] tracking-tight">
              Contact Rise Academy
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Have questions regarding course batches, Spoken English timings, admission eligibility, or trial sessions? Reach out directly or visit our Gurugram campus.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 6: Contact Info & Maps */}
            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                  className="rounded-2xl border border-white/[0.08] bg-[#13192B] p-5 hover:border-[#c89d47]/50 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#222B40] border border-white/[0.08] text-[#e4c57e] mb-3">
                    <Phone className="h-4 w-4" />
                  </div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-400">Direct Phone</h2>
                  <p className="text-sm font-semibold text-[#f7f4ed] mt-1">{ACADEMY_PLACEHOLDERS.phoneFormatted}</p>
                </a>

                <a
                  href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-emerald-500/30 bg-[#13192B] p-5 hover:border-emerald-500/60 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 mb-3">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">WhatsApp Chat</h2>
                  <p className="text-sm font-semibold text-[#f7f4ed] mt-1">{ACADEMY_PLACEHOLDERS.phoneFormatted}</p>
                </a>

                <a
                  href={`mailto:${ACADEMY_PLACEHOLDERS.email}`}
                  className="rounded-2xl border border-white/[0.08] bg-[#13192B] p-5 hover:border-[#c89d47]/50 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#222B40] border border-white/[0.08] text-[#e4c57e] mb-3">
                    <Mail className="h-4 w-4" />
                  </div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-400">Email</h2>
                  <p className="text-sm font-semibold text-[#f7f4ed] mt-1 truncate">{ACADEMY_PLACEHOLDERS.email}</p>
                </a>

                <div className="rounded-2xl border border-white/[0.08] bg-[#13192B] p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#222B40] border border-white/[0.08] text-[#e4c57e] mb-3">
                    <Clock className="h-4 w-4" />
                  </div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-400">Office Hours</h2>
                  <p className="text-xs font-semibold text-[#f7f4ed] mt-1">Mon – Sat: 8:00 AM – 8:00 PM</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#13192B] overflow-hidden">
                <div className="p-4 border-b border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#f7f4ed]">
                    <MapPin className="h-4 w-4 text-[#c89d47]" />
                    <span>Campus Location</span>
                  </div>
                  <a
                    href={ACADEMY_PLACEHOLDERS.googleRating.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#e4c57e] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="aspect-video w-full bg-[#0A0F1F]">
                  <iframe
                    title="Rise Academy Location Map"
                    src="https://maps.google.com/maps?q=A-117%2C%20Bajghera%20Road%2C%20New%20Palam%20Vihar%2C%20Block%20B%2C%20Chowk%2C%20Sector%20110%2C%20Gurugram%2C%20Haryana%20122017&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    className="border-0 w-full h-full"
                    allowFullScreen={false}
                    loading="lazy"
                  />
                </div>
                <div className="p-4 text-xs text-stone-300 border-t border-[#1c202c]">
                  <strong className="text-[#f7f4ed]">A-117, Bajghera Road, New Palam Vihar</strong>
                  <p className="text-stone-400 mt-0.5">Block B, Chowk, Sector 110, Gurugram, Haryana 122017, India.</p>
                </div>
              </div>
            </div>

            {/* Right 6: Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.1] bg-[#13192B] p-6 sm:p-8 shadow-2xl shadow-black/40">
                <h2 className="font-serif text-3xl font-semibold text-[#f7f4ed]">Send an Enquiry</h2>
                <p className="text-xs text-stone-400 mt-1 mb-6">
                  Complete the inquiry form below and our counseling department will respond promptly.
                </p>

                {submitted ? (
                  <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/25 p-6 text-center space-y-4">
                    <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
                    <h3 className="font-serif text-2xl font-semibold text-[#f7f4ed]">Enquiry Submitted!</h3>
                    <p className="text-xs sm:text-sm text-stone-300">
                      Thank you, {form.name}. We have registered your inquiry for <strong className="text-[#e4c57e]">{form.course}</strong>. Our academic team will contact you at {form.phone}.
                    </p>
                    <a
                      href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-stone-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Student or parent name"
                        className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-medium text-stone-300 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="e.g. 7042481547"
                          className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-stone-300 mb-1.5">
                          Email (Optional)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-course" className="block text-xs font-medium text-stone-300 mb-1.5">
                        Program of Interest *
                      </label>
                      <select
                        id="contact-course"
                        value={form.course}
                        onChange={(e) => setForm({ ...form, course: e.target.value })}
                        className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] focus:border-[#c89d47] focus:outline-none"
                      >
                        <option value="Spoken English & Fluency">Spoken English &amp; Fluency</option>
                        <option value="Personality Development & Interview Preparation">Personality Development &amp; Interview Preparation</option>
                        <option value="IELTS / PTE Academic">IELTS / PTE Academic</option>
                        <option value="School Tuition (Junior Wing 1–5)">School Tuition (Junior Wing 1–5)</option>
                        <option value="School Tuition (Middle Wing 6–8)">School Tuition (Middle Wing 6–8)</option>
                        <option value="School Tuition (Senior Wing 9–12)">School Tuition (Senior Wing 9–12)</option>
                        <option value="Computer Basics & MS Office">Computer Basics &amp; MS Office</option>
                        <option value="Advanced Excel & Tally ERP">Advanced Excel &amp; Tally ERP</option>
                        <option value="Digital Marketing & Web Designing">Digital Marketing &amp; Web Designing</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-stone-300 mb-1.5">
                        Message / Query
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about student's current grade or any specific requirements..."
                        className="w-full rounded-xl border border-[#252a38] bg-[#14171f] px-4 py-3 text-xs text-[#f5f2eb] placeholder-stone-500 focus:border-[#c89d47] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 rounded-full bg-[#c89d47] hover:bg-[#d8ad58] py-3.5 text-xs font-semibold text-[#08090b] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      <span>{loading ? 'Submitting...' : 'Submit Inquiry'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
