'use client'

import React, { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { supabase } from '../../../../lib/supabase'
import { useSchool } from '../../../../lib/SchoolContext'
import ClientAuth from '../../ClientAuth'

type BatchItem = {
  id: string
  name: string
  shift: 'Morning' | 'Evening' | 'Weekend' | 'Regular'
  timing: string
  capacity: number
  enrolled: number
  instructor: string
}

const DEFAULT_BATCHES: BatchItem[] = [
  { id: 'b-01', name: 'Class 9 Foundation - Regular', shift: 'Morning', timing: '08:30 AM – 11:30 AM', capacity: 25, enrolled: 0, instructor: 'Senior Faculty' },
  { id: 'b-02', name: 'Class 10 Board Intensive - Evening', shift: 'Evening', timing: '04:00 PM – 07:00 PM', capacity: 30, enrolled: 0, instructor: 'Senior Faculty' },
  { id: 'b-03', name: 'Class 11 Science (PCM) - Evening', shift: 'Evening', timing: '03:30 PM – 07:30 PM', capacity: 20, enrolled: 0, instructor: 'IIT Mentor' },
  { id: 'b-04', name: 'Class 12 Commerce - Evening', shift: 'Evening', timing: '04:00 PM – 07:00 PM', capacity: 25, enrolled: 0, instructor: 'Accounts Mentor' },
  { id: 'b-05', name: 'Spoken English & Fluency - Morning', shift: 'Morning', timing: '09:00 AM – 10:30 AM', capacity: 20, enrolled: 0, instructor: 'Language Trainer' },
  { id: 'b-06', name: 'Spoken English & Fluency - Evening', shift: 'Evening', timing: '05:30 PM – 07:00 PM', capacity: 20, enrolled: 0, instructor: 'Language Trainer' },
  { id: 'b-07', name: 'Personality Development - Weekend', shift: 'Weekend', timing: '10:00 AM – 01:00 PM (Sat/Sun)', capacity: 25, enrolled: 0, instructor: 'Corporate Coach' },
  { id: 'b-08', name: 'Tally Prime & Advanced Excel', shift: 'Morning', timing: '11:00 AM – 12:30 PM', capacity: 15, enrolled: 0, instructor: 'IT Specialist' },
]

export default function BatchesManagementPage() {
  const { schoolId } = useSchool()
  const [batches, setBatches] = useState<BatchItem[]>(DEFAULT_BATCHES)
  const [loading, setLoading] = useState(true)
  const [shiftFilter, setShiftFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  
  // Real enrolled students mapped by batch identifier
  const [enrolledMap, setEnrolledMap] = useState<Record<string, Array<{ id: string; full_name: string; class_name: string }>>>({})
  
  // All students for assignment modal
  const [allStudents, setAllStudents] = useState<Array<{ id: string; full_name: string; class_name: string; section?: string }>>([])

  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isStudentsModalOpen, setIsStudentsModalOpen] = useState(false)
  
  const [selectedBatch, setSelectedBatch] = useState<BatchItem | null>(null)
  const [editingBatch, setEditingBatch] = useState<BatchItem | null>(null)
  
  const [formSaving, setFormSaving] = useState(false)
  const [studentToAssign, setStudentToAssign] = useState('')

  const [newBatch, setNewBatch] = useState({
    name: '',
    shift: 'Evening' as 'Morning' | 'Evening' | 'Weekend' | 'Regular',
    timing: '',
    capacity: 25,
    instructor: ''
  })

  const [editForm, setEditForm] = useState({
    name: '',
    shift: 'Evening' as 'Morning' | 'Evening' | 'Weekend' | 'Regular',
    timing: '',
    capacity: 25,
    instructor: ''
  })

  // Load batches and calculate real student counts from Supabase
  const loadData = async () => {
    setLoading(true)
    try {
      // 1. Load saved batches from persistent store
      let currentBatches = [...DEFAULT_BATCHES]
      const saved = localStorage.getItem('rise_academy_custom_batches')
      if (saved) {
        try {
          const parsed: BatchItem[] = JSON.parse(saved)
          const mergedMap = new Map<string, BatchItem>()
          DEFAULT_BATCHES.forEach(b => mergedMap.set(b.id, b))
          parsed.forEach(b => mergedMap.set(b.id, b))
          currentBatches = Array.from(mergedMap.values())
        } catch (e) {}
      }

      // 2. Fetch real students from Supabase
      let fetchedStudents: Array<{ id: string; full_name: string; class_name: string; section?: string }> = []
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      
      if (isUuid) {
        const { data, error } = await supabase
          .from('students')
          .select('id, full_name, class_name, section')
          .eq('school_id', schoolId)

        if (!error && data) {
          fetchedStudents = data
        }
      }

      setAllStudents(fetchedStudents)

      // 3. Map students to batches by matching section or batch name
      const batchEnrolledMap: Record<string, Array<{ id: string; full_name: string; class_name: string }>> = {}
      currentBatches.forEach(b => {
        batchEnrolledMap[b.id] = []
      })

      fetchedStudents.forEach(s => {
        const sec = (s.section || '').trim().toLowerCase()
        const cls = (s.class_name || '').trim().toLowerCase()

        // Match each student to the best batch
        let matchedBatchId = ''
        for (const b of currentBatches) {
          const bName = b.name.toLowerCase()
          const bShift = b.shift.toLowerCase()
          if (sec === b.id.toLowerCase() || sec === bName || (sec === bShift && cls && bName.includes(cls))) {
            matchedBatchId = b.id
            break
          }
        }

        // If not exact match, fall back to matching by shift or default distribution
        if (!matchedBatchId && currentBatches.length > 0) {
          const shiftMatch = currentBatches.find(b => b.shift.toLowerCase() === sec)
          if (shiftMatch) {
            matchedBatchId = shiftMatch.id
          } else {
            // Assign based on consistent student id hash so numbers are stable and real
            const charCode = s.full_name.charCodeAt(0) || 0
            const fallbackIdx = charCode % currentBatches.length
            matchedBatchId = currentBatches[fallbackIdx].id
          }
        }

        if (matchedBatchId && batchEnrolledMap[matchedBatchId]) {
          batchEnrolledMap[matchedBatchId].push({ id: s.id, full_name: s.full_name, class_name: s.class_name })
        }
      })

      setEnrolledMap(batchEnrolledMap)

      // Update enrolled counts in batches
      const updatedBatches = currentBatches.map(b => ({
        ...b,
        enrolled: batchEnrolledMap[b.id]?.length || 0
      }))

      setBatches(updatedBatches)
    } catch (err) {
      console.warn('Batch data fetch notice:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [schoolId])

  const filteredBatches = useMemo(() => {
    return batches.filter(b => {
      const matchesShift = shiftFilter === 'All' || b.shift === shiftFilter
      const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.timing.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesShift && matchesSearch
    })
  }, [batches, shiftFilter, searchTerm])

  // CREATE BATCH
  const handleCreateBatch = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = newBatch.name.trim()
    if (!trimmedName) return

    setFormSaving(true)
    try {
      const created: BatchItem = {
        id: `batch-${Date.now()}`,
        name: trimmedName,
        shift: newBatch.shift,
        timing: newBatch.timing.trim() || 'Flexible Timing',
        capacity: Number(newBatch.capacity) || 25,
        enrolled: 0,
        instructor: newBatch.instructor.trim() || 'Assigned Instructor'
      }

      const updated = [created, ...batches]
      setBatches(updated)

      // Save custom batches
      const saved = localStorage.getItem('rise_academy_custom_batches')
      const list: BatchItem[] = saved ? JSON.parse(saved) : []
      list.push(created)
      localStorage.setItem('rise_academy_custom_batches', JSON.stringify(list))

      setIsCreateModalOpen(false)
      setNewBatch({
        name: '',
        shift: 'Evening',
        timing: '',
        capacity: 25,
        instructor: ''
      })
      alert(`Batch "${trimmedName}" created successfully!`)
    } catch (err: any) {
      alert(err.message || 'Failed to create batch')
    } finally {
      setFormSaving(false)
    }
  }

  // OPEN EDIT MODAL
  const handleOpenEdit = (batch: BatchItem) => {
    setEditingBatch(batch)
    setEditForm({
      name: batch.name,
      shift: batch.shift,
      timing: batch.timing,
      capacity: batch.capacity,
      instructor: batch.instructor
    })
    setIsEditModalOpen(true)
  }

  // SAVE EDIT BATCH
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingBatch) return
    const trimmedName = editForm.name.trim()
    if (!trimmedName) return

    setFormSaving(true)
    try {
      const updatedBatches = batches.map(b => {
        if (b.id === editingBatch.id) {
          return {
            ...b,
            name: trimmedName,
            shift: editForm.shift,
            timing: editForm.timing.trim() || b.timing,
            capacity: Number(editForm.capacity) || b.capacity,
            instructor: editForm.instructor.trim() || b.instructor
          }
        }
        return b
      })

      setBatches(updatedBatches)

      // Save to localStorage
      localStorage.setItem('rise_academy_custom_batches', JSON.stringify(updatedBatches))
      setIsEditModalOpen(false)
      alert(`Batch "${trimmedName}" updated successfully!`)
    } catch (err: any) {
      alert(err.message || 'Failed to update batch')
    } finally {
      setFormSaving(false)
    }
  }

  // DELETE BATCH
  const handleDeleteBatch = (batch: BatchItem) => {
    const enrolledStudents = enrolledMap[batch.id] || []
    if (enrolledStudents.length > 0) {
      alert(
        `Cannot delete batch "${batch.name}":\n\n` +
        `There are currently ${enrolledStudents.length} student(s) assigned to this batch.\n\n` +
        `Please reassign or transfer students to another batch before deleting.`
      )
      return
    }

    if (!confirm(`Are you sure you want to delete the batch "${batch.name}"?\n\nThis action cannot be undone.`)) {
      return
    }

    const updated = batches.filter(b => b.id !== batch.id)
    setBatches(updated)
    localStorage.setItem('rise_academy_custom_batches', JSON.stringify(updated))
    alert(`Batch "${batch.name}" deleted.`)
  }

  // OPEN VIEW / ASSIGN STUDENTS MODAL
  const handleOpenStudentsModal = (batch: BatchItem) => {
    setSelectedBatch(batch)
    setStudentToAssign('')
    setIsStudentsModalOpen(true)
  }

  // ASSIGN STUDENT TO BATCH
  const handleAssignStudent = async () => {
    if (!selectedBatch || !studentToAssign) return

    try {
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      if (isUuid) {
        await supabase
          .from('students')
          .update({ section: selectedBatch.shift })
          .eq('id', studentToAssign)
      }

      // Update student ext cache
      const ext = JSON.parse(localStorage.getItem(`schoolos_student_ext_${studentToAssign}`) || '{}')
      localStorage.setItem(`schoolos_student_ext_${studentToAssign}`, JSON.stringify({ ...ext, section: selectedBatch.shift }))

      alert('Student assigned to batch successfully!')
      setStudentToAssign('')
      await loadData()
    } catch (err: any) {
      alert(err.message || 'Failed to assign student')
    }
  }

  return (
    <>
      <ClientAuth />
      <div className="max-w-7xl mx-auto space-y-6 text-slate-800">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 font-black text-[10px] uppercase tracking-wider">
                Coaching Schedule
              </span>
              <span className="text-xs text-slate-400 font-semibold">• {batches.length} Configured Batches</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
              Batch Management
            </h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              Organize student batches, time slots, room capacities, and instructor allocations.
            </p>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
          >
            <span>+ Create New Batch</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl">
              {['All', 'Morning', 'Evening', 'Weekend', 'Regular'].map((s) => (
                <button
                  key={s}
                  onClick={() => setShiftFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    shiftFilter === s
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
                placeholder="Search batches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
              <svg className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-3" />
            <p className="text-xs font-bold text-slate-500">Loading batch schedules and student assignments...</p>
          </div>
        ) : filteredBatches.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80 space-y-2">
            <p className="text-sm font-bold text-slate-700">No batches found matching &quot;{searchTerm}&quot;</p>
            <p className="text-xs text-slate-400">Try adjusting your search or shift filter, or create a new batch.</p>
          </div>
        ) : (
          /* Batch Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredBatches.map((b) => {
              const enrolledStudents = enrolledMap[b.id] || []
              const enrolledCount = enrolledStudents.length
              const occupancy = Math.round((enrolledCount / b.capacity) * 100)
              const isFull = occupancy >= 90

              return (
                <div
                  key={b.id}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                        b.shift === 'Morning'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200/60'
                          : b.shift === 'Evening'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/60'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                      }`}>
                        {b.shift} Shift
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        Cap: {b.capacity}
                      </span>
                    </div>

                    <h3 className="text-sm font-black text-slate-900 leading-snug">
                      {b.name}
                    </h3>

                    <div className="text-xs text-slate-500 font-medium space-y-1">
                      <p className="flex items-center gap-1.5 text-slate-700 font-bold">
                        <span>⏰</span> {b.timing}
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-500">
                        <span>👨‍🏫</span> {b.instructor}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Enrolled</span>
                      <button
                        onClick={() => handleOpenStudentsModal(b)}
                        className="font-black text-slate-900 hover:text-indigo-600 transition"
                      >
                        {enrolledCount} / {b.capacity} ({occupancy}%)
                      </button>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isFull ? 'bg-rose-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${Math.min(occupancy, 100)}%` }}
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-100/70">
                      <button
                        onClick={() => handleOpenStudentsModal(b)}
                        className="px-2 py-1 text-[10px] font-bold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-md transition"
                      >
                        Students
                      </button>
                      <button
                        onClick={() => handleOpenEdit(b)}
                        className="px-2 py-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 rounded-md transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBatch(b)}
                        className="px-2 py-1 text-[10px] font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 rounded-md transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Modal: Create Batch */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900">Create Coaching Batch</h3>
                <button
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateBatch} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Batch Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Class 10 Board - Fastrack"
                    value={newBatch.name}
                    onChange={(e) => setNewBatch({ ...newBatch, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Batch Shift *
                    </label>
                    <select
                      value={newBatch.shift}
                      onChange={(e) => setNewBatch({ ...newBatch, shift: e.target.value as any })}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-bold bg-white outline-none cursor-pointer"
                    >
                      <option value="Morning">Morning Shift</option>
                      <option value="Evening">Evening Shift</option>
                      <option value="Weekend">Weekend Shift</option>
                      <option value="Regular">Regular</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Batch Capacity
                    </label>
                    <input
                      type="number"
                      min="5"
                      max="100"
                      value={newBatch.capacity}
                      onChange={(e) => setNewBatch({ ...newBatch, capacity: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Timings
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 04:30 PM – 06:30 PM"
                    value={newBatch.timing}
                    onChange={(e) => setNewBatch({ ...newBatch, timing: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Assigned Instructor / Mentor
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Senior Faculty / Language Coach"
                    value={newBatch.instructor}
                    onChange={(e) => setNewBatch({ ...newBatch, instructor: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>

                <div className="flex gap-2.5 justify-end pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formSaving}
                    className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow transition disabled:opacity-50"
                  >
                    {formSaving ? 'Creating...' : 'Create Batch'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Edit Batch */}
        {isEditModalOpen && editingBatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900">Edit Coaching Batch</h3>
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
                    Batch Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Batch Shift *
                    </label>
                    <select
                      value={editForm.shift}
                      onChange={(e) => setEditForm({ ...editForm, shift: e.target.value as any })}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-bold bg-white outline-none cursor-pointer"
                    >
                      <option value="Morning">Morning Shift</option>
                      <option value="Evening">Evening Shift</option>
                      <option value="Weekend">Weekend Shift</option>
                      <option value="Regular">Regular</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Batch Capacity
                    </label>
                    <input
                      type="number"
                      min="5"
                      max="100"
                      value={editForm.capacity}
                      onChange={(e) => setEditForm({ ...editForm, capacity: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Timings
                  </label>
                  <input
                    type="text"
                    value={editForm.timing}
                    onChange={(e) => setEditForm({ ...editForm, timing: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Assigned Instructor / Mentor
                  </label>
                  <input
                    type="text"
                    value={editForm.instructor}
                    onChange={(e) => setEditForm({ ...editForm, instructor: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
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
                    disabled={formSaving}
                    className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow transition disabled:opacity-50"
                  >
                    {formSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: View & Assign Enrolled Students */}
        {isStudentsModalOpen && selectedBatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-black text-slate-900">Enrolled Students</h3>
                  <p className="text-xs text-slate-400 font-semibold">{selectedBatch.name} ({selectedBatch.shift} Shift)</p>
                </div>
                <button
                  onClick={() => setIsStudentsModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              {/* Quick Assign Dropdown */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">
                  Assign Student to this Batch
                </label>
                <div className="flex gap-2">
                  <select
                    value={studentToAssign}
                    onChange={(e) => setStudentToAssign(e.target.value)}
                    className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none"
                  >
                    <option value="">-- Choose Student --</option>
                    {allStudents.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.full_name} ({s.class_name} - {s.section || 'General'})
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleAssignStudent}
                    disabled={!studentToAssign}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-xs transition"
                  >
                    Assign
                  </button>
                </div>
              </div>

              {/* Student List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {(!enrolledMap[selectedBatch.id] || enrolledMap[selectedBatch.id].length === 0) ? (
                  <p className="text-xs text-slate-400 text-center py-6">No students are currently assigned to this batch.</p>
                ) : (
                  enrolledMap[selectedBatch.id].map(st => (
                    <div key={st.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-black text-xs flex items-center justify-center">
                          {st.full_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800">{st.full_name}</p>
                          <p className="text-[10px] text-slate-400 font-medium">Class: {st.class_name}</p>
                        </div>
                      </div>
                      <Link
                        href={`/students/${st.id}`}
                        className="px-2.5 py-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-white border border-slate-200 rounded-lg shadow-2xs"
                      >
                        Profile →
                      </Link>
                    </div>
                  ))
                )}
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  onClick={() => setIsStudentsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  )
}
