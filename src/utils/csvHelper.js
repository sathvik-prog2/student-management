// src/utils/csvHelper.js
import { validateStudent } from './validation';

/**
 * Converts student array into CSV string and downloads it.
 * @param {Array} students - List of students.
 */
export function exportToCSV(students) {
  const headers = [
    'Roll Number',
    'Name',
    'Department',
    'Year',
    'Section',
    'Email',
    'Phone Number',
    'Gender',
    'Date of Birth',
    'Address',
    'Marks',
    'Attendance'
  ];

  const csvRows = [headers.join(',')];

  students.forEach((s) => {
    const row = [
      escapeCSV(s.rollNumber),
      escapeCSV(s.name),
      escapeCSV(s.department),
      escapeCSV(s.year),
      escapeCSV(s.section),
      escapeCSV(s.email),
      escapeCSV(s.phone),
      escapeCSV(s.gender),
      escapeCSV(s.dob),
      escapeCSV(s.address),
      s.marks,
      escapeCSV(s.attendance)
    ];
    csvRows.push(row.join(','));
  });

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `students_export_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Escapes characters for safe CSV formatting.
 */
function escapeCSV(val) {
  if (val === undefined || val === null) return '';
  let str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    str = `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Parses CSV text, validates lines, and outputs student list.
 * @param {string} text - Raw CSV content.
 * @param {Array} currentStudents - Existing students to validate roll uniqueness.
 * @returns {Object} - Result containing successList, errors list.
 */
export function parseCSV(text, currentStudents = []) {
  const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) {
    return { successList: [], errors: ['CSV must contain at least a header row and one data row.'] };
  }

  // Basic CSV parser (handles commas within quotes)
  const parseCSVLine = (line) => {
    const result = [];
    let insideQuote = false;
    let entry = '';
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        insideQuote = !insideQuote;
      } else if (char === ',' && !insideQuote) {
        result.push(entry.trim());
        entry = '';
      } else {
        entry += char;
      }
    }
    result.push(entry.trim());
    return result;
  };

  const headers = parseCSVLine(lines[0]).map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  
  // Map headers to field positions
  const headerMap = {
    rollnumber: headers.indexOf('rollnumber'),
    name: headers.indexOf('name'),
    department: headers.indexOf('department'),
    year: headers.indexOf('year'),
    section: headers.indexOf('section'),
    email: headers.indexOf('email'),
    phonenumber: headers.indexOf('phonenumber'),
    gender: headers.indexOf('gender'),
    dateofbirth: headers.indexOf('dateofbirth'),
    address: headers.indexOf('address'),
    marks: headers.indexOf('marks'),
    attendance: headers.indexOf('attendance')
  };

  // Check critical header requirements
  const missingCritical = [];
  ['rollnumber', 'name', 'department', 'email', 'phonenumber', 'marks'].forEach(field => {
    if (headerMap[field] === -1) missingCritical.push(field);
  });

  if (missingCritical.length > 0) {
    return {
      successList: [],
      errors: [`Invalid CSV headers. Missing columns: ${missingCritical.join(', ')}`]
    };
  }

  const successList = [];
  const errors = [];

  // Parse and validate rows
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length < 5) continue; // Skip blank or invalid lines

    const studentRecord = {
      rollNumber: headerMap.rollnumber !== -1 ? values[headerMap.rollnumber] : '',
      name: headerMap.name !== -1 ? values[headerMap.name] : '',
      department: headerMap.department !== -1 ? values[headerMap.department] : '',
      year: headerMap.year !== -1 ? values[headerMap.year] : '1st Year',
      section: headerMap.section !== -1 ? values[headerMap.section] : 'A',
      email: headerMap.email !== -1 ? values[headerMap.email] : '',
      phone: headerMap.phonenumber !== -1 ? values[headerMap.phonenumber] : '',
      gender: headerMap.gender !== -1 ? values[headerMap.gender] : 'Male',
      dob: headerMap.dateofbirth !== -1 ? values[headerMap.dateofbirth] : '2005-01-01',
      address: headerMap.address !== -1 ? values[headerMap.address] : 'N/A',
      marks: headerMap.marks !== -1 ? Number(values[headerMap.marks]) : 0,
      attendance: headerMap.attendance !== -1 ? values[headerMap.attendance] : 'Present',
      photo: null,
      achievements: []
    };

    // Roll number uniqueness vs currently imported successList + existing students
    const temporaryStudentsList = [...currentStudents, ...successList];
    const validationErrors = validateStudent(studentRecord, temporaryStudentsList);

    if (Object.keys(validationErrors).length > 0) {
      const errorMsg = Object.entries(validationErrors)
        .map(([field, msg]) => `${field}: ${msg}`)
        .join(', ');
      errors.push(`Row ${i + 1} (${studentRecord.name || 'Unknown'}): ${errorMsg}`);
    } else {
      successList.push(studentRecord);
    }
  }

  return { successList, errors };
}
