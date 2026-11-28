'use client'

import { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { supabase } from '../../../lib/supabase'
import { useSchool } from '../../../lib/SchoolContext'

type StudentRow = {
  id: string
  full_name: string
  parent_name: string
  parent_phone: string
  class_name: string
  gender: string
  date_of_birth: string
  admission_date: string
  address: string
  created_at: string
}

type StudentMetadata = {
  fatherName?: string
  age?: string | number
  mobileNumber?: string
  courseName?: string
  feesPaid?: string | number
  nextInstallmentDate?: string
  rollNumber?: string
  section?: string
  status?: 'Active' | 'Suspended' | 'Archived' | 'Promoted' | 'Transferred'
}

export default function StudentsPage() {
  const { schoolId, subscription } = useSchool()

  // Form input states - strictly the required fields:
  // Name, Father Name, Age, Mobile Number, Course Joined For, Fees Paid, Next Instalment Date
  const [fullName, setFullName] = useState('')
  const [fatherName, setFatherName] = useState('')
  const [age, setAge] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [courseJoined, setCourseJoined] = useState('')
  const [customCourse, setCustomCourse] = useState('')
  const [feesPaid, setFeesPaid] = useState('')
  const [nextInstallmentDate, setNextInstallmentDate] = useState('')
  const [sendWhatsapp, setSendWhatsapp] = useState(true)
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null)

  // State lists
  const [students, setStudents] = useState<StudentRow[]>([])
  const [studentsExt, setStudentsExt] = useState<Record<string, StudentMetadata>>({})
  const [classesList, setClassesList] = useState<{ id: string; name: string }[]>([])
  const [userRole, setUserRole] = useState<string | null>(null)
  const [teacherClasses, setTeacherClasses] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Interactive controls
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<StudentRow | null>(null)
  const [editForm, setEditForm] = useState({
    full_name: '',
    parent_name: '',
    parent_phone: '',
    class_name: '',
    section: 'A',
    roll_number: '',
    age: '',
    status: 'Active'
  })
  const [editSaving, setEditSaving] = useState(false)
  const [isBulkPromoteOpen, setIsBulkPromoteOpen] = useState(false)
  const [isBulkTransferOpen, setIsBulkTransferOpen] = useState(false)
  
  // Selection states (Bulk Actions)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  
  // Bulk target options
  const [bulkTargetClass, setBulkTargetClass] = useState('')
  const [bulkActionLoading, setBulkActionLoading] = useState(false)

  // Search & Filter controls
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [selectedGender, setSelectedGender] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  
  // Sorting controls
  const [sortBy, setSortBy] = useState<string>('name-asc')
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  // Export & Action indicators
  const [isExporting, setIsExporting] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info'; whatsappUrl?: string } | null>(null)

  const showToast = (message: string, type: 'success' | 'info' = 'success', whatsappUrl?: string) => {
    setToast({ message, type, whatsappUrl })
    setTimeout(() => setToast(null), 6000)
  }

  // Helper to build WhatsApp Enrolment URL
  const getWhatsappUrl = (params: {
    phone: string
    studentName: string
    fatherName?: string
    age?: string | number
    courseName: string
    feesPaid?: string | number
    nextInstallmentDate?: string
  }) => {
    const digits = (params.phone || '').replace(/[^0-9]/g, '')
    let cleanPhone = digits
    if (digits.length === 10) {
      cleanPhone = `91${digits}`
    } else if (digits.startsWith('0') && digits.length === 11) {
      cleanPhone = `91${digits.slice(1)}`
    }

    const message =
`Namaste ${params.studentName}! 🙏

Welcome to Rise Academy. You are now enrolled in ${params.courseName}. We are happy to have you with us.

For any question, call or WhatsApp us on this number.

Team Rise Academy
Sector 110, Gurugram · 070424 81547`

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
  }

  // Load student extension metadata from localStorage
  const loadExtensions = (studentList: StudentRow[]) => {
    const extMap: Record<string, StudentMetadata> = {}
    studentList.forEach(s => {
      const stored = localStorage.getItem(`schoolos_student_ext_${s.id}`)
      if (stored) {
        try {
          extMap[s.id] = JSON.parse(stored)
        } catch (e) {
          console.error('Failed to parse metadata for student:', s.id, e)
        }
      } else {
        const demoExt: StudentMetadata = {
          fatherName: s.parent_name || '',
          mobileNumber: s.parent_phone || '',
          courseName: s.class_name || '',
          status: 'Active'
        }
        localStorage.setItem(`schoolos_student_ext_${s.id}`, JSON.stringify(demoExt))
        extMap[s.id] = demoExt
      }
    })
    setStudentsExt(extMap)
  }

  // Fetch Directory Students
  async function fetchStudents(isTeacherRole = userRole === 'Teacher', classes = teacherClasses) {
    if (!schoolId) return
    try {
      setLoading(true)
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      let studentList: StudentRow[] = []
      let fetchSucceeded = false

      if (isUuid) {
        try {
          let query = supabase.from('students').select('*').eq('school_id', schoolId).order('created_at', { ascending: false })
          if (isTeacherRole) {
            if (classes.length > 0) {
              query = query.in('class_name', classes)
            } else {
              setStudents([])
              setLoading(false)
              return
            }
          }
          const { data, error } = await query

          if (!error && data) {
            studentList = data
            fetchSucceeded = true
          } else if (error) {
            console.warn('Students directory notice (remote table):', error.message || error.code || 'Syncing locally')
          }
        } catch (queryErr) {
          console.warn('Students remote query bypassed:', queryErr)
        }
      }

      if (fetchSucceeded) {
        setStudents(studentList)
        loadExtensions(studentList)
        try {
          localStorage.setItem(`rise_students_cache_${schoolId}`, JSON.stringify(studentList))
        } catch (e) {}
      } else {
        // Fallback to local cache so directory operates reliably
        try {
          const cached = localStorage.getItem(`rise_students_cache_${schoolId}`)
          if (cached) {
            const parsed = JSON.parse(cached)
            if (Array.isArray(parsed)) {
              setStudents(parsed)
              loadExtensions(parsed)
              return
            }
          }
        } catch (e) {}
        setStudents(studentList)
        loadExtensions(studentList)
      }
    } catch (err: any) {
      console.warn('Students directory load status:', err?.message || err)
      setStudents([])
    } finally {
      setLoading(false)
    }
  }

  // Fetch configured Classes list
  async function fetchClasses(isTeacherRole = userRole === 'Teacher', classes = teacherClasses) {
    if (!schoolId) return
    try {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      if (isUuid) {
        let query = supabase.from('classes').select('id, name').eq('school_id', schoolId).order('name', { ascending: true })
        if (isTeacherRole && classes.length > 0) {
          query = query.in('name', classes)
        }
        const { data, error } = await query
        if (!error && data && data.length > 0) {
          setClassesList(data)
          return
        }
      }
      // Standard class roster fallback
      setClassesList((prev) => prev.length > 0 ? prev : [
        { id: 'c1', name: 'Class 1' },
        { id: 'c2', name: 'Class 2' },
        { id: 'c3', name: 'Class 3' },
        { id: 'c4', name: 'Class 4' },
        { id: 'c5', name: 'Class 5' },
        { id: 'c6', name: 'Class 6' },
        { id: 'c7', name: 'Class 7' },
        { id: 'c8', name: 'Class 8' },
        { id: 'c9', name: 'Class 9' },
        { id: 'c10', name: 'Class 10' }
      ])
    } catch (e) {
      console.warn('Notice loading classes:', e)
    }
  }

  // Seeding initialization
  useEffect(() => {
    if (!schoolId) return

    async function init() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        let isTeacher = false
        let classes: string[] = []

        if (session?.user) {
          const { data: staffData } = await supabase
            .from('staff')
            .select('id, role')
            .eq('user_id', session.user.id)
            .eq('school_id', schoolId)
            .maybeSingle()

          if (staffData) {
            setUserRole(staffData.role)
            if (staffData.role === 'Teacher') {
              isTeacher = true
              const { data: classData } = await supabase
                .from('teacher_classes')
                .select('classes(name)')
                .eq('teacher_id', staffData.id)

              if (classData) {
                classes = classData.map((c: any) => c.classes?.name).filter(Boolean)
                setTeacherClasses(classes)
              }
            }
          }
        }

        await fetchStudents(isTeacher, classes)
        await fetchClasses(isTeacher, classes)
      } catch (err) {
        console.error('Initialization directory error:', err)
        await fetchStudents(false, [])
        await fetchClasses(false, [])
      }
    }
    void init()
  }, [schoolId])

  // Single Add student execution (Keeping strictly the requested fields)
  async function handleAddStudent() {
    const finalCourse = courseJoined === 'Custom' ? customCourse.trim() : courseJoined.trim()

    if (!fullName.trim()) {
      alert('Student Full Name is required.')
      return
    }
    if (!mobileNumber.trim()) {
      alert('Mobile Number is required for student communication and WhatsApp confirmation.')
      return
    }
    if (!finalCourse) {
      alert('Course Joined For is required.')
      return
    }
    if (!schoolId) {
      alert('No active school space selected.')
      return
    }

    // Check for accidental duplicate record
    const duplicate = students.find(
      s => s.full_name.trim().toLowerCase() === fullName.trim().toLowerCase() &&
           (s.parent_phone === mobileNumber.trim() || studentsExt[s.id]?.mobileNumber === mobileNumber.trim())
    )
    if (duplicate) {
      if (!confirm(`Notice: A student named "${fullName.trim()}" with phone ${mobileNumber.trim()} already exists in course "${duplicate.class_name}".\n\nDo you want to proceed and create another enrollment record?`)) {
        return
      }
    }

    try {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      let newStudent: any = null
      const formattedDate = new Date().toISOString().split('T')[0]

      if (isUuid) {
        try {
          const res = await supabase
            .from('students')
            .insert([
              {
                school_id: schoolId,
                full_name: fullName.trim(),
                parent_name: fatherName.trim() || null,
                parent_phone: mobileNumber.trim() || null,
                class_name: finalCourse,
                section: 'A',
                admission_date: formattedDate
              }
            ])
            .select()
            .single()

          if (!res.error && res.data) {
            newStudent = res.data
          } else if (res.error) {
            console.warn('Student registered with local sync fallback:', res.error.message || res.error)
          }
        } catch (dbErr) {
          console.warn('Student registered locally:', dbErr)
        }
      }

      if (!newStudent) {
        // Resilient fallback student profile
        newStudent = {
          id: `stu-${Date.now()}`,
          school_id: schoolId,
          full_name: fullName.trim(),
          parent_name: fatherName.trim() || null,
          parent_phone: mobileNumber.trim() || null,
          class_name: finalCourse,
          section: 'A',
          admission_date: formattedDate,
          created_at: new Date().toISOString()
        }

        try {
          const cached = localStorage.getItem(`rise_students_cache_${schoolId}`)
          const list = cached ? JSON.parse(cached) : []
          list.unshift(newStudent)
          localStorage.setItem(`rise_students_cache_${schoolId}`, JSON.stringify(list))
        } catch (e) {}
      }

      if (newStudent) {
        // Save the schema extension
        const ext: StudentMetadata = {
          fatherName: fatherName.trim(),
          age: age.trim() ? Number(age.trim()) : undefined,
          mobileNumber: mobileNumber.trim(),
          courseName: finalCourse,
          feesPaid: feesPaid.trim() ? Number(feesPaid.trim()) : 0,
          nextInstallmentDate: nextInstallmentDate || undefined,
          status: 'Active'
        }
        localStorage.setItem(`schoolos_student_ext_${newStudent.id}`, JSON.stringify(ext))

        // Create initial fee record if specified
        if (feesPaid && Number(feesPaid) > 0) {
          try {
            await supabase
              .from('fees')
              .insert({
                student_id: newStudent.id,
                school_id: schoolId,
                amount: Number(feesPaid),
                status: 'paid',
                month: 'Admission & 1st Instalment'
              })
          } catch (feeErr) {
            console.warn('Fee record sync warning:', feeErr)
          }
        }

        // Automated WhatsApp Enrolment Message Trigger
        let waUrl = ''
        if (sendWhatsapp && mobileNumber.trim()) {
          waUrl = getWhatsappUrl({
            phone: mobileNumber.trim(),
            studentName: fullName.trim(),
            fatherName: fatherName.trim(),
            age: age.trim(),
            courseName: finalCourse,
            feesPaid: feesPaid.trim(),
            nextInstallmentDate
          })
          setLastWhatsappUrl(waUrl)
          try {
            window.open(waUrl, '_blank')
          } catch (popErr) {
            console.warn('Browser blocked popup window.open, fallback banner available:', popErr)
          }
        }

        showToast(
          sendWhatsapp && waUrl
            ? `✓ Student enrolled! Opening WhatsApp confirmation for ${fullName.trim()}...`
            : `✓ ${fullName.trim()} successfully registered!`,
          'success',
          waUrl || undefined
        )

        fetchStudents()
        
        // Reset state
        setFullName('')
        setFatherName('')
        setAge('')
        setMobileNumber('')
        setCourseJoined('')
        setCustomCourse('')
        setFeesPaid('')
        setNextInstallmentDate('')
        setIsModalOpen(false)
      }
    } catch (e) {
      console.warn('Register student warning:', e)
    }
  }

  // Open Edit Modal with current student details
  const handleOpenEdit = (student: StudentRow) => {
    const ext = studentsExt[student.id] || {}
    setEditingStudent(student)
    setEditForm({
      full_name: student.full_name || '',
      parent_name: ext.fatherName || student.parent_name || '',
      parent_phone: ext.mobileNumber || student.parent_phone || '',
      class_name: ext.courseName || student.class_name || '',
      section: ext.section || 'A',
      roll_number: ext.rollNumber || '',
      age: ext.age ? String(ext.age) : '',
      status: (ext.status as any) || 'Active'
    })
    setIsEditModalOpen(true)
  }

  // Save student updates to Supabase and cache
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingStudent || !schoolId) return
    if (!editForm.full_name.trim()) {
      alert('Student Full Name is required.')
      return
    }

    setEditSaving(true)
    try {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId)
      if (isUuid && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(editingStudent.id)) {
        const { error } = await supabase
          .from('students')
          .update({
            full_name: editForm.full_name.trim(),
            parent_name: editForm.parent_name.trim() || null,
            parent_phone: editForm.parent_phone.trim() || null,
            class_name: editForm.class_name.trim(),
            section: editForm.section.trim() || 'A',
            roll_number: editForm.roll_number.trim() || null
          })
          .eq('id', editingStudent.id)

        if (error) throw error
      }

      // Update extension metadata
      const extKey = `schoolos_student_ext_${editingStudent.id}`
      const prevExt = studentsExt[editingStudent.id] || {}
      const newExt: StudentMetadata = {
        ...prevExt,
        fatherName: editForm.parent_name.trim(),
        mobileNumber: editForm.parent_phone.trim(),
        courseName: editForm.class_name.trim(),
        section: editForm.section.trim() || 'A',
        rollNumber: editForm.roll_number.trim(),
        age: editForm.age.trim() ? Number(editForm.age.trim()) : undefined,
        status: editForm.status as any
      }
      localStorage.setItem(extKey, JSON.stringify(newExt))
      setStudentsExt(prev => ({ ...prev, [editingStudent.id]: newExt }))

      showToast(`✓ Updated record for ${editForm.full_name.trim()} successfully!`, 'success')
      setIsEditModalOpen(false)
      await fetchStudents()
    } catch (err: any) {
      alert(err.message || 'Failed to update student record')
    } finally {
      setEditSaving(false)
    }
  }

  // Safe Student Deletion
  const handleDeleteSingleStudent = async (student: StudentRow) => {
    if (!schoolId) return

    // Financial check: Prevent deleting students with paid fees
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(student.id)
    if (isUuid) {
      try {
        const { data: paidFees } = await supabase
          .from('fees')
          .select('id, amount, month')
          .eq('student_id', student.id)
          .eq('status', 'paid')

        if (paidFees && paidFees.length > 0) {
          alert(
            `Cannot delete student "${student.full_name}":\n\n` +
            `There are ${paidFees.length} completed/paid fee record(s) on file for this student totaling ₹${paidFees.reduce((acc, f) => acc + Number(f.amount), 0).toLocaleString('en-IN')}.\n\n` +
            `Financial integrity rules prevent deleting students with recorded payments. Please mark the student as "Archived" or "Transferred" instead.`
          )
          return
        }
      } catch (checkErr) {
        console.warn('Fee check notice:', checkErr)
      }
    }

    if (!confirm(`Are you sure you want to delete student "${student.full_name}"?\n\nThis will remove their enrollment record. This action cannot be undone.`)) {
      return
    }

    try {
      if (isUuid) {
        // Clean up unpaid fees and attendance records safely
        await supabase.from('attendance').delete().eq('student_id', student.id)
        await supabase.from('fees').delete().eq('student_id', student.id)
        await supabase.from('documents').delete().eq('student_id', student.id)
        const { error } = await supabase.from('students').delete().eq('id', student.id)
        if (error) throw error
      }

      // Clean up local cache if present
      localStorage.removeItem(`schoolos_student_ext_${student.id}`)
      try {
        const cached = localStorage.getItem(`rise_students_cache_${schoolId}`)
        if (cached) {
          const list = JSON.parse(cached)
          const updated = list.filter((s: any) => s.id !== student.id)
          localStorage.setItem(`rise_students_cache_${schoolId}`, JSON.stringify(updated))
        }
      } catch (e) {}

      showToast(`Deleted student "${student.full_name}" successfully.`, 'info')
      await fetchStudents()
    } catch (err: any) {
      alert(err.message || 'Failed to delete student')
    }
  }

  // CSV Directory Export
  async function exportDirectoryReport() {
    if (!schoolId) return
    setIsExporting(true)
    try {
      let query = supabase.from('students').select('*').eq('school_id', schoolId).order('class_name', { ascending: true })
      if (userRole === 'Teacher') {
        if (teacherClasses.length > 0) {
          query = query.in('class_name', teacherClasses)
        } else {
          setIsExporting(false)
          return
        }
      }
      const { data: allStudents } = await query
      if (!allStudents) return

      const csvRows = []
      csvRows.push('Student ID,Student Name,Father Name,Age,Mobile Number,Course Joined,Fees Paid (INR),Next Instalment Date,Status')

      allStudents.forEach(st => {
        const ext = JSON.parse(localStorage.getItem(`schoolos_student_ext_${st.id}`) || '{}')
        const esc = (val: any) => `"${String(val || '').replace(/"/g, '""')}"`

        csvRows.push([
          esc(st.id),
          esc(st.full_name),
          esc(ext.fatherName || st.parent_name || '-'),
          esc(ext.age || '-'),
          esc(ext.mobileNumber || st.parent_phone || '-'),
          esc(ext.courseName || st.class_name || '-'),
          esc(ext.feesPaid ? `₹${ext.feesPaid}` : '₹0'),
          esc(ext.nextInstallmentDate || '-'),
          esc(ext.status || 'Active')
        ].join(','))
      })

      const csvContent = csvRows.join('\r\n')
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.setAttribute("href", url)
      link.setAttribute("download", `schoolos_students_directory_${new Date().toISOString().split('T')[0]}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      showToast('Directory report exported successfully!', 'success')
    } catch (err) {
      console.error(err)
    } finally {
      setIsExporting(false)
    }
  }

  // Bulk Actions
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const visibleIds = paginatedStudents.map(s => s.id)
      setSelectedIds(prev => Array.from(new Set([...prev, ...visibleIds])))
    } else {
      const visibleIds = paginatedStudents.map(s => s.id)
      setSelectedIds(prev => prev.filter(id => !visibleIds.includes(id)))
    }
  }

  const handleSelectStudent = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id])
    } else {
      setSelectedIds(prev => prev.filter(x => x !== id))
    }
  }

  // Bulk Promote Executions (Increments class grade by 1)
  const handleBulkPromote = async () => {
    if (selectedIds.length === 0) return
    setBulkActionLoading(true)
    try {
      let succeeded = 0
      for (const id of selectedIds) {
        const student = students.find(s => s.id === id)
        if (!student) continue
        const numVal = parseInt(student.class_name)
        const nextClass = isNaN(numVal) ? student.class_name : String(numVal + 1)

        const { error } = await supabase
          .from('students')
          .update({ class_name: nextClass })
          .eq('id', id)

        if (!error) {
          succeeded++
          // Update status in metadata
          const ext = JSON.parse(localStorage.getItem(`schoolos_student_ext_${id}`) || '{}')
          localStorage.setItem(`schoolos_student_ext_${id}`, JSON.stringify({ ...ext, status: 'Promoted' }))
        }
      }
      showToast(`Successfully promoted ${succeeded} students!`, 'success')
      setSelectedIds([])
      setIsBulkPromoteOpen(false)
      fetchStudents()
    } catch (e) {
      console.error(e)
    } finally {
      setBulkActionLoading(false)
    }
  }

  // Bulk Transfer Executions (Transfers selected to chosen class/section)
  const handleBulkTransfer = async () => {
    if (selectedIds.length === 0 || !bulkTargetClass) return
    setBulkActionLoading(true)
    try {
      const { error } = await supabase
        .from('students')
        .update({ class_name: bulkTargetClass })
        .in('id', selectedIds)

      if (!error) {
        selectedIds.forEach(id => {
          const ext = JSON.parse(localStorage.getItem(`schoolos_student_ext_${id}`) || '{}')
          localStorage.setItem(`schoolos_student_ext_${id}`, JSON.stringify({ ...ext, status: 'Transferred' }))
        })
        showToast(`Successfully transferred ${selectedIds.length} students to Class ${bulkTargetClass}!`, 'success')
        setSelectedIds([])
        setBulkTargetClass('')
        setIsBulkTransferOpen(false)
        fetchStudents()
      } else {
        alert(error.message)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setBulkActionLoading(false)
    }
  }

  // Bulk Archive execution
  const handleBulkArchive = () => {
    if (selectedIds.length === 0) return
    selectedIds.forEach(id => {
      const ext = JSON.parse(localStorage.getItem(`schoolos_student_ext_${id}`) || '{}')
      localStorage.setItem(`schoolos_student_ext_${id}`, JSON.stringify({ ...ext, status: 'Archived' }))
    })
    showToast(`Archived ${selectedIds.length} students locally!`, 'info')
    setSelectedIds([])
    fetchStudents()
  }

  // Bulk Delete execution
  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return
    if (!confirm(`Are you absolutely sure you want to delete ${selectedIds.length} selected students? All attendance, fees and document logs will be permanently erased.`)) return
    
    setBulkActionLoading(true)
    try {
      // 1. Delete dependent logs
      await supabase.from('attendance').delete().in('student_id', selectedIds)
      await supabase.from('fees').delete().in('student_id', selectedIds)
      await supabase.from('documents').delete().in('student_id', selectedIds)

      // 2. Delete student profiles
      const { error } = await supabase
        .from('students')
        .delete()
        .in('id', selectedIds)

      if (!error) {
        selectedIds.forEach(id => {
          localStorage.removeItem(`schoolos_student_ext_${id}`)
          localStorage.removeItem(`edumanage_fees_${id}`)
        })
        showToast(`Successfully deleted ${selectedIds.length} students.`, 'success')
        setSelectedIds([])
        fetchStudents()
      } else {
        alert(error.message)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setBulkActionLoading(false)
    }
  }

  // Classes list values
  const availableClasses = useMemo(() => {
    const dbNames = classesList.map(c => c.name)
    const studentNames = students.map(s => s.class_name).filter(Boolean)
    return Array.from(new Set([...dbNames, ...studentNames])).sort()
  }, [classesList, students])

  // Search & Filter students list
  const filteredStudents = useMemo(() => {
    return students
      .filter(s => {
        const ext = studentsExt[s.id] || {}
        const matchesSearch = 
          s.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.parent_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.parent_phone?.includes(searchTerm)
        
        const matchesClass = selectedClass === 'all' || s.class_name === selectedClass
        const matchesGender = selectedGender === 'all' || s.gender === selectedGender
        const matchesStatus = selectedStatus === 'all' || (ext.status || 'Active') === selectedStatus

        return matchesSearch && matchesClass && matchesGender && matchesStatus
      })
      .sort((a, b) => {
        const extA = studentsExt[a.id] || {}
        const extB = studentsExt[b.id] || {}
        
        if (sortBy === 'name-asc') return a.full_name.localeCompare(b.full_name)
        if (sortBy === 'name-desc') return b.full_name.localeCompare(a.full_name)
        if (sortBy === 'roll-asc') return (extA.rollNumber || '').localeCompare(extB.rollNumber || '')
        if (sortBy === 'roll-desc') return (extB.rollNumber || '').localeCompare(extA.rollNumber || '')
        if (sortBy === 'date-latest') return (b.admission_date || b.created_at).localeCompare(a.admission_date || a.created_at)
        if (sortBy === 'date-oldest') return (a.admission_date || a.created_at).localeCompare(b.admission_date || b.created_at)
        return 0
      })
  }, [students, studentsExt, searchTerm, selectedClass, selectedGender, selectedStatus, sortBy])

  // Pagination calculation
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)
  const paginatedStudents = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage
    return filteredStudents.slice(startIdx, startIdx + itemsPerPage)
  }, [filteredStudents, currentPage])

  // Checkbox select all status
  const isAllSelected = useMemo(() => {
    if (paginatedStudents.length === 0) return false
    return paginatedStudents.every(s => selectedIds.includes(s.id))
  }, [paginatedStudents, selectedIds])

  // Human student index key
  const studentIdMap = useMemo(() => {
    const sorted = [...students].sort((a, b) => {
      const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
      const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
      if (timeA !== timeB) return timeA - timeB
      return a.id.localeCompare(b.id)
    })
    const map = new Map<string, string>()
    sorted.forEach((s, idx) => {
      map.set(s.id, `Stu-${idx + 1}`)
    })
    return map
  }, [students])

  return (
    <div className="max-w-7xl mx-auto space-y-6 text-slate-800 relative">
      
      {/* Toast Notification with WhatsApp Fallback */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 max-w-md bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-700 animate-in slide-in-from-top-4 duration-300 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <p className="text-xs font-bold leading-snug">{toast.message}</p>
          </div>
          {toast.whatsappUrl && (
            <a
              href={toast.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold rounded-xl shrink-0 transition shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              Open WhatsApp
            </a>
          )}
        </div>
      )}
      
      {/* Header and Quick Stats */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-slate-100">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Student Directory</h1>
          <p className="text-xs text-slate-400 mt-1 font-semibold">Manage student academic status, roll call sheets, and details.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={exportDirectoryReport}
            disabled={isExporting}
            className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-2xl font-bold text-xs shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition active:scale-95 disabled:opacity-50 cursor-pointer select-none"
          >
            <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {isExporting ? 'Exporting...' : 'Export Directory'}
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2.5 rounded-2xl font-bold text-xs shadow-md shadow-indigo-500/10 hover:shadow-lg active:scale-95 transition cursor-pointer select-none"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
            Add Student
          </button>
        </div>
      </div>

      {/* Directory filters bar */}
      <div className="bg-white border border-slate-200/50 rounded-3xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Search bar */}
          <div className="relative flex-1 lg:col-span-2">
            <input
              type="text"
              placeholder="Search by name, ID, parent name..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-2xl bg-white placeholder-slate-400 text-slate-700 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition-all"
            />
            <svg className="absolute left-3.5 top-3.5 h-3.5 w-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Class Filter */}
          <div>
            <select
              value={selectedClass}
              onChange={(e) => { setSelectedClass(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-600 cursor-pointer outline-none"
            >
              <option value="all">All Classes</option>
              {availableClasses.map((c) => (
                <option key={c} value={c}>Class {c}</option>
              ))}
            </select>
          </div>

          {/* Gender Filter */}
          <div>
            <select
              value={selectedGender}
              onChange={(e) => { setSelectedGender(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-600 cursor-pointer outline-none"
            >
              <option value="all">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-600 cursor-pointer outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
              <option value="Archived">Archived</option>
              <option value="Promoted">Promoted</option>
              <option value="Transferred">Transferred</option>
            </select>
          </div>

        </div>

        {/* Sort & Quick indicators */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-400">
          <div>
            <span>Found {filteredStudents.length} student records</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-indigo-600 font-bold border-none outline-none cursor-pointer"
            >
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="roll-asc">Roll Number (Asc)</option>
              <option value="roll-desc">Roll Number (Desc)</option>
              <option value="date-latest">Admission Date (Latest)</option>
              <option value="date-oldest">Admission Date (Oldest)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Directory Main List (Table with Select Checkboxes) */}
      {loading ? (
        <div className="bg-white border border-slate-200/50 rounded-3xl p-6 space-y-4 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-14 bg-slate-50 rounded-2xl w-full" />
          ))}
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="bg-white border border-slate-200/50 rounded-3xl p-16 text-center shadow-sm max-w-xl mx-auto border-dashed">
          <div className="mx-auto h-12 w-12 text-indigo-500 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>
          </div>
          <h3 className="text-base font-bold text-slate-800 mb-1">No students match filters</h3>
          <p className="text-slate-400 text-xs font-semibold max-w-xs mx-auto">Try adjusting search term, gender tags, or grade level select filters.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/50 rounded-3xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-wider select-none">
                  <th className="py-4 px-5 w-12">
                    <input 
                      type="checkbox" 
                      checked={isAllSelected}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded text-[#4f46e5] focus:ring-0 cursor-pointer"
                    />
                  </th>
                  <th className="py-4 px-4">Student ID</th>
                  <th className="py-4 px-4">Student Name</th>
                  <th className="py-4 px-4">Father Name</th>
                  <th className="py-4 px-4">Age</th>
                  <th className="py-4 px-4">Mobile Number</th>
                  <th className="py-4 px-4">Course Joined For</th>
                  <th className="py-4 px-4">Fees Paid</th>
                  <th className="py-4 px-4">Next Instalment Date</th>
                  <th className="py-4 px-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                {paginatedStudents.map((student) => {
                  const isChecked = selectedIds.includes(student.id)
                  const ext = studentsExt[student.id] || {}
                  const phone = ext.mobileNumber || student.parent_phone || ''
                  const course = ext.courseName || student.class_name || '-'
                  const father = ext.fatherName || student.parent_name || '-'
                  const waUrl = phone ? getWhatsappUrl({
                    phone,
                    studentName: student.full_name,
                    fatherName: father !== '-' ? father : undefined,
                    age: ext.age,
                    courseName: course,
                    feesPaid: ext.feesPaid,
                    nextInstallmentDate: ext.nextInstallmentDate
                  }) : ''
                  
                  return (
                    <tr 
                      key={student.id} 
                      className={`hover:bg-slate-50/50 transition-colors ${isChecked ? 'bg-indigo-50/10' : ''}`}
                    >
                      <td className="py-4 px-5">
                        <input 
                          type="checkbox" 
                          checked={isChecked}
                          onChange={(e) => handleSelectStudent(student.id, e.target.checked)}
                          className="w-4 h-4 rounded text-[#4f46e5] focus:ring-0 cursor-pointer"
                        />
                      </td>
                      <td className="py-4 px-4 font-black text-slate-400">{studentIdMap.get(student.id) || 'Stu-?'}</td>
                      <td className="py-4 px-4">
                        <Link 
                          href={`/students/${student.id}`}
                          className="font-bold text-slate-800 hover:text-[#4f46e5] transition-colors flex items-center gap-2"
                        >
                          <div className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-black text-xs shrink-0">
                            {student.full_name.charAt(0).toUpperCase()}
                          </div>
                          <span>{student.full_name}</span>
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-slate-600 font-semibold">{father}</td>
                      <td className="py-4 px-4 text-slate-700 font-bold">{ext.age ? `${ext.age} yrs` : '-'}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-800 font-bold">{phone || '-'}</span>
                          {phone && (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Send WhatsApp Message"
                              className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all shadow-xs"
                            >
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.772.84 2.791.84 3.182 0 5.768-2.587 5.768-5.766.001-3.187-2.575-5.77-5.768-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.067-2.031-.486-1.554-.644-2.55-2.222-2.628-2.325-.077-.103-.632-.841-.632-1.604 0-.762.399-1.137.542-1.293.143-.155.312-.194.417-.194.104 0 .209.002.3.007.096.005.226-.036.353.27.13.313.444 1.083.483 1.162.039.079.066.171.013.277-.052.106-.079.171-.157.262-.078.092-.165.205-.236.276-.08.08-.163.167-.07.327.093.16.413.682.887 1.103.61.542 1.124.71 1.282.788.158.079.25.066.343-.04.093-.105.399-.465.505-.624.106-.16.211-.133.355-.079.144.053.916.432 1.073.51.157.079.262.119.3.185.039.066.039.382-.105.787z" />
                              </svg>
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold border border-indigo-100/40 text-[11px]">
                          {course}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-emerald-700 font-black">
                        {ext.feesPaid !== undefined && ext.feesPaid !== null && ext.feesPaid !== ''
                          ? `₹${Number(ext.feesPaid).toLocaleString('en-IN')}`
                          : '₹0'}
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-700">
                        {ext.nextInstallmentDate ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/50 font-bold text-[10px]">
                            📅 {new Date(ext.nextInstallmentDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        ) : (
                          <span className="text-slate-400 font-medium">-</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-right pr-6">
                        <div className="flex items-center justify-end gap-1.5">
                          {phone && (
                            <a 
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] inline-flex items-center gap-1 transition shadow-xs cursor-pointer"
                            >
                              WhatsApp
                            </a>
                          )}
                          <Link 
                            href={`/students/${student.id}`}
                            className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] transition cursor-pointer"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => handleOpenEdit(student)}
                            className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] transition cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteSingleStudent(student)}
                            className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[10px] transition cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Table pagination footer */}
          {totalPages > 1 && (
            <div className="bg-slate-50/50 border-t border-slate-100 px-6 py-4 flex items-center justify-between font-sans shrink-0">
              <span className="text-xs font-semibold text-slate-400 select-none">
                Showing {Math.min(filteredStudents.length, (currentPage - 1) * itemsPerPage + 1)} to{' '}
                {Math.min(filteredStudents.length, currentPage * itemsPerPage)} of {filteredStudents.length} students
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3.5 py-1.5 border border-slate-200 rounded-xl bg-white text-slate-600 font-bold text-[10px] transition active:scale-95 disabled:opacity-50 cursor-pointer select-none"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pNum = i + 1
                  return (
                    <button
                      key={pNum}
                      onClick={() => setCurrentPage(pNum)}
                      className={`h-7 w-7 text-xs font-black rounded-lg transition-all cursor-pointer ${
                        currentPage === pNum
                          ? 'bg-[#4f46e5] text-white shadow-sm'
                          : 'text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {pNum}
                    </button>
                  )
                })}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3.5 py-1.5 border border-slate-200 rounded-xl bg-white text-slate-600 font-bold text-[10px] transition active:scale-95 disabled:opacity-50 cursor-pointer select-none"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Bulk Actions Bar (Vercel Style) */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-6 inset-x-6 z-40 flex items-center justify-between max-w-4xl mx-auto bg-slate-900 text-white rounded-3xl p-4.5 shadow-2xl border border-slate-800 animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-center gap-4">
            <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center font-black text-[10px]">
              {selectedIds.length}
            </div>
            <span className="text-xs font-bold tracking-tight">Students selected</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button 
              onClick={() => setIsBulkPromoteOpen(true)}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-xl transition cursor-pointer select-none"
            >
              Promote
            </button>
            <button 
              onClick={() => setIsBulkTransferOpen(true)}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-xl transition cursor-pointer select-none"
            >
              Transfer
            </button>
            <button 
              onClick={handleBulkArchive}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-xl transition cursor-pointer select-none"
            >
              Archive
            </button>
            <button 
              onClick={handleBulkDelete}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-xs font-bold rounded-xl transition cursor-pointer select-none"
            >
              Delete Profiles
            </button>
            <button 
              onClick={() => setSelectedIds([])}
              className="text-slate-400 hover:text-slate-200 text-xs font-bold px-2 py-2"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* MODAL 1: Add Student Modal (Streamlined Schema: Name, Father Name, Age, Mobile, Course, Fees Paid, Next Instalment, WhatsApp) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-xl bg-white shadow-2xl rounded-3xl border border-slate-100 max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4 border-b border-slate-100 shrink-0 bg-slate-50/50">
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Enrol New Student</span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-wider">Rise Academy</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Quick student registration with instant WhatsApp confirmation.</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 focus:outline-none p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4 font-sans">
              
              {/* Row 1: Student Name & Father Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Student Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 border border-slate-200 text-slate-900 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Father&apos;s Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full px-3.5 py-2.5 border border-slate-200 text-slate-900 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition"
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Row 2: Age & Mobile Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Age (Years)
                  </label>
                  <input
                    type="number"
                    min="3"
                    max="60"
                    placeholder="e.g. 15"
                    className="w-full px-3.5 py-2.5 border border-slate-200 text-slate-900 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                    <span>Mobile Number (WhatsApp) <span className="text-rose-500">*</span></span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400 select-none">+91</span>
                    <input
                      type="tel"
                      placeholder="98765 43210"
                      maxLength={10}
                      className="w-full pl-12 pr-3.5 py-2.5 border border-slate-200 text-slate-900 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/[^0-9]/g, ''))}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Course Joined For */}
              <div>
                <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Course Joined For <span className="text-rose-500">*</span>
                </label>
                <select
                  className="w-full px-3.5 py-2.5 border border-slate-200 text-slate-900 rounded-xl text-xs font-bold cursor-pointer bg-white outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition"
                  value={courseJoined}
                  onChange={(e) => setCourseJoined(e.target.value)}
                  required
                >
                  <option value="">-- Select Course --</option>
                  <option value="Personality Development">Personality Development</option>
                  <option value="Class 9 (CBSE / ICSE / Foundation)">Class 9 (CBSE / ICSE / Foundation)</option>
                  <option value="Class 10 (CBSE Board & Foundation)">Class 10 (CBSE Board & Foundation)</option>
                  <option value="Class 11 (Science - PCM / PCB)">Class 11 (Science - PCM / PCB)</option>
                  <option value="Class 11 (Commerce & Humanities)">Class 11 (Commerce & Humanities)</option>
                  <option value="Class 12 (Board & Competitive Entrance)">Class 12 (Board & Competitive Entrance)</option>
                  <option value="IIT-JEE Foundation">IIT-JEE Foundation</option>
                  <option value="NEET Medical Foundation">NEET Medical Foundation</option>
                  <option value="Spoken English & Communication Skills">Spoken English & Communication Skills</option>
                  <option value="Competitive Exams (SSC / Banking / NDA)">Competitive Exams (SSC / Banking / NDA)</option>
                  <option value="Custom">Custom / Other Course...</option>
                </select>

                {courseJoined === 'Custom' && (
                  <input
                    type="text"
                    placeholder="Enter custom course name..."
                    className="w-full mt-2 px-3.5 py-2 border border-slate-200 text-slate-900 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={customCourse}
                    onChange={(e) => setCustomCourse(e.target.value)}
                    required
                  />
                )}
              </div>

              {/* Row 4: Fees Paid & Next Instalment Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Fees Paid (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400 select-none">₹</span>
                    <input
                      type="number"
                      placeholder="e.g. 10000"
                      className="w-full pl-8 pr-3.5 py-2.5 border border-slate-200 text-slate-900 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition"
                      value={feesPaid}
                      onChange={(e) => setFeesPaid(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Next Instalment Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3.5 py-2.5 border border-slate-200 text-slate-900 rounded-xl text-xs font-bold outline-none cursor-pointer focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4f46e5] transition"
                    value={nextInstallmentDate}
                    onChange={(e) => setNextInstallmentDate(e.target.value)}
                  />
                </div>
              </div>

              {/* WhatsApp Enrolment Auto-Trigger Banner */}
              <div className="pt-3 border-t border-slate-100">
                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 cursor-pointer select-none hover:bg-emerald-50 transition">
                  <input
                    type="checkbox"
                    checked={sendWhatsapp}
                    onChange={(e) => setSendWhatsapp(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <div className="text-xs">
                    <span className="font-black text-emerald-900 flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-emerald-600">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.772.84 2.791.84 3.182 0 5.768-2.587 5.768-5.766.001-3.187-2.575-5.77-5.768-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.067-2.031-.486-1.554-.644-2.55-2.222-2.628-2.325-.077-.103-.632-.841-.632-1.604 0-.762.399-1.137.542-1.293.143-.155.312-.194.417-.194.104 0 .209.002.3.007.096.005.226-.036.353.27.13.313.444 1.083.483 1.162.039.079.066.171.013.277-.052.106-.079.171-.157.262-.078.092-.165.205-.236.276-.08.08-.163.167-.07.327.093.16.413.682.887 1.103.61.542 1.124.71 1.282.788.158.079.25.066.343-.04.093-.105.399-.465.505-.624.106-.16.211-.133.355-.079.144.053.916.432 1.073.51.157.079.262.119.3.185.039.066.039.382-.105.787z" />
                      </svg>
                      Send WhatsApp Enrolment Message Automatically
                    </span>
                    <p className="text-emerald-800 font-medium mt-1 bg-white/70 p-2.5 rounded-xl border border-emerald-200/50 leading-relaxed font-sans text-[11px]">
                      &ldquo;Namaste {fullName || 'Student'}! 🙏 Welcome to Rise Academy. You are now enrolled in {courseJoined === 'Custom' ? (customCourse || 'Course') : (courseJoined || 'Course')}. We are happy to have you with us...&rdquo;
                    </p>
                  </div>
                </label>
              </div>

            </div>

            {/* Sticky Footer */}
            <div className="p-6 pt-4 border-t border-slate-100 flex gap-3 justify-end shrink-0 bg-slate-50/70">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddStudent}
                className="px-5 py-2.5 text-xs font-black text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 hover:shadow-lg active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Save Student</span>
                {sendWhatsapp && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.772.84 2.791.84 3.182 0 5.768-2.587 5.768-5.766.001-3.187-2.575-5.77-5.768-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.067-2.031-.486-1.554-.644-2.55-2.222-2.628-2.325-.077-.103-.632-.841-.632-1.604 0-.762.399-1.137.542-1.293.143-.155.312-.194.417-.194.104 0 .209.002.3.007.096.005.226-.036.353.27.13.313.444 1.083.483 1.162.039.079.066.171.013.277-.052.106-.079.171-.157.262-.078.092-.165.205-.236.276-.08.08-.163.167-.07.327.093.16.413.682.887 1.103.61.542 1.124.71 1.282.788.158.079.25.066.343-.04.093-.105.399-.465.505-.624.106-.16.211-.133.355-.079.144.053.916.432 1.073.51.157.079.262.119.3.185.039.066.039.382-.105.787z" />
                  </svg>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: Bulk Promote Modal */}
      {isBulkPromoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-white shadow-2xl rounded-3xl border border-slate-100 p-6 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-800">Promote Selected Students</h3>
              <button 
                onClick={() => setIsBulkPromoteOpen(false)}
                className="text-slate-400 hover:text-slate-600 focus:outline-none p-1 rounded-xl"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
              </button>
            </div>

            <div className="text-xs text-slate-500 font-semibold leading-relaxed">
              This action will promote the <strong>{selectedIds.length}</strong> selected students. Their grade will be incremented by 1 automatically (e.g. Class 1 to Class 2) and their status set to 'Promoted'.
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button 
                onClick={() => setIsBulkPromoteOpen(false)}
                className="px-4 py-2 bg-slate-50 border border-slate-200 text-slate-600 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button 
                onClick={handleBulkPromote}
                disabled={bulkActionLoading}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow transition"
              >
                {bulkActionLoading ? 'Promoting...' : 'Promote Students'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Bulk Transfer Modal */}
      {isBulkTransferOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-white shadow-2xl rounded-3xl border border-slate-100 p-6 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-800">Transfer Selected Students</h3>
              <button 
                onClick={() => setIsBulkTransferOpen(false)}
                className="text-slate-400 hover:text-slate-600 focus:outline-none p-1 rounded-xl"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
              </button>
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">Choose Target Class / Section</label>
              <select
                value={bulkTargetClass}
                onChange={(e) => setBulkTargetClass(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-700 outline-none cursor-pointer"
              >
                <option value="">-- Select Class --</option>
                {availableClasses.map(name => (
                  <option key={name} value={name}>Class {name}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button 
                onClick={() => setIsBulkTransferOpen(false)}
                className="px-4 py-2 bg-slate-50 border border-slate-200 text-slate-600 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button 
                onClick={handleBulkTransfer}
                disabled={bulkActionLoading || !bulkTargetClass}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow transition"
              >
                {bulkActionLoading ? 'Transferring...' : 'Transfer Students'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Edit Student Modal */}
      {isEditModalOpen && editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-lg bg-white shadow-2xl rounded-3xl border border-slate-100 max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-slate-100 shrink-0 bg-slate-50/50">
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Edit Student Record</span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-wider">{studentIdMap.get(editingStudent.id) || 'Student'}</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Update student details in database and local cache.</p>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4 overflow-y-auto">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  required
                  value={editForm.full_name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, full_name: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Father / Parent Name</label>
                  <input
                    type="text"
                    value={editForm.parent_name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, parent_name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Mobile / WhatsApp</label>
                  <input
                    type="tel"
                    value={editForm.parent_phone}
                    onChange={(e) => setEditForm(prev => ({ ...prev, parent_phone: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Course / Class *</label>
                  <input
                    type="text"
                    required
                    value={editForm.class_name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, class_name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Batch / Section</label>
                  <input
                    type="text"
                    value={editForm.section}
                    onChange={(e) => setEditForm(prev => ({ ...prev, section: e.target.value }))}
                    placeholder="e.g. A, Morning, Batch-1"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Roll No</label>
                  <input
                    type="text"
                    value={editForm.roll_number}
                    onChange={(e) => setEditForm(prev => ({ ...prev, roll_number: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Age</label>
                  <input
                    type="number"
                    value={editForm.age}
                    onChange={(e) => setEditForm(prev => ({ ...prev, age: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Status</label>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-semibold bg-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                    <option value="Archived">Archived</option>
                    <option value="Promoted">Promoted</option>
                    <option value="Transferred">Transferred</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editSaving}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition disabled:opacity-50"
                >
                  {editSaving ? 'Saving Changes...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}