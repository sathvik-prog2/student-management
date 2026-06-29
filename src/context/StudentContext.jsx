// src/context/StudentContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calculatePerformance } from '../utils/validation';

const StudentContext = createContext();

// Mock initial students to present a rich initial dashboard
const INITIAL_STUDENTS = [
  {
    rollNumber: "CS-2023-001",
    name: "Aarav Sharma",
    department: "Computer Science",
    year: "3rd Year",
    section: "A",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    gender: "Male",
    dob: "2003-05-15",
    address: "123, Cyber Hub, Gurugram, Haryana",
    marks: 92,
    isFavorite: true,
    attendance: "Present",
    photo: null,
    achievements: ["Topper of Sem-4", "Coding Club Lead"]
  },
  {
    rollNumber: "EC-2023-042",
    name: "Aditi Rao",
    department: "Electronics",
    year: "3rd Year",
    section: "B",
    email: "aditi.rao@example.com",
    phone: "8765432109",
    gender: "Female",
    dob: "2004-02-28",
    address: "45, Emerald Gardens, Gachibowli, Hyderabad",
    marks: 85,
    isFavorite: false,
    attendance: "Present",
    photo: null,
    achievements: ["Robotics Competition Winner"]
  },
  {
    rollNumber: "ME-2022-015",
    name: "Rohan Verma",
    department: "Mechanical",
    year: "4th Year",
    section: "A",
    email: "rohan.verma@example.com",
    phone: "7654321098",
    gender: "Male",
    dob: "2002-11-10",
    address: "89, Industrial Area, Pune, Maharashtra",
    marks: 48,
    isFavorite: false,
    attendance: "Absent",
    photo: null,
    achievements: []
  },
  {
    rollNumber: "CS-2024-108",
    name: "Diya Patel",
    department: "Computer Science",
    year: "2nd Year",
    section: "C",
    email: "diya.patel@example.com",
    phone: "6543210987",
    gender: "Female",
    dob: "2005-09-05",
    address: "101, Royal Plaza, Vastrapur, Ahmedabad",
    marks: 98,
    isFavorite: true,
    attendance: "Present",
    photo: null,
    achievements: ["Perfect Score in Mathematics"]
  },
  {
    rollNumber: "CE-2025-055",
    name: "Karan Johar",
    department: "Civil Engineering",
    year: "1st Year",
    section: "B",
    email: "karan.johar@example.com",
    phone: "9988776655",
    gender: "Male",
    dob: "2006-07-22",
    address: "32, Link Road, Andheri West, Mumbai",
    marks: 74,
    isFavorite: false,
    attendance: "Present",
    photo: null,
    achievements: []
  }
];

