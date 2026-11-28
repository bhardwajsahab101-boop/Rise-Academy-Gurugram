'use client'

import React, { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { supabase } from '../../../../lib/supabase'
import { useSchool } from '../../../../lib/SchoolContext'
import ClientAuth from '../../ClientAuth'

export type EnquiryStatus = 'New' | 'Contacted' | 'Trial Class' | 'Enrolled' | 'Closed'

export type EnquiryItem = {
  id: string
  name: string
  phone: string
  email?: string
  course: string
  message?: string
  status: EnquiryStatus
  date: string
}

const DEFAULT_ENQUIRIES: EnquiryItem[] = [
  {
    id: 'enq-01',
    name: 'Rohit Verma',
    phone: '9876543210',
    email: 'rohit.verma@gmail.com',
    course: 'Class 10 (CBSE Board & Foundation)',
    message: 'Looking for Mathematics and Science coaching for upcoming board exams.',
    status: 'New',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'enq-02',
    name: 'Simran Kaur',
    phone: '9812345678',
    email: 'simran.kaur@yahoo.com',
    course: 'Spoken English & Communication Skills',
    message: 'Want to improve spoken English fluency and presentation skills for job interviews.',
    status: 'Contacted',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'enq-03',
    name: 'Kunal Singhal',
    phone: '9998887776',
    email: 'kunal.singhal@outlook.com',
    course: 'Tally Prime with GST',
    message: 'Interested in practical accounting, GST filing and balance sheets training.',
    status: 'Trial Class',
    date: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString()
  }
]

export default function EnquiriesManagementPage() {
  const { schoolId } = useSchool()
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(DEFAULT_ENQUIRIES)
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  
  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingEnquiry, setEditingEnquiry] = useState<EnquiryItem | null>(null)
  
  const [newEnquiry, setNewEnquiry] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'Class 10 (CBSE Board & Foundation)',
    message: ''
  })

  const [editForm, setEditForm] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: '',
    status: 'New' as EnquiryStatus
  })

  const [saving, setSaving] = useState(false)

  // Load enquiries from Supabase and localStorage fallback
  const loadEnquiries = async () => {
    setLoading(true)
    try {
      let dbEnquiries: EnquiryItem[] = []
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      
      if (isUuid) {
        try {
          const { data, error } = await supabase
            .from('enquiries')
            .select('*')
            .order('created_at', { ascending: false })

          if (!error && data) {
            dbEnquiries = data.map((d: any) => ({
              id: d.id,
              name: d.name,
              phone: d.phone,
              email: d.email || undefined,
              course: d.course,
              message: d.message || undefined,
              status: d.status as EnquiryStatus,
              date: d.created_at
            }))
          }
        } catch (e) {
          // Table may not yet be migrated
        }
      }

      // Read from localStorage (from contact form / public submissions)
      let localEnquiries: EnquiryItem[] = []
      try {
        const stored = localStorage.getItem('rise_academy_enquiries')
        if (stored) {
          localEnquiries = JSON.parse(stored)
        }
      } catch (e) {}

      // Combine DB, local, and defaults with deduplication by id/phone
      const map = new Map<string, EnquiryItem>()

      // 1. Put defaults
      DEFAULT_ENQUIRIES.forEach(d => map.set(d.phone, d))
      // 2. Put local
      localEnquiries.forEach(l => map.set(l.phone, l))
      // 3. Put DB (highest precedence)
      dbEnquiries.forEach(d => map.set(d.phone, d))

      setEnquiries(Array.from(map.values()))
    } catch (err) {
      console.warn('Load enquiries notice:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadEnquiries()
  }, [schoolId])

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter(e => {
      const matchesStatus = statusFilter === 'All' || e.status === statusFilter
      const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.phone.includes(searchTerm) ||
        e.course.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesStatus && matchesSearch
    })
  }, [enquiries, statusFilter, searchTerm])

  // UPDATE STATUS
  const handleUpdateStatus = async (id: string, newStatus: EnquiryStatus) => {
    const updated = enquiries.map(e => e.id === id ? { ...e, status: newStatus } : e)
    setEnquiries(updated)
    try {
      localStorage.setItem('rise_academy_enquiries', JSON.stringify(updated))
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
      if (isUuid) {
        await supabase.from('enquiries').update({ status: newStatus }).eq('id', id)
      }
    } catch (e) {}
  }

  // CREATE ENQUIRY
  const handleCreateEnquiry = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newEnquiry.name.trim() || !newEnquiry.phone.trim()) return

    setSaving(true)
    try {
      let createdId = `enq-${Date.now()}`
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)

      if (isUuid) {
        try {
          const { data } = await supabase
            .from('enquiries')
            .insert({
              school_id: schoolId,
              name: newEnquiry.name.trim(),
              phone: newEnquiry.phone.trim(),
              email: newEnquiry.email.trim() || null,
              course: newEnquiry.course,
              message: newEnquiry.message.trim() || 'Direct walk-in inquiry.',
              status: 'New'
            })
            .select('id')
            .single()

          if (data?.id) createdId = data.id
        } catch (dbErr) {}
      }

      const created: EnquiryItem = {
        id: createdId,
        name: newEnquiry.name.trim(),
        phone: newEnquiry.phone.trim(),
        email: newEnquiry.email.trim() || undefined,
        course: newEnquiry.course,
        message: newEnquiry.message.trim() || 'Direct walk-in / phone inquiry.',
        status: 'New',
        date: new Date().toISOString()
      }

      const updated = [created, ...enquiries]
      setEnquiries(updated)
      localStorage.setItem('rise_academy_enquiries', JSON.stringify(updated))

      setIsModalOpen(false)
      setNewEnquiry({
        name: '',
        phone: '',
        email: '',
        course: 'Class 10 (CBSE Board & Foundation)',
        message: ''
      })
      alert(`Enquiry for "${created.name}" recorded successfully!`)
    } catch (err: any) {
      alert(err.message || 'Failed to save enquiry')
    } finally {
      setSaving(false)
    }
  }

  // OPEN EDIT MODAL
  const handleOpenEdit = (enq: EnquiryItem) => {
    setEditingEnquiry(enq)
    setEditForm({
      name: enq.name,
      phone: enq.phone,
      email: enq.email || '',
      course: enq.course,
      message: enq.message || '',
      status: enq.status
    })
    setIsEditModalOpen(true)
  }

  // SAVE EDIT
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingEnquiry) return

    setSaving(true)
    try {
      const updated = enquiries.map(enq => {
        if (enq.id === editingEnquiry.id) {
          return {
            ...enq,
            name: editForm.name.trim(),
            phone: editForm.phone.trim(),
            email: editForm.email.trim() || undefined,
            course: editForm.course,
            message: editForm.message.trim() || undefined,
            status: editForm.status
          }
        }
        return enq
      })

      setEnquiries(updated)
      localStorage.setItem('rise_academy_enquiries', JSON.stringify(updated))

      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(editingEnquiry.id)
      if (isUuid) {
        await supabase
          .from('enquiries')
          .update({
            name: editForm.name.trim(),
            phone: editForm.phone.trim(),
            email: editForm.email.trim() || null,
            course: editForm.course,
            message: editForm.message.trim() || null,
            status: editForm.status
          })
          .eq('id', editingEnquiry.id)
      }

      setIsEditModalOpen(false)
      alert('Enquiry updated successfully!')
    } catch (err: any) {
      alert(err.message || 'Failed to update enquiry')
    } finally {
      setSaving(false)
    }
  }

  // DELETE ENQUIRY
  const handleDeleteEnquiry = async (enq: EnquiryItem) => {
    if (!confirm(`Are you sure you want to delete the enquiry from "${enq.name}"?`)) return

    try {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(enq.id)
      if (isUuid) {
        await supabase.from('enquiries').delete().eq('id', enq.id)
      }

      const updated = enquiries.filter(e => e.id !== enq.id)
      setEnquiries(updated)
      localStorage.setItem('rise_academy_enquiries', JSON.stringify(updated))
      alert('Enquiry deleted.')
    } catch (err: any) {
      alert(err.message || 'Failed to delete enquiry')
    }
  }

  // CONVERT ENQUIRY TO STUDENT
  const handleConvertToStudent = async (enq: EnquiryItem) => {
    if (!confirm(`Convert "${enq.name}" into an enrolled Rise Academy student?\n\nThis will add them to the official Students roster.`)) {
      return
    }

    try {
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      let newStudentId = `stu-conv-${Date.now()}`

      if (isUuid) {
        const { data: stData, error: stErr } = await supabase
          .from('students')
          .insert({
            school_id: schoolId,
            full_name: enq.name,
            class_name: enq.course,
            parent_phone: enq.phone,
            admission_date: new Date().toISOString().split('T')[0]
          })
          .select('id')
          .single()

        if (!stErr && stData) {
          newStudentId = stData.id
        }
      }

      // Store student extension metadata
      const extKey = `schoolos_student_ext_${newStudentId}`
      localStorage.setItem(extKey, JSON.stringify({
        fatherName: '',
        mobileNumber: enq.phone,
        courseName: enq.course,
        section: 'A',
        status: 'Active'
      }))

      // Mark enquiry as Enrolled
      await handleUpdateStatus(enq.id, 'Enrolled')
      alert(`Success! "${enq.name}" has been enrolled as a student.\nYou can now view and manage their profile in the Students module.`)
    } catch (err: any) {
      alert(err.message || 'Failed to convert enquiry to student')
    }
  }

  const getWhatsappFollowupUrl = (enq: EnquiryItem) => {
    const digits = enq.phone.replace(/[^0-9]/g, '')
    const cleanPhone = digits.length === 10 ? `91${digits}` : digits
    const text = `Namaste ${enq.name}! 🙏\n\nThank you for reaching out to Rise Academy regarding *${enq.course}*.\n\nWe would be delighted to invite you for a free academic counseling & trial session at our Sector 110 Gurugram campus.\n\nFeel free to reply or call us directly at 070424 81547.\n\nTeam Rise Academy`
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
  }

  return (
    <>
      <ClientAuth />
      <div className="max-w-7xl mx-auto space-y-6 text-slate-800 font-sans">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200/60 font-black text-[10px] uppercase tracking-wider">
                Admissions CRM
              </span>
              <span className="text-xs text-slate-400 font-semibold">• {enquiries.length} Inquiries Recorded</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
              Enquiries & Lead Management
            </h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              Review admissions inquiries from the public website, phone calls, and direct academy walk-ins.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
          >
            <span>+ Add Walk-in Enquiry</span>
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Total Leads</span>
            <span className="text-xl font-black text-slate-900 mt-1 block">{enquiries.length}</span>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-wider block">New Leads</span>
            <span className="text-xl font-black text-blue-700 mt-1 block">
              {enquiries.filter(e => e.status === 'New').length}
            </span>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-black text-amber-600 uppercase tracking-wider block">Contacted</span>
            <span className="text-xl font-black text-amber-700 mt-1 block">
              {enquiries.filter(e => e.status === 'Contacted').length}
            </span>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider block">Trial Class</span>
            <span className="text-xl font-black text-indigo-700 mt-1 block">
              {enquiries.filter(e => e.status === 'Trial Class').length}
            </span>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider block">Enrolled</span>
            <span className="text-xl font-black text-emerald-700 mt-1 block">
              {enquiries.filter(e => e.status === 'Enrolled').length}
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl">
              {['All', 'New', 'Contacted', 'Trial Class', 'Enrolled', 'Closed'].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    statusFilter === s
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search leads by name, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition"
              />
              <svg className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Enquiries Table */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-semibold">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Candidate Name</th>
                  <th className="py-3.5 px-4">Contact (Phone / Email)</th>
                  <th className="py-3.5 px-4">Course Interested</th>
                  <th className="py-3.5 px-4">Notes / Requirement</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400 font-semibold">
                      Loading admissions inquiries...
                    </td>
                  </tr>
                ) : filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400 font-semibold">
                      No inquiries matching current filter.
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((enq) => {
                    const waUrl = getWhatsappFollowupUrl(enq)
                    return (
                      <tr key={enq.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                          {new Date(enq.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </td>
                        <td className="py-3.5 px-4 font-black text-slate-900">
                          {enq.name}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="block font-bold text-slate-800">{enq.phone}</span>
                          {enq.email && <span className="block text-[10px] text-slate-400">{enq.email}</span>}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-bold text-[11px]">
                            {enq.course}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 text-[11px] max-w-xs truncate">
                          {enq.message || '-'}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={enq.status}
                            onChange={(e) => handleUpdateStatus(enq.id, e.target.value as EnquiryStatus)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider outline-none cursor-pointer border ${
                              enq.status === 'New'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : enq.status === 'Contacted'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : enq.status === 'Trial Class'
                                ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                : enq.status === 'Enrolled'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Trial Class">Trial Class</option>
                            <option value="Enrolled">Enrolled</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right pr-6 whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] transition shadow-xs"
                            >
                              WhatsApp
                            </a>
                            {enq.status !== 'Enrolled' && (
                              <button
                                onClick={() => handleConvertToStudent(enq)}
                                title="Convert lead into enrolled student"
                                className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] transition"
                              >
                                Enrol
                              </button>
                            )}
                            <button
                              onClick={() => handleOpenEdit(enq)}
                              className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteEnquiry(enq)}
                              className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[10px] transition"
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Walk-in Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900">Record Walk-in / Phone Enquiry</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateEnquiry} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Candidate Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aman Sharma"
                    value={newEnquiry.name}
                    onChange={(e) => setNewEnquiry({ ...newEnquiry, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit number"
                      value={newEnquiry.phone}
                      onChange={(e) => setNewEnquiry({ ...newEnquiry, phone: e.target.value.replace(/[^0-9]/g, '') })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="Optional"
                      value={newEnquiry.email}
                      onChange={(e) => setNewEnquiry({ ...newEnquiry, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Course Interested *
                  </label>
                  <select
                    value={newEnquiry.course}
                    onChange={(e) => setNewEnquiry({ ...newEnquiry, course: e.target.value })}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-bold bg-white outline-none cursor-pointer"
                  >
                    <option value="Class 9 (CBSE / ICSE / Foundation)">Class 9 (CBSE / ICSE / Foundation)</option>
                    <option value="Class 10 (CBSE Board & Foundation)">Class 10 (CBSE Board & Foundation)</option>
                    <option value="Class 11 (Science - PCM / PCB)">Class 11 (Science - PCM / PCB)</option>
                    <option value="Class 11 (Commerce & Humanities)">Class 11 (Commerce & Humanities)</option>
                    <option value="Class 12 (Board & Competitive Entrance)">Class 12 (Board & Competitive Entrance)</option>
                    <option value="Spoken English & Communication Skills">Spoken English & Communication Skills</option>
                    <option value="Personality Development">Personality Development</option>
                    <option value="IELTS / PTE Academic Preparation">IELTS / PTE Academic Preparation</option>
                    <option value="Tally Prime with GST">Tally Prime with GST</option>
                    <option value="Advanced Excel & Data Analytics">Advanced Excel & Data Analytics</option>
                    <option value="Digital Marketing & Social Media">Digital Marketing & Social Media</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Counseling Notes / Query
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any specific batch timing, subject focus, or parent expectations..."
                    value={newEnquiry.message}
                    onChange={(e) => setNewEnquiry({ ...newEnquiry, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-medium outline-none resize-none"
                  />
                </div>

                <div className="flex gap-2.5 justify-end pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow transition disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Enquiry'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Enquiry Modal */}
        {isEditModalOpen && editingEnquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900">Edit Enquiry Lead</h3>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Candidate Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value.replace(/[^0-9]/g, '') })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Course Interested *
                    </label>
                    <input
                      type="text"
                      required
                      value={editForm.course}
                      onChange={(e) => setEditForm({ ...editForm, course: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Status *
                    </label>
                    <select
                      value={editForm.status}
                      onChange={(e) => setEditForm({ ...editForm, status: e.target.value as EnquiryStatus })}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-bold bg-white outline-none cursor-pointer"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Trial Class">Trial Class</option>
                      <option value="Enrolled">Enrolled</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Counseling Notes / Query
                  </label>
                  <textarea
                    rows={3}
                    value={editForm.message}
                    onChange={(e) => setEditForm({ ...editForm, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-medium outline-none resize-none"
                  />
                </div>

                <div className="flex gap-2.5 justify-end pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow transition disabled:opacity-50"
                  >
                    {saving ? 'Saving Changes...' : 'Save Changes'}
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
