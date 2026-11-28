'use client'

import React, { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { supabase } from '../../../../lib/supabase'
import { useSchool } from '../../../../lib/SchoolContext'
import ClientAuth from '../../ClientAuth'

export type CourseWing = 'School & Academic Coaching' | 'Spoken English & Personal Growth' | 'Computer & Digital Skills'

export type AcademyCourse = {
  id: string
  dbId?: string // Supabase classes.id if persisted
  name: string
  wing: CourseWing
  description: string
  duration: string
  targetAudience: string
  monthlyFee?: number
  isFeatured?: boolean
  studentsCount?: number
}

const DEFAULT_COURSES: AcademyCourse[] = [
  // 1. School & Academic Coaching
  {
    id: 'crs-ac-01',
    name: 'Class 9 (CBSE / ICSE / Foundation)',
    wing: 'School & Academic Coaching',
    description: 'Comprehensive coaching in Mathematics, Science, English, and Social Studies.',
    duration: '1 Academic Year',
    targetAudience: 'Class 9 Students'
  },
  {
    id: 'crs-ac-02',
    name: 'Class 10 (CBSE Board & Foundation)',
    wing: 'School & Academic Coaching',
    description: 'Targeted Board examination preparation, concept clarity, and past paper simulations.',
    duration: '1 Academic Year',
    targetAudience: 'Class 10 Board Aspirants'
  },
  {
    id: 'crs-ac-03',
    name: 'Class 11 (Science - PCM / PCB)',
    wing: 'School & Academic Coaching',
    description: 'Advanced Physics, Chemistry, Mathematics, and Biology with competitive foundations.',
    duration: '1 Academic Year',
    targetAudience: 'Class 11 Science Students'
  },
  {
    id: 'crs-ac-04',
    name: 'Class 11 (Commerce & Humanities)',
    wing: 'School & Academic Coaching',
    description: 'Accountancy, Economics, Business Studies, and Applied Mathematics.',
    duration: '1 Academic Year',
    targetAudience: 'Class 11 Commerce Students'
  },
  {
    id: 'crs-ac-05',
    name: 'Class 12 (Board & Competitive Entrance)',
    wing: 'School & Academic Coaching',
    description: 'Strict NCERT rigor, exemplar practice, and board syllabus mastery.',
    duration: '1 Academic Year',
    targetAudience: 'Class 12 Board Aspirants'
  },
  {
    id: 'crs-ac-06',
    name: 'Classes 1–8 Junior Foundations',
    wing: 'School & Academic Coaching',
    description: 'Strong base in English grammar, Mathematics fundamentals, and General Science.',
    duration: 'Annual Coaching',
    targetAudience: 'Junior Students'
  },

  // 2. Spoken English & Personal Growth
  {
    id: 'crs-sp-01',
    name: 'Spoken English & Communication Skills',
    wing: 'Spoken English & Personal Growth',
    description: 'Practical daily speaking drills, active vocabulary building, and hesitation removal.',
    duration: '3 Months',
    targetAudience: 'Students, Job Seekers, Adults'
  },
  {
    id: 'crs-sp-02',
    name: 'Personality Development',
    wing: 'Spoken English & Personal Growth',
    description: 'Body language, confidence building, social etiquette, and presentation skills.',
    duration: '2 Months',
    targetAudience: 'All age groups'
  },
  {
    id: 'crs-sp-03',
    name: 'Interview Preparation & GD',
    wing: 'Spoken English & Personal Growth',
    description: 'Mock interviews, resume crafting, HR question frameworks, and group discussion drills.',
    duration: '1 Month Intensive',
    targetAudience: 'Graduates & Professionals'
  },
  {
    id: 'crs-sp-04',
    name: 'IELTS / PTE Academic Preparation',
    wing: 'Spoken English & Personal Growth',
    description: 'Speaking, Reading, Writing, and Listening modular coaching with real band scoring criteria.',
    duration: '2 to 3 Months',
    targetAudience: 'Study Abroad & Immigration Aspirants'
  },

  // 3. Computer & Digital Skills
  {
    id: 'crs-cs-01',
    name: 'MS Office & Computer Fundamentals',
    wing: 'Computer & Digital Skills',
    description: 'Hands-on training in Word documents, PowerPoint presentations, and computer operations.',
    duration: '2 Months',
    targetAudience: 'Beginners & Students'
  },
  {
    id: 'crs-cs-02',
    name: 'Advanced Excel & Data Analytics',
    wing: 'Computer & Digital Skills',
    description: 'VLOOKUP, XLOOKUP, Pivot Tables, Macros, Data Dashboards, and Financial Formulas.',
    duration: '2 Months',
    targetAudience: 'Office Executives & Students'
  },
  {
    id: 'crs-cs-03',
    name: 'Tally Prime with GST',
    wing: 'Computer & Digital Skills',
    description: 'Practical bookkeeping, journal entries, GST taxation, invoicing, and balance sheets.',
    duration: '3 Months',
    targetAudience: 'Commerce Students & Accountants'
  },
  {
    id: 'crs-cs-04',
    name: 'Digital Marketing & Social Media',
    wing: 'Computer & Digital Skills',
    description: 'SEO, Google Ads, Meta Ads, social media content strategy, and business lead generation.',
    duration: '3 Months',
    targetAudience: 'Entrepreneurs & Marketers'
  },
  {
    id: 'crs-cs-05',
    name: 'Website Designing & Modern Web',
    wing: 'Computer & Digital Skills',
    description: 'Responsive web layouts, HTML5, CSS3, modern UI styling, and hosting fundamentals.',
    duration: '3 Months',
    targetAudience: 'Aspiring Web Creators'
  }
]

export default function CoursesManagementPage() {
  const { schoolId } = useSchool()
  const [courses, setCourses] = useState<AcademyCourse[]>(DEFAULT_COURSES)
  const [selectedWing, setSelectedWing] = useState<string>('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [studentCounts, setStudentCounts] = useState<Record<string, number>>({})
  const [enrolledStudentsMap, setEnrolledStudentsMap] = useState<Record<string, Array<{ id: string; full_name: string; section?: string }>>>({})
  const [loading, setLoading] = useState(true)
  
  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isViewStudentsOpen, setIsViewStudentsOpen] = useState(false)
  const [selectedCourseForView, setSelectedCourseForView] = useState<AcademyCourse | null>(null)
  
  const [editingCourse, setEditingCourse] = useState<AcademyCourse | null>(null)
  const [editForm, setEditForm] = useState({
    name: '',
    wing: 'School & Academic Coaching' as CourseWing,
    duration: '',
    targetAudience: '',
    description: ''
  })
  const [formSaving, setFormSaving] = useState(false)

  const [newCourse, setNewCourse] = useState({
    name: '',
    wing: 'School & Academic Coaching' as CourseWing,
    duration: '',
    targetAudience: '',
    description: ''
  })

  // Load classes from Supabase and student enrollments
  const loadData = async () => {
    setLoading(true)
    try {
      let dbClasses: Array<{ id: string; name: string }> = []
      let studentList: any[] = []

      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)

      if (isUuid) {
        // Fetch classes from Supabase
        const { data: cData, error: cErr } = await supabase
          .from('classes')
          .select('id, name')
          .eq('school_id', schoolId)
          .order('name', { ascending: true })

        if (!cErr && cData) {
          dbClasses = cData
        }

        // Fetch students to compute real enrollment per course
        const { data: sData } = await supabase
          .from('students')
          .select('id, full_name, class_name, section')
          .eq('school_id', schoolId)

        if (sData) {
          studentList = sData
        }
      }

      // Compute enrollment count and list of students per course
      const counts: Record<string, number> = {}
      const stMap: Record<string, Array<{ id: string; full_name: string; section?: string }>> = {}

      studentList.forEach(s => {
        const cName = s.class_name || ''
        counts[cName] = (counts[cName] || 0) + 1
        if (!stMap[cName]) stMap[cName] = []
        stMap[cName].push({ id: s.id, full_name: s.full_name, section: s.section })
      })

      setStudentCounts(counts)
      setEnrolledStudentsMap(stMap)

      // Read local custom courses
      let customCourses: AcademyCourse[] = []
      try {
        const stored = localStorage.getItem('rise_academy_custom_courses')
        if (stored) customCourses = JSON.parse(stored)
      } catch (e) {}

      // Build unified courses list
      const courseMap = new Map<string, AcademyCourse>()

      // 1. Put defaults
      DEFAULT_COURSES.forEach(c => {
        courseMap.set(c.name.toLowerCase().trim(), { ...c })
      })

      // 2. Put custom courses from cache
      customCourses.forEach(c => {
        courseMap.set(c.name.toLowerCase().trim(), { ...c })
      })

      // 3. Match or add DB classes
      dbClasses.forEach(dbc => {
        const key = dbc.name.toLowerCase().trim()
        if (courseMap.has(key)) {
          const existing = courseMap.get(key)!
          existing.dbId = dbc.id
          existing.name = dbc.name
        } else {
          // New class created in DB outside default catalog
          courseMap.set(key, {
            id: `crs-db-${dbc.id}`,
            dbId: dbc.id,
            name: dbc.name,
            wing: dbc.name.toLowerCase().includes('english') ? 'Spoken English & Personal Growth' :
                  dbc.name.toLowerCase().includes('excel') || dbc.name.toLowerCase().includes('tally') || dbc.name.toLowerCase().includes('computer') ? 'Computer & Digital Skills' : 'School & Academic Coaching',
            description: `Active educational program for ${dbc.name} at Rise Academy.`,
            duration: 'Semester / Annual',
            targetAudience: 'Enrolled Academy Students'
          })
        }
      })

      setCourses(Array.from(courseMap.values()))
    } catch (err) {
      console.warn('Error loading course stats:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [schoolId])

  const filteredCourses = useMemo(() => {
    return courses.filter(c => {
      const matchesWing = selectedWing === 'All' || c.wing === selectedWing
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.targetAudience.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesWing && matchesSearch
    })
  }, [courses, selectedWing, searchTerm])

  // CREATE COURSE
  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = newCourse.name.trim()
    if (!trimmedName) return

    // Duplicate check
    if (courses.some(c => c.name.toLowerCase() === trimmedName.toLowerCase())) {
      alert(`A course named "${trimmedName}" already exists.`)
      return
    }

    setFormSaving(true)
    try {
      let dbId: string | undefined = undefined
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)

      if (isUuid) {
        // Insert into classes table
        const { data: newCls, error: insertErr } = await supabase
          .from('classes')
          .insert({
            school_id: schoolId,
            name: trimmedName
          })
          .select('id')
          .single()

        if (insertErr) {
          // If already exists in DB, fetch its ID
          const { data: existing } = await supabase
            .from('classes')
            .select('id')
            .eq('school_id', schoolId)
            .eq('name', trimmedName)
            .single()
          if (existing) dbId = existing.id
        } else if (newCls) {
          dbId = newCls.id
        }
      }

      const created: AcademyCourse = {
        id: dbId ? `crs-db-${dbId}` : `crs-custom-${Date.now()}`,
        dbId,
        name: trimmedName,
        wing: newCourse.wing,
        duration: newCourse.duration.trim() || 'Custom Duration',
        targetAudience: newCourse.targetAudience.trim() || 'Coaching Students',
        description: newCourse.description.trim() || 'Specialized training program at Rise Academy.'
      }

      // Save to local cache
      const stored = localStorage.getItem('rise_academy_custom_courses')
      const list: AcademyCourse[] = stored ? JSON.parse(stored) : []
      list.push(created)
      localStorage.setItem('rise_academy_custom_courses', JSON.stringify(list))

      setCourses(prev => [created, ...prev])
      setIsAddModalOpen(false)
      setNewCourse({
        name: '',
        wing: 'School & Academic Coaching',
        duration: '',
        targetAudience: '',
        description: ''
      })
      alert(`Course "${trimmedName}" added successfully!`)
    } catch (err: any) {
      alert(err.message || 'Failed to add course')
    } finally {
      setFormSaving(false)
    }
  }

  // OPEN EDIT MODAL
  const handleOpenEdit = (course: AcademyCourse) => {
    setEditingCourse(course)
    setEditForm({
      name: course.name,
      wing: course.wing,
      duration: course.duration,
      targetAudience: course.targetAudience,
      description: course.description
    })
    setIsEditModalOpen(true)
  }

  // SAVE EDIT
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCourse) return
    const newName = editForm.name.trim()
    if (!newName) return

    setFormSaving(true)
    try {
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      
      if (isUuid && editingCourse.dbId) {
        // Update classes table
        const { error: updateErr } = await supabase
          .from('classes')
          .update({ name: newName })
          .eq('id', editingCourse.dbId)

        if (updateErr) throw updateErr

        // If course name changed, update enrolled students' class_name
        if (newName !== editingCourse.name) {
          await supabase
            .from('students')
            .update({ class_name: newName })
            .eq('school_id', schoolId)
            .eq('class_name', editingCourse.name)
        }
      }

      // Update in local cache
      const stored = localStorage.getItem('rise_academy_custom_courses')
      if (stored) {
        const list: AcademyCourse[] = JSON.parse(stored)
        const updatedList = list.map(c => c.name === editingCourse.name ? { ...c, ...editForm, name: newName } : c)
        localStorage.setItem('rise_academy_custom_courses', JSON.stringify(updatedList))
      }

      setIsEditModalOpen(false)
      await loadData()
      alert(`Course updated successfully!`)
    } catch (err: any) {
      alert(err.message || 'Failed to update course')
    } finally {
      setFormSaving(false)
    }
  }

  // DELETE COURSE (With Enrollment Safety Check)
  const handleDeleteCourse = async (course: AcademyCourse) => {
    const enrolledCount = studentCounts[course.name] || 0
    if (enrolledCount > 0) {
      alert(
        `Cannot delete course "${course.name}":\n\n` +
        `There are currently ${enrolledCount} active student(s) enrolled in this course.\n\n` +
        `To delete this course, please transfer or reassign enrolled students to another course first.`
      )
      return
    }

    if (!confirm(`Are you sure you want to delete the course "${course.name}"?\n\nThis action cannot be undone.`)) {
      return
    }

    try {
      const isUuid = schoolId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)

      if (isUuid && course.dbId) {
        const { error: delErr } = await supabase
          .from('classes')
          .delete()
          .eq('id', course.dbId)

        if (delErr) throw delErr
      }

      // Clean local cache
      const stored = localStorage.getItem('rise_academy_custom_courses')
      if (stored) {
        const list: AcademyCourse[] = JSON.parse(stored)
        const updated = list.filter(c => c.name !== course.name && c.id !== course.id)
        localStorage.setItem('rise_academy_custom_courses', JSON.stringify(updated))
      }

      setCourses(prev => prev.filter(c => c.id !== course.id && c.name !== course.name))
      alert(`Course "${course.name}" has been deleted.`)
    } catch (err: any) {
      alert(err.message || 'Failed to delete course')
    }
  }

  // OPEN VIEW ENROLLED STUDENTS
  const handleOpenViewStudents = (course: AcademyCourse) => {
    setSelectedCourseForView(course)
    setIsViewStudentsOpen(true)
  }

  return (
    <>
      <ClientAuth />
      <div className="max-w-7xl mx-auto space-y-6 text-slate-800">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60 font-black text-[10px] uppercase tracking-wider">
                Academic Catalog
              </span>
              <span className="text-xs text-slate-400 font-semibold">• {courses.length} Active Courses</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
              Course Management
            </h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              Manage the 3 core educational wings of Rise Academy: School Coaching, English Fluency, and Digital Skills.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
          >
            <span>+ Add New Course</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Wing selector tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl w-full sm:w-auto">
              {['All', 'School & Academic Coaching', 'Spoken English & Personal Growth', 'Computer & Digital Skills'].map((w) => (
                <button
                  key={w}
                  onClick={() => setSelectedWing(w)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    selectedWing === w
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {w === 'All' ? 'All Wings' : w.split(' ')[0] + ' ' + (w.split(' ')[1] || '')}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition"
              />
              <svg className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Loading & Empty State */}
        {loading ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-3" />
            <p className="text-xs font-bold text-slate-500">Loading courses and enrollment data...</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80 space-y-2">
            <p className="text-sm font-bold text-slate-700">No courses found matching &quot;{searchTerm}&quot;</p>
            <p className="text-xs text-slate-400">Try adjusting your search or wing filter, or create a new course.</p>
          </div>
        ) : (
          /* Courses Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCourses.map((c) => {
              const enrolled = studentCounts[c.name] || 0
              const isAcademic = c.wing === 'School & Academic Coaching'
              const isEnglish = c.wing === 'Spoken English & Personal Growth'

              return (
                <div
                  key={c.id}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                        isAcademic
                          ? 'bg-blue-50 text-blue-700 border border-blue-100'
                          : isEnglish
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : 'bg-amber-50 text-amber-800 border border-amber-200/60'
                      }`}>
                        {c.wing}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                        ⏱ {c.duration}
                      </span>
                    </div>

                    <h3 className="text-sm font-black text-slate-900 leading-snug">
                      {c.name}
                    </h3>

                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {c.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Audience</span>
                        <span className="font-bold text-slate-700">{c.targetAudience}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Enrolled</span>
                        <button
                          onClick={() => handleOpenViewStudents(c)}
                          className="font-black text-slate-900 inline-flex items-center gap-1 hover:text-indigo-600 transition cursor-pointer"
                          title="Click to view enrolled students"
                        >
                          <span className={`w-2 h-2 rounded-full ${enrolled > 0 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                          {enrolled} Students
                        </button>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100/70">
                      <button
                        onClick={() => handleOpenViewStudents(c)}
                        className="px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg transition"
                      >
                        Enrolled ({enrolled})
                      </button>
                      <button
                        onClick={() => handleOpenEdit(c)}
                        className="px-2.5 py-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(c)}
                        className="px-2.5 py-1 text-[11px] font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 rounded-lg transition"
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

        {/* Modal: Add Course */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900">Add New Academy Course</h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddCourse} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Course Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Class 10 Science & Math Batch"
                    value={newCourse.name}
                    onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Academic Wing *
                    </label>
                    <select
                      value={newCourse.wing}
                      onChange={(e) => setNewCourse({ ...newCourse, wing: e.target.value as CourseWing })}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-bold bg-white outline-none cursor-pointer"
                    >
                      <option value="School & Academic Coaching">School Coaching</option>
                      <option value="Spoken English & Personal Growth">Spoken English</option>
                      <option value="Computer & Digital Skills">Computer Skills</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Duration
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 3 Months / Annual"
                      value={newCourse.duration}
                      onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Target Students / Audience
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Class 10 Board Students"
                    value={newCourse.targetAudience}
                    onChange={(e) => setNewCourse({ ...newCourse, targetAudience: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Course Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide overview of topics, syllabus, or learning objectives..."
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-medium outline-none resize-none"
                  />
                </div>

                <div className="flex gap-2.5 justify-end pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formSaving}
                    className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow transition disabled:opacity-50"
                  >
                    {formSaving ? 'Saving...' : 'Save Course'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Edit Course */}
        {isEditModalOpen && editingCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-black text-slate-900">Edit Course</h3>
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
                    Course Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Academic Wing *
                    </label>
                    <select
                      value={editForm.wing}
                      onChange={(e) => setEditForm({ ...editForm, wing: e.target.value as CourseWing })}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-bold bg-white outline-none cursor-pointer"
                    >
                      <option value="School & Academic Coaching">School Coaching</option>
                      <option value="Spoken English & Personal Growth">Spoken English</option>
                      <option value="Computer & Digital Skills">Computer Skills</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={editForm.duration}
                      onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Target Students / Audience
                  </label>
                  <input
                    type="text"
                    value={editForm.targetAudience}
                    onChange={(e) => setEditForm({ ...editForm, targetAudience: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1">
                    Course Description
                  </label>
                  <textarea
                    rows={3}
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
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
                    disabled={formSaving}
                    className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow transition disabled:opacity-50"
                  >
                    {formSaving ? 'Saving Changes...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: View Enrolled Students */}
        {isViewStudentsOpen && selectedCourseForView && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-black text-slate-900">Enrolled Students</h3>
                  <p className="text-xs text-slate-400 font-semibold">{selectedCourseForView.name}</p>
                </div>
                <button
                  onClick={() => setIsViewStudentsOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2">
                {(!enrolledStudentsMap[selectedCourseForView.name] || enrolledStudentsMap[selectedCourseForView.name].length === 0) ? (
                  <p className="text-xs text-slate-400 text-center py-6">No students are currently enrolled in this course.</p>
                ) : (
                  enrolledStudentsMap[selectedCourseForView.name].map((st) => (
                    <div key={st.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-black text-xs flex items-center justify-center">
                          {st.full_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800">{st.full_name}</p>
                          <p className="text-[10px] text-slate-400 font-medium">Batch / Section: {st.section || 'General'}</p>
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
                  onClick={() => setIsViewStudentsOpen(false)}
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
