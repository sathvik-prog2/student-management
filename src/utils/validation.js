// src/utils/validation.js

/**
 * Validates a student form field or the entire object.
 * @param {Object} values - The student details object.
 * @param {Array} existingStudents - Current list of students to check uniqueness of Roll Number.
 * @param {string} [editingRoll] - The roll number of the student currently being edited (skips uniqueness check for itself).
 * @returns {Object} - Errors object, where keys represent fields with errors.
 */
export function validateStudent(values, existingStudents = [], editingRoll = null) {
  const errors = {};

  // 1. Roll Number validation
  if (!values.rollNumber) {
    errors.rollNumber = 'Roll Number is required.';
  } else {
    const rollStr = String(values.rollNumber).trim();
    if (!/^[a-zA-Z0-9-]+$/.test(rollStr)) {
      errors.rollNumber = 'Roll Number should contain only letters, numbers, and dashes.';
    } else if (editingRoll !== rollStr) {
      const isDuplicate = existingStudents.some(
        (s) => String(s.rollNumber).trim().toLowerCase() === rollStr.toLowerCase()
      );
      if (isDuplicate) {
        errors.rollNumber = 'Roll Number must be unique. This roll number already exists.';
      }
    }
  }

  // 2. Name validation
  if (!values.name) {
    errors.name = 'Name is required.';
  } else if (!/^[a-zA-Z\s]+$/.test(values.name)) {
    errors.name = 'Name must contain only letters and spaces.';
  }

  // 3. Department validation
  if (!values.department) {
    errors.department = 'Department is required.';
  }

  // 4. Year validation
  if (!values.year) {
    errors.year = 'Year is required.';
  }

  // 5. Section validation
  if (!values.section) {
    errors.section = 'Section is required.';
  }

  // 6. Email validation
  if (!values.email) {
    errors.email = 'Email is required.';
  } else {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(values.email)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  // 7. Phone Number validation
  if (!values.phone) {
    errors.phone = 'Phone Number is required.';
  } else {
    const cleanPhone = String(values.phone).replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      errors.phone = 'Phone Number must contain exactly 10 digits.';
    }
  }

  // 8. Gender validation
  if (!values.gender) {
    errors.gender = 'Gender is required.';
  }

  // 9. Date of Birth validation
  if (!values.dob) {
    errors.dob = 'Date of Birth is required.';
  }

  // 10. Address validation
  if (!values.address) {
    errors.address = 'Address is required.';
  }

  // 11. Marks validation
  if (values.marks === undefined || values.marks === null || values.marks === '') {
    errors.marks = 'Marks are required.';
  } else {
    const marksNum = Number(values.marks);
    if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      errors.marks = 'Marks must be a number between 0 and 100.';
    }
  }

  return errors;
}

/**
 * Calculates grade and pass status based on marks.
 * @param {number|string} marks - Student marks.
 * @returns {Object} - Object containing grade, gpa, and status.
 */
export function calculatePerformance(marks) {
  const marksNum = Number(marks);
  if (isNaN(marksNum)) return { grade: 'F', status: 'Fail', gpa: 0 };

  let grade = 'F';
  let gpa = 0.0;
  let status = 'Fail';

  if (marksNum >= 90) {
    grade = 'A+';
    gpa = 4.0;
  } else if (marksNum >= 80) {
    grade = 'A';
    gpa = 3.5;
  } else if (marksNum >= 70) {
    grade = 'B';
    gpa = 3.0;
  } else if (marksNum >= 60) {
    grade = 'C';
    gpa = 2.0;
  } else if (marksNum >= 50) {
    grade = 'D';
    gpa = 1.0;
  } else {
    grade = 'F';
    gpa = 0.0;
  }

  if (marksNum >= 50) {
    status = 'Pass';
  }

  return { grade, gpa, status };
}
