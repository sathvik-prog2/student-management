// src/pages/Contact.jsx
import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { motion } from 'framer-motion';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export default function Contact() {
  const { addToast } = useStudent();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email.';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) tempErrors.message = 'Message is required.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
        addToast('Contact message sent successfully! We will get back to you shortly.', 'success');
        setFormData(INITIAL_FORM);
      }, 1200);
    }
  };

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.25 }}
      style={{ overflowY: 'auto' }}
    >
      <div className="mb-4">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Contact Helpdesk</h1>
        <p className="welcome-text">Get technical support or submit technical inquiries to our administrators.</p>
      </div>

      <div className="contact-layout-grid" style={{ marginBottom: '1rem' }}>
        {/* Left Side: Contact details */}
        <div className="contact-details-panel">
          <div className="card info-contacts-card" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.75rem', color: 'var(--accent)' }}>
              Contact Channels
            </h3>
            
            <div className="contact-items-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="contact-detail-item" style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem' }}>
                <FiMail className="contact-icon" style={{ fontSize: '1rem', color: 'var(--accent)', marginTop: '2px' }} />
                <div>
                  <label style={{ fontWeight: 700, color: 'var(--text-muted)' }}>Email Support</label>
                  <p style={{ fontWeight: 600 }}>support@edumanager.example.com</p>
                </div>
              </div>

              <div className="contact-detail-item" style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem' }}>
                <FiPhone className="contact-icon" style={{ fontSize: '1rem', color: 'var(--accent)', marginTop: '2px' }} />
                <div>
                  <label style={{ fontWeight: 700, color: 'var(--text-muted)' }}>Helpdesk Telephone</label>
                  <p style={{ fontWeight: 600 }}>+91 (11) 4567 8901</p>
                </div>
              </div>

              <div className="contact-detail-item" style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem' }}>
                <FiMapPin className="contact-icon" style={{ fontSize: '1rem', color: 'var(--accent)', marginTop: '2px' }} />
                <div>
                  <label style={{ fontWeight: 700, color: 'var(--text-muted)' }}>CampusHQ Address</label>
                  <p style={{ fontWeight: 600 }}>7th Floor, Block C, Noida Sector 62, UP, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="card map-card no-print" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Our HQ Location</h3>
            <div className="map-placeholder-box" style={{ background: 'var(--border-color)', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px' }}>
              <div style={{ textAlign: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                <FiMapPin style={{ fontSize: '1.5rem', color: 'var(--accent)', marginBottom: '0.25rem' }} />
                <p>Noida Campus HQ, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="card contact-form-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.75rem' }}>Send message</h3>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">Your Name *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                className="form-control"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">Email Address *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                className="form-control"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-subject">Subject *</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                className="form-control"
                placeholder="Technical Inquiry, Bug Report..."
                value={formData.subject}
                onChange={handleChange}
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-message">Detailed Message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows="3"
                className="form-control"
                placeholder="Write message details..."
                value={formData.message}
                onChange={handleChange}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-full"
              disabled={submitting}
              style={{ marginTop: '0.5rem' }}
            >
              {submitting ? 'Sending Message...' : <><FiSend /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
