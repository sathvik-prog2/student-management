// src/pages/StudentManagement.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStudent } from '../context/StudentContext';
import StudentTable from '../components/StudentTable';
import StudentForm from '../components/StudentForm';
import StudentModal from '../components/StudentModal';
import { exportToCSV, parseCSV } from '../utils/csvHelper';
import { calculatePerformance } from '../utils/validation';
import { 
  FiSearch, FiFilter, FiPlusCircle, FiDownload, FiUpload, 
  FiTrash2, FiAlertCircle, FiRefreshCw 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function StudentManagement() {
  const { students, setStudents, deleteStudent, deleteMultipleStudents, addToast } = useStudent();
  const location = useLocation();
  const navigate = useNavigate();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [sectionFilter, setSectionFilter] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [resultFilter, setResultFilter] = useState('');

  // Sorting State
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Bulk Selection
  const [selectedStudents, setSelectedStudents] = useState([]);

  // Modals Visibility
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);

  // CSV File Upload Ref
  const fileInputRef = useRef(null);

  // Sync state from query parameters (for Navbar global search or dashboard links)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    const addParam = params.get('add');
    
    if (searchParam) {
      setSearchQuery(searchParam);
    }
    if (addParam === 'true') {
      setShowForm(true);
      navigate('/students', { replace: true });
    }
  }, [location.search, navigate]);

  // Keyboard shortcut listener (Alt+N -> Add, Alt+S -> Search Focus)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setEditingStudent(null);
        setShowForm(true);
      }
      if (e.altKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        const searchInput = document.getElementById('search-input-box');
        if (searchInput) searchInput.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getFilteredStudents = () => {
    let result = [...students];

    // 1. Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.rollNumber.toLowerCase().includes(query)
      );
    }

    // 2. Department Filter
    if (deptFilter) {
      result = result.filter((s) => s.department === deptFilter);
    }

    // 3. Year Filter
    if (yearFilter) {
      result = result.filter((s) => s.year === yearFilter);
    }

    // 4. Section Filter
    if (sectionFilter) {
      result = result.filter((s) => s.section === sectionFilter);
    }

    // 5. Gender Filter
    if (genderFilter) {
      result = result.filter((s) => s.gender === genderFilter);
    }

    // 6. Pass/Fail Result Filter
    if (resultFilter) {
      result = result.filter((s) => {
        const perf = calculatePerformance(s.marks);
        return perf.status === resultFilter;
      });
    }

    // 7. Sort
    result.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'marks') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      } else {
        aVal = String(aVal).toLowerCase();
        bVal = String(bVal).toLowerCase();
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  };

  const filteredStudents = getFilteredStudents();

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDeleteClick = (rollNumber) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this student record?');
    if (confirmDelete) {
      deleteStudent(rollNumber);
      setSelectedStudents((prev) => prev.filter((r) => r !== rollNumber));
    }
  };

  const handleBulkDelete = () => {
    const confirmDelete = window.confirm(`Are you sure you want to delete all ${selectedStudents.length} selected student records?`);
    if (confirmDelete) {
      deleteMultipleStudents(selectedStudents);
      setSelectedStudents([]);
    }
  };

  const handleCSVExport = () => {
    if (students.length === 0) {
      addToast('No student records to export!', 'error');
      return;
    }
    exportToCSV(students);
    addToast('Students directory exported to CSV!', 'success');
  };

  const handleCSVImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const { successList, errors } = parseCSV(text, students);

      if (errors.length > 0) {
        alert(`CSV Import warning. Some rows were skipped:\n${errors.slice(0, 5).join('\n')}${errors.length > 5 ? '\n...and more' : ''}`);
      }

      if (successList.length > 0) {
        setStudents((prev) => [...prev, ...successList]);
        addToast(`Successfully imported ${successList.length} students from CSV!`, 'success');
      } else {
        addToast('No valid student records imported.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input file target
  };

  const resetFilters = () => {
    setSearchQuery('');
    setDeptFilter('');
    setYearFilter('');
    setSectionFilter('');
    setGenderFilter('');
    setResultFilter('');
  };

  const departments = ["Computer Science", "Electronics", "Mechanical", "Civil Engineering", "Electrical Engineering", "Information Technology"];
  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.25 }}
      style={{ overflow: 'hidden' }}
    >
      {/* Toolbar filter card */}
      <div className="card toolbar-card no-print">
        <div className="toolbar-grid">
          <div className="toolbar-left-filters">
            {/* Search Box */}
            <div className="search-input-wrapper" style={{ minWidth: '180px' }}>
              <FiSearch className="search-icon" />
              <input
                id="search-input-box"
                type="text"
                className="form-control"
                style={{ padding: '0.5rem 1rem 0.5rem 2.25rem', fontSize: '0.8rem' }}
                placeholder="Search roll, name... (Alt+S)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Dept Filter */}
            <div className="toolbar-filter-wrapper">
              <select
                className="form-control"
                style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
              >
                <option value="">Departments</option>
                {departments.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            {/* Year Filter */}
            <div className="toolbar-filter-wrapper">
              <select
                className="form-control"
                style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
              >
                <option value="">Academic Years</option>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            {/* Sort Selector Dropdown */}
            <div className="toolbar-filter-wrapper">
              <select
                className="form-control"
                style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                value={`${sortField}-${sortOrder}`}
                onChange={(e) => {
                  const [field, order] = e.target.value.split('-');
                  setSortField(field);
                  setSortOrder(order);
                }}
              >
                <option value="name-asc">Sort Name (A-Z)</option>
                <option value="name-desc">Sort Name (Z-A)</option>
                <option value="rollNumber-asc">Sort Roll (Asc)</option>
                <option value="rollNumber-desc">Sort Roll (Desc)</option>
                <option value="marks-asc">Sort Marks (Low-High)</option>
                <option value="marks-desc">Sort Marks (High-Low)</option>
              </select>
            </div>

            {/* Reset filter trigger */}
            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }} onClick={resetFilters} title="Reset Filter Query">
              <FiRefreshCw />
            </button>
          </div>

          <div className="toolbar-right-actions">
            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }} onClick={handleCSVExport} title="Export CSV Data">
              <FiDownload /> Export
            </button>
            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }} onClick={() => fileInputRef.current.click()} title="Import CSV Data">
              <FiUpload /> Import
              <input 
                type="file" 
                accept=".csv" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                onChange={handleCSVImport} 
              />
            </button>
            <button className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }} onClick={() => { setEditingStudent(null); setShowForm(true); }}>
              <FiPlusCircle /> Add Student
            </button>
          </div>
        </div>
      </div>

      {/* Bulk actions banner */}
      {selectedStudents.length > 0 && (
        <div className="bulk-action-bar card mb-2 fade-in no-print" style={{ padding: '0.75rem 1.25rem', borderRadius: '14px' }}>
          <div className="flex-between">
            <span className="bulk-selection-count" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              <FiAlertCircle /> Selected {selectedStudents.length} student records
            </span>
            <button className="btn btn-danger" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem' }} onClick={handleBulkDelete}>
              <FiTrash2 /> Bulk Delete
            </button>
          </div>
        </div>
      )}

      {/* Responsive Directory Table */}
      <StudentTable
        studentsList={filteredStudents}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
        onView={(s) => setViewingStudent(s)}
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={handleSort}
        selectedStudents={selectedStudents}
        setSelectedStudents={setSelectedStudents}
      />

      {/* Modal form & portal details */}
      <AnimatePresence>
        {showForm && (
          <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <StudentForm 
              studentToEdit={editingStudent}
              onClose={() => {
                setEditingStudent(null);
                setShowForm(false);
              }}
            />
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {viewingStudent && (
          <StudentModal
            student={viewingStudent}
            onClose={() => setViewingStudent(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
