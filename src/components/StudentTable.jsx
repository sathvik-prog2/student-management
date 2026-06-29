// src/components/StudentTable.jsx
import React, { useState } from 'react';
import { 
  FiEye, FiEdit, FiTrash2, FiStar, FiChevronLeft, FiChevronRight,
  FiArrowUp, FiArrowDown, FiAward, FiCheckCircle, FiXCircle 
} from 'react-icons/fi';
import { useStudent } from '../context/StudentContext';
import { calculatePerformance } from '../utils/validation';
import { motion } from 'framer-motion';

export default function StudentTable({ 
  studentsList, 
  onEdit, 
  onDelete, 
  onView, 
  sortField, 
  sortOrder, 
  onSort,
  selectedStudents,
  setSelectedStudents
}) {
  const { toggleFavorite, stats } = useStudent();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // paginated size

  // Pagination Math
  const totalItems = studentsList.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = studentsList.slice(indexOfFirstItem, indexOfLastItem);

  const isTopper = (student) => {
    return stats.toppers.some((t) => t.rollNumber === student.rollNumber);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudents(currentItems.map((s) => s.rollNumber));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectRow = (e, rollNumber) => {
    if (e.target.checked) {
      setSelectedStudents((prev) => [...prev, rollNumber]);
    } else {
      setSelectedStudents((prev) => prev.filter((r) => r !== rollNumber));
    }
  };

  const renderSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <FiArrowUp className="sort-icon" /> : <FiArrowDown className="sort-icon" />;
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    setSelectedStudents([]); // Reset selection on page change
  };

  return (
    <div className="table-wrapper fade-in">
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th className="th-checkbox no-print" style={{ width: '40px' }}>
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={currentItems.length > 0 && currentItems.every((s) => selectedStudents.includes(s.rollNumber))}
                />
              </th>
              <th className="no-print" style={{ width: '60px' }}>Photo</th>
              <th onClick={() => onSort('rollNumber')} className="sortable-header">
                Roll Number {renderSortIcon('rollNumber')}
              </th>
              <th onClick={() => onSort('name')} className="sortable-header">
                Name {renderSortIcon('name')}
              </th>
              <th onClick={() => onSort('department')} className="sortable-header">
                Department {renderSortIcon('department')}
              </th>
              <th>Year</th>
              <th onClick={() => onSort('marks')} className="sortable-header text-center">
                Marks {renderSortIcon('marks')}
              </th>
              <th className="text-center">Grade</th>
              <th className="text-center">Status</th>
              <th className="text-center no-print">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center empty-table-cell">
                  No student records match the search filters.
                </td>
              </tr>
            ) : (
              currentItems.map((student) => {
                const { grade, status } = calculatePerformance(student.marks);
                const studentIsTopper = isTopper(student);
                const isRowSelected = selectedStudents.includes(student.rollNumber);

                return (
                  <motion.tr 
                    key={student.rollNumber} 
                    className={isRowSelected ? 'row-selected' : ''}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <td className="td-checkbox no-print">
                      <input
                        type="checkbox"
                        checked={isRowSelected}
                        onChange={(e) => handleSelectRow(e, student.rollNumber)}
                      />
                    </td>
                    <td className="no-print">
                      <div className="table-avatar">
                        {student.photo ? (
                          <img src={student.photo} alt={student.name} />
                        ) : (
                          <span className="avatar-placeholder">
                            {student.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ fontWeight: 700 }}>{student.rollNumber}</td>
                    <td>
                      <div className="table-name-wrapper">
                        <span className="student-name">{student.name}</span>
                        {studentIsTopper && (
                          <span className="badge badge-warning badge-topper" style={{ marginLeft: '6px' }} title="Topper Badge">
                            <FiAward /> Topper
                          </span>
                        )}
                      </div>
                    </td>
                    <td>{student.department}</td>
                    <td>{student.year} ({student.section})</td>
                    <td className="text-center" style={{ fontWeight: 700 }}>{student.marks}</td>
                    <td className="text-center">
                      <span className="badge badge-info grade-badge">{grade}</span>
                    </td>
                    <td className="text-center">
                      <span className={`badge ${status === 'Pass' ? 'badge-success' : 'badge-danger'}`}>
                        {status === 'Pass' ? <FiCheckCircle /> : <FiXCircle />} {status}
                      </span>
                    </td>
                    <td className="text-center no-print">
                      <div className="table-actions">
                        <button
                          className={`btn-favorite ${student.isFavorite ? 'active' : ''}`}
                          onClick={() => toggleFavorite(student.rollNumber)}
                          title={student.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                        >
                          <FiStar />
                        </button>
                        <button
                          className="btn-action-view"
                          onClick={() => onView(student)}
                          title="View Profile Details"
                        >
                          <FiEye />
                        </button>
                        <button
                          className="btn-action-edit"
                          onClick={() => onEdit(student)}
                          title="Edit Details"
                        >
                          <FiEdit />
                        </button>
                        <button
                          className="btn-action-delete"
                          onClick={() => onDelete(student.rollNumber)}
                          title="Delete Student"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="pagination no-print">
          <span className="pagination-info">
            Showing <strong>{indexOfFirstItem + 1}</strong> to <strong>{Math.min(indexOfLastItem, totalItems)}</strong> of <strong>{totalItems}</strong> students
          </span>
          <div className="pagination-buttons">
            <button
              className="btn btn-outline btn-icon"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              <FiChevronLeft />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`btn ${currentPage === page ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '0.4rem 0.85rem' }}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}

            <button
              className="btn btn-outline btn-icon"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
