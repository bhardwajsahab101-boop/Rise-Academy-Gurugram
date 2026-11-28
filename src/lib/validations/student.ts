import type { Student } from "@/types";

export interface StudentValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateStudent(data: Partial<Student>): StudentValidationResult {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Student name is required.";
  }

  const phone = data.mobileNumber || data.parentContact || data.phone;
  if (!phone || phone.replace(/[^0-9]/g, '').length < 10) {
    errors.mobileNumber = "Valid 10-digit mobile number is required.";
  }

  const course = data.courseJoined || data.gradeOrBatch;
  if (!course || course.trim().length === 0) {
    errors.courseJoined = "Course joined for is required.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
