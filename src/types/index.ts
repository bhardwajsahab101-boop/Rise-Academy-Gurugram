// Types for Rise Academy application

export interface Student {
  id: string;
  name: string;
  fatherName?: string;
  age?: number | string;
  mobileNumber?: string;
  courseJoined?: string;
  feesPaid?: number | string;
  nextInstallmentDate?: string;
  enrollmentNo?: string;
  gradeOrBatch?: string;
  parentContact?: string;
  email?: string;
  phone?: string;
  admissionDate?: string;
  status?: "active" | "inactive" | "suspended";
}

export type AttendanceStatus = "present" | "absent" | "late" | "excused";

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // ISO date string YYYY-MM-DD
  status: AttendanceStatus;
  remarks?: string;
}

export interface AttendanceSummary {
  studentId: string;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  percentage: number;
}

export type FeeStatus = "paid" | "partially_paid" | "due" | "overdue";

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: FeeStatus;
  term: string;
  lastPaymentDate?: string;
  receiptNo?: string;
}

export interface Course {
  id: string;
  title: string;
  targetExamOrClass: string;
  duration: string;
  description: string;
  features: string[];
  isFeatured?: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  subject: string;
  qualification: string;
  experienceYears: number;
  bio: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "classroom" | "laboratory" | "events" | "achievements";
  imagePath: string;
  caption: string;
}

export interface ContactInquiry {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type UserRole = "admin" | "student" | "faculty";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}
