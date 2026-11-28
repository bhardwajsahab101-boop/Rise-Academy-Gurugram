'use client'

import React, { useState } from 'react'
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { ACADEMY_PLACEHOLDERS } from "@/lib/constants/placeholders";
import { MapPin, Phone, Mail, Clock, CheckCircle2, MessageSquare, Send, ExternalLink, Navigation } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: 'School Tuition (Classes 1–12)', message: '' })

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
        date: new Date().toISOString()
      }

      // 1. Save to Supabase enquiries table
      try {
        await supabase.from('enquiries').insert({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || null,
          course: form.course,
          message: form.message.trim() || null,
          status: 'New'
        })
      } catch (dbErr) {
        // Graceful fallback to localStorage
      }

      // 2. Save to local storage for immediate cross-page sync
      const stored = typeof window !== 'undefined' ? localStorage.getItem('rise_academy_enquiries') : null
      const list = stored ? JSON.parse(stored) : []
      list.unshift(newLead)
      if (typeof window !== 'undefined') {
        localStorage.setItem('rise_academy_enquiries', JSON.stringify(list))
      }

      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#070d1e] text-slate-100">
      <PublicHeader />
      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-[#101d3f] px-3.5 py-1 text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">
              Official Contact & Admissions
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Contact Rise Academy
            </h1>
            <p className="mt-3 text-base text-slate-300">
              Have questions regarding course batches, admission eligibility, or trial sessions? Reach out to us directly or visit our campus.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left 6: Contact Info & Maps */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:${ACADEMY_PLACEHOLDERS.phone}`}
                  className="rounded-2xl border border-[#1e3570] bg-[#0b152d] p-5 hover:border-amber-400/50 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400 mb-3">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold uppercase text-slate-400">Direct Phone</h4>
                  <p className="text-sm font-bold text-white mt-1">{ACADEMY_PLACEHOLDERS.phoneFormatted}</p>
                </a>

                <a
                  href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-emerald-500/30 bg-[#0b152d] p-5 hover:border-emerald-500/60 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 mb-3">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold uppercase text-emerald-400">WhatsApp Chat</h4>
                  <p className="text-sm font-bold text-white mt-1">+91 {ACADEMY_PLACEHOLDERS.phone}</p>
                </a>

                <a
                  href={`mailto:${ACADEMY_PLACEHOLDERS.email}`}
                  className="rounded-2xl border border-[#1e3570] bg-[#0b152d] p-5 hover:border-amber-400/50 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 mb-3">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold uppercase text-slate-400">Email</h4>
                  <p className="text-sm font-bold text-white mt-1 truncate">{ACADEMY_PLACEHOLDERS.email}</p>
                </a>

                <div className="rounded-2xl border border-[#1e3570] bg-[#0b152d] p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 mb-3">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold uppercase text-slate-400">Office Hours</h4>
                  <p className="text-xs font-bold text-white mt-1">Mon – Sat: 8:00 AM – 8:00 PM</p>
                </div>
              </div>

              {/* Map embed */}
              <div className="rounded-2xl border border-[#1e3570] bg-[#0b152d] overflow-hidden">
                <div className="p-4 border-b border-[#162652] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <MapPin className="h-4 w-4 text-orange-400" />
                    <span>Campus Location</span>
                  </div>
                  <a
                    href={ACADEMY_PLACEHOLDERS.googleRating.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="aspect-16/9 w-full bg-slate-900">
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
                <div className="p-4 text-xs text-slate-300">
                  <strong className="text-white">A-117, Bajghera Road, New Palam Vihar</strong>
                  <p className="text-slate-400 mt-0.5">Block B, Chowk, Sector 110, Gurugram, Haryana 122017, India.</p>
                </div>
              </div>

            </div>

            {/* Right 6: Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-amber-500/40 bg-[#0b152d] p-6 sm:p-8 shadow-2xl">
                <h3 className="text-2xl font-bold text-white">Send an Enquiry</h3>
                <p className="text-xs text-slate-400 mt-1 mb-6">
                  Complete the inquiry form below and our counseling department will respond promptly.
                </p>

                {submitted ? (
                  <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/30 p-6 text-center space-y-4">
                    <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
                    <h4 className="text-xl font-bold text-white">Enquiry Submitted!</h4>
                    <p className="text-xs text-slate-300">
                      Thank you, {form.name}. We have registered your inquiry for <strong className="text-amber-400">{form.course}</strong>. Our academic team will contact you at {form.phone}.
                    </p>
                    <a
                      href={ACADEMY_PLACEHOLDERS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-500"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Student or parent name"
                        className="w-full rounded-xl border border-[#1e3570] bg-[#070d1e] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="e.g. 7042481547"
                          className="w-full rounded-xl border border-[#1e3570] bg-[#070d1e] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full rounded-xl border border-[#1e3570] bg-[#070d1e] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Program of Interest *
                      </label>
                      <select
                        value={form.course}
                        onChange={(e) => setForm({ ...form, course: e.target.value })}
                        className="w-full rounded-xl border border-[#1e3570] bg-[#070d1e] px-4 py-3 text-xs text-white focus:border-amber-400 focus:outline-none"
                      >
                        <option value="School Tuition (Junior Wing 1–5)">School Tuition (Junior Wing 1–5)</option>
                        <option value="School Tuition (Middle Wing 6–8)">School Tuition (Middle Wing 6–8)</option>
                        <option value="School Tuition (Senior Wing 9–12)">School Tuition (Senior Wing 9–12)</option>
                        <option value="Spoken English & Fluency">Spoken English & Fluency</option>
                        <option value="Personality Development & Interview Preparation">Personality Development & Interview Preparation</option>
                        <option value="IELTS / PTE Academic">IELTS / PTE Academic</option>
                        <option value="Computer Basics & MS Office">Computer Basics & MS Office</option>
                        <option value="Advanced Excel & Tally ERP">Advanced Excel & Tally ERP</option>
                        <option value="Digital Marketing & Web Designing">Digital Marketing & Web Designing</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Message / Query
                      </label>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about student's current grade or any specific requirements..."
                        className="w-full rounded-xl border border-[#1e3570] bg-[#070d1e] px-4 py-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-amber-600 py-3.5 text-xs font-bold text-slate-950 shadow-md hover:from-orange-400 hover:to-amber-500 transition-all cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Inquiry</span>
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
  );
}