export function StudentProvider({ children }) {
  // Sync core lists and settings with localStorage
  const [students, setStudents] = useLocalStorage('sms_students', INITIAL_STUDENTS);
  const [themeMode, setThemeMode] = useLocalStorage('sms_theme_mode', 'dark'); // default dark
  const [themePreset, setThemePreset] = useLocalStorage('sms_theme_preset', 'cyberpunk'); // default cyberpunk
  const [activities, setActivities] = useLocalStorage('sms_activities', [
    { id: 1, text: "System Initialized with default records", time: new Date().toISOString() }
  ]);
  const [favorites, setFavorites] = useState([]);

  // Toast notifications (not persistent in localStorage)
  const [toasts, setToasts] = useState([]);
  
  // Keep track of last deleted items for the Undo action
  const [deletedBackup, setDeletedBackup] = useState(null);

  // Sync favorites helper on students list change
  useEffect(() => {
    setFavorites(students.filter(s => s.isFavorite).map(s => s.rollNumber));
  }, [students]);

  // Set the data-theme attribute on body/document Element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme-mode', themeMode);
    document.documentElement.setAttribute('data-theme-preset', themePreset);
  }, [themeMode, themePreset]);

  // Toast Management
  const addToast = (message, type = 'info', undoAction = null) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type, undoAction }]);
    setTimeout(() => removeToast(id), 5000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Activity Logger helper
  const logActivity = (text) => {
    const newLog = {
      id: Date.now(),
      text,
      time: new Date().toISOString(),
    };
    setActivities((prev) => [newLog, ...prev].slice(0, 50)); // cap at 50 logs
  };

  // Operations
  const addStudent = (student) => {
    const updated = [...students, { ...student, isFavorite: false }];
    setStudents(updated);
    logActivity(`Added student: ${student.name} (${student.rollNumber})`);
    addToast(`Successfully added student ${student.name}!`, 'success');
  };

  const updateStudent = (rollNumber, updatedData) => {
    const updated = students.map((s) => 
      s.rollNumber === rollNumber ? { ...s, ...updatedData } : s
    );
    setStudents(updated);
    logActivity(`Updated details of: ${updatedData.name} (${rollNumber})`);
    addToast(`Updated details of ${updatedData.name}`, 'success');
  };

  const deleteStudent = (rollNumber) => {
    const target = students.find((s) => s.rollNumber === rollNumber);
    if (!target) return;
    
    // Save backup for Undo
    setDeletedBackup({ type: 'single', data: target });
    
    const updated = students.filter((s) => s.rollNumber !== rollNumber);
    setStudents(updated);
    logActivity(`Deleted student: ${target.name} (${rollNumber})`);
    
    addToast(`Deleted student ${target.name}`, 'warning', () => {
      undoLastDelete();
    });
  };

  const deleteMultipleStudents = (rollNumbers) => {
    const targets = students.filter((s) => rollNumbers.includes(s.rollNumber));
    if (targets.length === 0) return;
    
    setDeletedBackup({ type: 'multiple', data: targets });
    const updated = students.filter((s) => !rollNumbers.includes(s.rollNumber));
    setStudents(updated);
    logActivity(`Bulk deleted ${targets.length} students`);
    
    addToast(`Deleted ${targets.length} students`, 'warning', () => {
      undoLastDelete();
    });
  };

  const toggleFavorite = (rollNumber) => {
    const updated = students.map((s) => 
      s.rollNumber === rollNumber ? { ...s, isFavorite: !s.isFavorite } : s
    );
    setStudents(updated);
    const s = students.find(x => x.rollNumber === rollNumber);
    if (s) {
      logActivity(`${s.isFavorite ? 'Removed from' : 'Added to'} favorites: ${s.name}`);
    }
  };

  const setAttendance = (rollNumber, status) => {
    const updated = students.map((s) => 
      s.rollNumber === rollNumber ? { ...s, attendance: status } : s
    );
    setStudents(updated);
    const s = students.find(x => x.rollNumber === rollNumber);
    if (s) {
      logActivity(`Set attendance of ${s.name} as ${status}`);
    }
  };

  const undoLastDelete = () => {
    if (!deletedBackup) {
      addToast("Nothing to undo!", "info");
      return;
    }
    
    if (deletedBackup.type === 'single') {
      const restored = deletedBackup.data;
      setStudents((prev) => [...prev, restored]);
      logActivity(`Restored student: ${restored.name} (${restored.rollNumber})`);
      addToast(`Restored student ${restored.name}`, 'success');
    } else if (deletedBackup.type === 'multiple') {
      const restoredList = deletedBackup.data;
      setStudents((prev) => [...prev, ...restoredList]);
      logActivity(`Restored ${restoredList.length} students from bulk delete`);
      addToast(`Restored ${restoredList.length} students`, 'success');
    }
    
    setDeletedBackup(null);
  };

  // Helper Stats calculations
  const totalStudents = students.length;
  
  const passedStudents = students.filter(s => {
    const { status } = calculatePerformance(s.marks);
    return status === 'Pass';
  }).length;
  
  const failedStudents = totalStudents - passedStudents;
  
  const averageMarks = totalStudents > 0 
    ? parseFloat((students.reduce((acc, curr) => acc + Number(curr.marks), 0) / totalStudents).toFixed(2))
    : 0;

  const highestMarks = totalStudents > 0 
    ? Math.max(...students.map(s => Number(s.marks)))
    : 0;
    
  const lowestMarks = totalStudents > 0 
    ? Math.min(...students.map(s => Number(s.marks)))
    : 0;

  // Let's identify toppers. A topper is anyone with marks >= highestMarks in the system
  const toppers = students.filter(s => totalStudents > 0 && Number(s.marks) === highestMarks);

  return (
    <StudentContext.Provider value={{
      students,
      setStudents,
      themeMode,
      setThemeMode,
      themePreset,
      setThemePreset,
      activities,
      toasts,
      favorites,
      addToast,
      removeToast,
      addStudent,
      updateStudent,
      deleteStudent,
      deleteMultipleStudents,
      toggleFavorite,
      setAttendance,
      undoLastDelete,
      stats: {
        totalStudents,
        passedStudents,
        failedStudents,
        averageMarks,
        highestMarks,
        lowestMarks,
        toppers
      }
    }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  return useContext(StudentContext);
}
