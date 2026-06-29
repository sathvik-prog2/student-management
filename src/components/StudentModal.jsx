// src/components/StudentModal.jsx
import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { calculatePerformance } from '../utils/validation';
import { 
  FiUser, FiMail, FiPhone, FiMapPin, FiCalendar, 
  FiAward, FiPrinter, FiBriefcase, FiGrid, FiStar, FiX 
} from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function StudentModal({ student, onClose }) {
  const { students, toggleFavorite } = useStudent();
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'idcard' | 'report'

  if (!student) return null;

  const { grade, gpa, status } = calculatePerformance(student.marks);

  const getDepartmentRank = () => {
    const deptStudents = students
      .filter((s) => s.department === student.department)
      .sort((a, b) => Number(b.marks) - Number(a.marks));
    
    const rank = deptStudents.findIndex((s) => s.rollNumber === student.rollNumber) + 1;
    return { rank, total: deptStudents.length };
  };

  const { rank: deptRank, total: deptTotal } = getDepartmentRank();

  // QR code parameters
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(
    JSON.stringify({
      rollNumber: student.rollNumber,
      name: student.name,
      department: student.department,
      year: student.year,
      marks: student.marks
    })
  )}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div 
        className="modal-content student-profile-modal" 
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-wrapper">
            <h2 className="modal-title">Student Hub</h2>
            <span className="subtitle" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              ROLL: {student.rollNumber}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button 
              className={`btn-favorite ${student.isFavorite ? 'active' : ''}`}
              onClick={() => toggleFavorite(student.rollNumber)}
              title="Favorite Student"
              style={{ fontSize: '1.25rem' }}
            >
              <FiStar />
            </button>
            <button className="btn-close no-print" onClick={onClose}><FiX /></button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="modal-tabs no-print">
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <FiUser /> Profile Details
          </button>
          <button 
            className={`tab-btn ${activeTab === 'idcard' ? 'active' : ''}`}
            onClick={() => setActiveTab('idcard')}
          >
            <FiBriefcase /> ID Card Card
          </button>
          <button 
            className={`tab-btn ${activeTab === 'report' ? 'active' : ''}`}
            onClick={() => setActiveTab('report')}
          >
            <FiAward /> Transcript Report
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* TAB 1: Profile Details */}
          {activeTab === 'profile' && (
            <div className="tab-profile-content fade-in">
              <div className="profile-header-card">
                <div className="profile-avatar-large">
                  {student.photo ? (
                    <img src={student.photo} alt={student.name} />
                  ) : (
                    <span className="avatar-letter">
                      {student.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                    </span>
                  )}
                </div>
                <div className="profile-header-info">
                  <h3>{student.name}</h3>
                  <p className="profile-dept" style={{ color: 'var(--accent)' }}>{student.department}</p>
                  <div className="profile-quick-stats">
                    <span className="quick-badge">
                      <strong>Year:</strong> {student.year}
                    </span>
                    <span className="quick-badge">
                      <strong>Section:</strong> {student.section}
                    </span>
                    <span className={`quick-badge ${student.attendance === 'Present' ? 'attendance-present' : 'attendance-absent'}`}>
                      <strong>Attendance:</strong> {student.attendance}
                    </span>
                  </div>
                </div>
              </div>

              <div className="profile-info-grid">
                <div className="info-item">
                  <FiMail className="info-icon" />
                  <div>
                    <label>Email Address</label>
                    <p>{student.email}</p>
                  </div>
                </div>
                <div className="info-item">
                  <FiPhone className="info-icon" />
                  <div>
                    <label>Phone Number</label>
                    <p>+91 {student.phone}</p>
                  </div>
                </div>
                <div className="info-item">
                  <FiCalendar className="info-icon" />
                  <div>
                    <label>Date of Birth</label>
                    <p>{student.dob}</p>
                  </div>
                </div>
                <div className="info-item">
                  <FiGrid className="info-icon" />
                  <div>
                    <label>Gender</label>
                    <p>{student.gender}</p>
                  </div>
                </div>
                <div className="info-item span-two">
                  <FiMapPin className="info-icon" />
                  <div>
                    <label>Permanent Address</label>
                    <p>{student.address}</p>
                  </div>
                </div>
              </div>

              {student.achievements && student.achievements.length > 0 && (
                <div className="profile-achievements mt-6">
                  <h4>Academic Achievements</h4>
                  <ul>
                    {student.achievements.map((ach, idx) => (
                      <li key={idx}><FiAward className="achievement-icon" /> {ach}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Student ID Card */}
          {activeTab === 'idcard' && (
            <div className="tab-idcard-content fade-in text-center">
              <div className="id-card-print-container" id="printable-student-id-card">
                <div className="id-card-wrapper" style={{ border: '1.5px solid var(--primary)' }}>
                  <div className="id-card-header">
                    <span className="id-card-org" style={{ fontSize: '1rem', fontWeight: 800 }}>EDU CENTER</span>
                    <span className="id-card-title" style={{ display: 'block', fontSize: '0.6rem', opacity: 0.8 }}>STUDENT IDENTITY</span>
                  </div>
                  
                  <div className="id-card-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.25rem' }}>
                    <div className="id-card-photo-box" style={{ width: '90px', height: '90px', border: '2px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden', marginBottom: '1rem' }}>
                      {student.photo ? (
                        <img src={student.photo} alt={student.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <span className="id-card-avatar-placeholder" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-muted)' }}>
                          {student.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                        </span>
                      )}
                    </div>

                    <div className="id-card-details" style={{ textAlign: 'center', width: '100%', marginBottom: '1rem' }}>
                      <h4 className="id-name" style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0 }}>{student.name}</h4>
                      <p className="id-dept" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', margin: '0.2rem 0 0.5rem' }}>
                        {student.department}
                      </p>
                      
                      <div className="id-grid" style={{ fontSize: '0.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.25rem 0.5rem', textAlign: 'left', maxWidth: '200px', margin: '0 auto' }}>
                        <span className="id-label" style={{ fontWeight: 700, color: 'var(--text-muted)' }}>Roll No:</span>
                        <span className="id-val" style={{ fontWeight: 600 }}>{student.rollNumber}</span>
                        
                        <span className="id-label" style={{ fontWeight: 700, color: 'var(--text-muted)' }}>Year:</span>
                        <span className="id-val" style={{ fontWeight: 600 }}>{student.year}</span>
                      </div>
                    </div>

                    <div className="id-card-qr-box" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                      <img src={qrCodeUrl} alt="Student QR" style={{ width: '70px', height: '70px', padding: '0.2rem', border: '1px solid var(--border-color)', borderRadius: '6px', background: '#fff' }} />
                      <span className="qr-desc" style={{ fontSize: '0.6rem', fontWeight: 700, color: 'var(--text-muted)' }}>VALID CREDENTIAL</span>
                    </div>
                  </div>
                  
                  <div className="id-card-footer" style={{ background: 'var(--border-color)', display: 'flex', justifyContent: 'space-between', padding: '0.6rem 1rem', fontSize: '0.6rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    <span>EXPIRY: 2028</span>
                    <span>OFFICIAL BADGE</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Printable Report Card */}
          {activeTab === 'report' && (
            <div className="tab-report-content fade-in">
              <div className="report-card-print-container" id="printable-report-card">
                <div className="report-card-sheet" style={{ border: '2px solid var(--primary)' }}>
                  <div className="report-card-header text-center">
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>ACADEMIC PROGRESS RECORD</h2>
                    <h3 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '1px' }}>INSTITUTIONAL PERFORMANCE REPORT</h3>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: '0.2rem 0 1rem' }}>Term Evaluation Period: 2025 - 2026</p>
                  </div>

                  <div className="report-card-meta" style={{ borderTop: '1.5px solid var(--primary)', borderBottom: '1.5px solid var(--primary)', padding: '0.75rem 0', margin: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.75rem' }}>
                    <div className="meta-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span><strong>Name:</strong> {student.name}</span>
                      <span><strong>Roll No:</strong> {student.rollNumber}</span>
                    </div>
                    <div className="meta-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span><strong>Dept:</strong> {student.department}</span>
                      <span><strong>Year:</strong> {student.year} (Section {student.section})</span>
                    </div>
                    <div className="meta-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span><strong>Attendance:</strong> {student.attendance}</span>
                      <span><strong>Dept Rank:</strong> Rank {deptRank} of {deptTotal}</span>
                    </div>
                  </div>

                  <table className="report-card-table" style={{ width: '100%', fontSize: '0.75rem', marginBottom: '1.25rem' }}>
                    <thead>
                      <tr>
                        <th style={{ textAlign: 'left', padding: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--border-color)' }}>Subject Course</th>
                        <th className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--border-color)' }}>Max Marks</th>
                        <th className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--border-color)' }}>Obtained</th>
                        <th className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--border-color)' }}>GPA</th>
                        <th className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--border-color)' }}>Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>Core Academic Program</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>100</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>{student.marks}</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>{gpa.toFixed(1)}</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)', fontWeight: 700 }}>{grade}</td>
                      </tr>
                      <tr className="summary-row" style={{ fontWeight: 700 }}>
                        <td style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>Cumulative Score</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>100</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>{student.marks}</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>{gpa.toFixed(1)}</td>
                        <td className="text-center" style={{ padding: '0.5rem', border: '1px solid var(--border-color)' }}>{grade}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="report-summary-boxes" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div className="summary-box" style={{ border: '1.5px solid var(--primary)', padding: '0.5rem', textAlign: 'center', borderRadius: '6px' }}>
                      <span className="box-lbl" style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Percentage</span>
                      <span className="box-val" style={{ fontSize: '1.1rem', fontWeight: 800 }}>{student.marks}%</span>
                    </div>
                    <div className="summary-box" style={{ border: '1.5px solid var(--primary)', padding: '0.5rem', textAlign: 'center', borderRadius: '6px' }}>
                      <span className="box-lbl" style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>CGPA Index</span>
                      <span className="box-val" style={{ fontSize: '1.1rem', fontWeight: 800 }}>{gpa.toFixed(2)}</span>
                    </div>
                    <div className="summary-box" style={{ border: '1.5px solid var(--primary)', padding: '0.5rem', textAlign: 'center', borderRadius: '6px' }}>
                      <span className="box-lbl" style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Result</span>
                      <span className={`box-val ${status === 'Pass' ? 'status-pass' : 'status-fail'}`} style={{ fontSize: '1.1rem', fontWeight: 800, color: status === 'Pass' ? 'var(--accent)' : 'var(--danger)' }}>
                        {status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="report-sign-section" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                    <div className="signature-line" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '130px' }}>
                      <div className="sig-placeholder" style={{ borderBottom: '1px solid var(--text-muted)', width: '100%', height: '20px' }}></div>
                      <span style={{ fontSize: '0.6rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '4px' }}>Class Mentor</span>
                    </div>
                    <div className="signature-line" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '130px' }}>
                      <div className="sig-placeholder" style={{ borderBottom: '1px solid var(--text-muted)', width: '100%', height: '20px' }}></div>
                      <span style={{ fontSize: '0.6rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '4px' }}>Controller</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modal-footer no-print">
          {(activeTab === 'idcard' || activeTab === 'report') && (
            <button className="btn btn-primary" onClick={handlePrint}>
              <FiPrinter /> Export Document
            </button>
          )}
          <button className="btn btn-outline" onClick={onClose}>
            Close Portal
          </button>
        </div>
      </motion.div>
    </div>
  );
}
