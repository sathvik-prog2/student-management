// src/components/StudentForm.jsx
import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { validateStudent } from '../utils/validation';
import { FiCheck, FiUpload, FiTrash2, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const INITIAL_FORM_STATE = {
  rollNumber: '',
  name: '',
  department: '',
  year: '',
  section: '',
  email: '',
  phone: '',
  gender: '',
  dob: '',
  address: '',
  marks: '',
  attendance: 'Present',
  photo: null,
  achievements: []
};

export default function StudentForm({ studentToEdit = null, onClose }) {
  const { students, addStudent, updateStudent } = useStudent();
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (studentToEdit) {
      setFormData(studentToEdit);
    } else {
      setFormData(INITIAL_FORM_STATE);
    }
  }, [studentToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photo: 'File size must be less than 2MB' }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, photo: reader.result }));
      setErrors((prev) => ({ ...prev, photo: '' }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setFormData((prev) => ({ ...prev, photo: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allErrors = validateStudent(
      formData, 
      students, 
      studentToEdit ? studentToEdit.rollNumber : null
    );

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    const finalData = {
      ...formData,
      marks: Number(formData.marks)
    };
    
    if (studentToEdit) {
      updateStudent(studentToEdit.rollNumber, finalData);
    } else {
      addStudent(finalData);
    }
    onClose();
  };

  const departments = ["Computer Science", "Electronics", "Mechanical", "Civil Engineering", "Electrical Engineering", "Information Technology"];
  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
  const sections = ["A", "B", "C", "D"];

  return (
    <motion.div 
      className="modal-content student-form-modal"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="modal-header">
        <h2 className="modal-title">{studentToEdit ? 'Edit Details' : 'Register New Student'}</h2>
        <button className="btn-close no-print" onClick={onClose}><FiX /></button>
      </div>

      <div className="modal-body">
        <form onSubmit={handleSubmit} className="form-two-columns">
          {/* Photo Upload Box spanning full width */}
          <div className="photo-uploader-full-width">
            <div className="photo-upload-container" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div className="photo-preview-box" style={{ width: '70px', height: '70px', borderRadius: '14px' }}>
                {formData.photo ? (
                  <img src={formData.photo} alt="Student Preview" className="photo-preview" />
                ) : (
                  <div className="photo-placeholder">No Photo</div>
                )}
              </div>
              <div className="photo-upload-actions">
                <label className="btn btn-outline btn-photo-upload" style={{ margin: 0, padding: '0.5rem 1rem' }}>
                  <FiUpload /> Upload
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handlePhotoUpload} 
                    style={{ display: 'none' }} 
                  />
                </label>
                {formData.photo && (
                  <button type="button" className="btn btn-danger btn-icon" onClick={handleRemovePhoto}>
                    <FiTrash2 />
                  </button>
                )}
              </div>
            </div>
            {errors.photo && <span className="form-error">{errors.photo}</span>}
          </div>

          {/* Column 1: Personal & Contact */}
          <div className="form-column-section">
            <h3 className="form-section-title">Personal Details</h3>
            
            <div className="form-group">
              <label className="form-label" htmlFor="form-name">Full Name *</label>
              <input
                id="form-name"
                name="name"
                type="text"
                className="form-control"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-gender">Gender *</label>
              <select
                id="form-gender"
                name="gender"
                className="form-control"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <span className="form-error">{errors.gender}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-dob">Date of Birth *</label>
              <input
                id="form-dob"
                name="dob"
                type="date"
                className="form-control"
                value={formData.dob}
                onChange={handleChange}
              />
              {errors.dob && <span className="form-error">{errors.dob}</span>}
            </div>

            <h3 className="form-section-title" style={{ marginTop: '1.25rem' }}>Contact Info</h3>
            
            <div className="form-group">
              <label className="form-label" htmlFor="form-email">Email Address *</label>
              <input
                id="form-email"
                name="email"
                type="email"
                className="form-control"
                placeholder="john@school.edu"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-phone">Phone Number *</label>
              <input
                id="form-phone"
                name="phone"
                type="tel"
                className="form-control"
                placeholder="10-digit number"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
          </div>

          {/* Column 2: Academic & Address */}
          <div className="form-column-section">
            <h3 className="form-section-title">Academic Details</h3>
            
            <div className="form-group">
              <label className="form-label" htmlFor="form-roll">Roll Number *</label>
              <input
                id="form-roll"
                name="rollNumber"
                type="text"
                className="form-control"
                placeholder="CS-2026-045"
                value={formData.rollNumber}
                onChange={handleChange}
                disabled={!!studentToEdit}
              />
              {errors.rollNumber && <span className="form-error">{errors.rollNumber}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-dept">Department *</label>
              <select
                id="form-dept"
                name="department"
                className="form-control"
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              {errors.department && <span className="form-error">{errors.department}</span>}
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '0.75rem' }}>
              <div className="form-group half-width">
                <label className="form-label" htmlFor="form-year">Year *</label>
                <select
                  id="form-year"
                  name="year"
                  className="form-control"
                  value={formData.year}
                  onChange={handleChange}
                >
                  <option value="">Year</option>
                  {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                {errors.year && <span className="form-error">{errors.year}</span>}
              </div>

              <div className="form-group half-width">
                <label className="form-label" htmlFor="form-sec">Section *</label>
                <select
                  id="form-sec"
                  name="section"
                  className="form-control"
                  value={formData.section}
                  onChange={handleChange}
                >
                  <option value="">Sec</option>
                  {sections.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.section && <span className="form-error">{errors.section}</span>}
              </div>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '0.75rem' }}>
              <div className="form-group half-width">
                <label className="form-label" htmlFor="form-marks">Marks (0-100) *</label>
                <input
                  id="form-marks"
                  name="marks"
                  type="number"
                  className="form-control"
                  placeholder="Obtained marks"
                  value={formData.marks}
                  onChange={handleChange}
                />
                {errors.marks && <span className="form-error">{errors.marks}</span>}
              </div>

              <div className="form-group half-width">
                <label className="form-label" htmlFor="form-attendance">Attendance *</label>
                <select
                  id="form-attendance"
                  name="attendance"
                  className="form-control"
                  value={formData.attendance}
                  onChange={handleChange}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
              </div>
            </div>

            <h3 className="form-section-title" style={{ marginTop: '1.25rem' }}>Address</h3>
            
            <div className="form-group">
              <label className="form-label" htmlFor="form-address">Permanent Address *</label>
              <textarea
                id="form-address"
                name="address"
                rows="2"
                className="form-control"
                placeholder="Street, City, Zipcode, State"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>
          </div>
        </form>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn btn-outline" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" onClick={handleSubmit}>
          {studentToEdit ? 'Save Changes' : 'Save Student'} <FiCheck />
        </button>
      </div>
    </motion.div>
  );
}
