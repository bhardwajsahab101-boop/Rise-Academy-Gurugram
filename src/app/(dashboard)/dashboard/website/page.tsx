'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '../../../../lib/supabase'
import { useSchool } from '../../../../lib/SchoolContext'
import ClientAuth from '../../ClientAuth'

type Circular = {
  id: string
  title: string
  content: string
  published_date: string
  category: string
  is_important: boolean
}

export default function WebsiteContentManagementPage() {
  const { schoolId } = useSchool()
  const [circulars, setCirculars] = useState<Circular[]>([])
  const [loading, setLoading] = useState(true)
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState(false)
  const [publishing, setPublishing] = useState(false)

  const [noticeForm, setNoticeForm] = useState({
    title: '',
    content: '',
    category: 'General',
    important: false
  })

  const loadCirculars = async () => {
    if (!schoolId) return
    try {
      setLoading(true)
      const { data } = await supabase
        .from('circulars')
        .select('*')
        .eq('school_id', schoolId)
        .order('published_date', { ascending: false })
      setCirculars(data || [])
    } catch (err) {
      console.warn('Error loading circulars:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadCirculars()
  }, [schoolId])

  const handlePublishNotice = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!noticeForm.title.trim() || !noticeForm.content.trim() || !schoolId) return

    setPublishing(true)
    try {
      const { error } = await supabase.from('circulars').insert({
        school_id: schoolId,
        title: noticeForm.title.trim(),
        content: noticeForm.content.trim(),
        category: noticeForm.category,
        is_important: noticeForm.important,
        published_date: new Date().toISOString().split('T')[0]
      })

      if (error) throw error
      setIsNoticeModalOpen(false)
      setNoticeForm({ title: '', content: '', category: 'General', important: false })
      await loadCirculars()
    } catch (err: any) {
      alert(err.message || 'Failed to publish notice')
    } finally {
      setPublishing(false)
    }
  }

  const handleDeleteCircular = async (id: string) => {
    if (!confirm('Are you sure you want to delete this announcement?')) return
    try {
      const { error } = await supabase.from('circulars').delete().eq('id', id)
      if (error) throw error
      setCirculars(prev => prev.filter(c => c.id !== id))
    } catch (err: any) {
      alert(err.message || 'Failed to delete notice')
    }
  }

  const WEBSITE_SECTIONS = [
    {
      title: 'Academy In Action (Official Videos)',
      description: '4 high-resolution academy and classroom moment videos hosted locally and streamable in 9:16 vertical ratio.',
      status: 'Live & Active',
      route: '/#videos',
      actionLabel: 'Preview Videos Section'
    },
    {
      title: 'Courses & Curriculum Wing',
      description: 'School coaching (Classes 1–12), Spoken English, IELTS, and Practical Computer & Tally Skills.',
      status: 'Live & Active',
      route: '/courses',
      actionLabel: 'Preview Courses Page'
    },
    {
      title: 'Faculty & Mentors Directory',
      description: 'Verified instructor credentials, subject specializations, and departmental leads.',
      status: 'Live & Active',
      route: '/faculty',
      actionLabel: 'Preview Faculty Page'
    },
    {
      title: 'Results & Merit Archive',
      description: 'Board examination performance, academic achievements, and subject distinction records.',
      status: 'Live & Active',
      route: '/results',
      actionLabel: 'Preview Results Page'
    },
    {
      title: 'Campus Facilities Gallery',
      description: 'Classrooms, computer lab, library resources, and celebration moments at Sector 110 Gurugram.',
      status: 'Live & Active',
      route: '/gallery',
      actionLabel: 'Preview Gallery Page'
    },
    {
      title: 'Admissions & Campus Contact',
      description: 'Google Maps directions, phone contacts, direct WhatsApp inquiries, and online submission form.',
      status: 'Live & Active',
      route: '/contact',
      actionLabel: 'Preview Contact Page'
    }
  ]

  return (
    <>
      <ClientAuth />
      <div className="max-w-7xl mx-auto space-y-6 text-slate-800 font-sans">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-black text-[10px] uppercase tracking-wider">
                Public Website CMS
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
              Website Content Management
            </h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              Review live sections of the Rise Academy public portal and publish official notices & circulars.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-xs transition"
            >
              🌐 View Public Website
            </Link>
            <button
              onClick={() => setIsNoticeModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
            >
              📢 Publish Announcement
            </button>
          </div>
        </div>

        {/* Public Website Sections Grid */}
        <div className="space-y-4">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            Live Website Sections
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WEBSITE_SECTIONS.map((sec, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 font-black text-[10px] uppercase tracking-wider">
                      {sec.status}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">{sec.route}</span>
                  </div>

                  <h3 className="text-sm font-black text-slate-900 leading-snug">
                    {sec.title}
                  </h3>

                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    {sec.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href={sec.route}
                    target="_blank"
                    className="inline-flex items-center justify-center w-full px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-200/80 transition"
                  >
                    {sec.actionLabel} ↗
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Published Announcements & Circulars */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Official Academy Announcements
              </h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Broadcast updates, holiday notices, and exam schedules to portals and dashboards.
              </p>
            </div>
            <button
              onClick={() => setIsNoticeModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition"
            >
              + New Notice
            </button>
          </div>

          {circulars.length === 0 ? (
            <div className="py-12 text-center text-slate-400 font-semibold border border-dashed border-slate-200 rounded-2xl text-xs">
              No circulars published yet. Click &ldquo;Publish Announcement&rdquo; to broadcast the first notice.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {circulars.map((c) => (
                <div key={c.id} className="py-4 space-y-1.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-blue-50 text-blue-700 uppercase tracking-wider">
                      {c.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-400">{c.published_date}</span>
                      <button
                        onClick={() => handleDeleteCircular(c.id)}
                        className="text-rose-500 hover:text-rose-700 text-xs font-bold px-1.5 py-0.5 rounded hover:bg-rose-50 transition cursor-pointer"
                        title="Delete announcement"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">{c.title}</h4>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">{c.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal: Publish Notice */}
        {isNoticeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900">Publish Academy Notice</h3>
                <button
                  onClick={() => setIsNoticeModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handlePublishNotice} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Notice Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CBSE Pre-Board Test Series Schedule"
                    value={noticeForm.title}
                    onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Category *
                    </label>
                    <select
                      value={noticeForm.category}
                      onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-bold bg-white outline-none cursor-pointer"
                    >
                      <option value="General">General Notice</option>
                      <option value="Exam">Exam Schedule</option>
                      <option value="Event">Academy Event</option>
                      <option value="Holiday">Holiday Notice</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id="not-imp"
                      checked={noticeForm.important}
                      onChange={(e) => setNoticeForm({ ...noticeForm, important: e.target.checked })}
                      className="w-4 h-4 text-emerald-600 rounded"
                    />
                    <label htmlFor="not-imp" className="text-xs font-bold text-slate-700 cursor-pointer">
                      Flag as Urgent
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Announcement Body *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type the announcement details here..."
                    value={noticeForm.content}
                    onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-medium outline-none resize-none"
                  />
                </div>

                <div className="flex gap-2.5 justify-end pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsNoticeModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={publishing}
                    className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow transition disabled:opacity-60"
                  >
                    {publishing ? 'Publishing...' : 'Publish Announcement'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </>
  )
}
