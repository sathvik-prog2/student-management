// src/components/Toast.jsx
import React from 'react';
import { useStudent } from '../context/StudentContext';
import { FiCheckCircle, FiAlertTriangle, FiAlertCircle, FiInfo } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast() {
  const { toasts, removeToast } = useStudent();

  const renderIcon = (type) => {
    switch (type) {
      case 'success': return <FiCheckCircle style={{ color: 'var(--success)' }} />;
      case 'warning': return <FiAlertTriangle style={{ color: 'var(--warning)' }} />;
      case 'error': return <FiAlertCircle style={{ color: 'var(--danger)' }} />;
      case 'info':
      default: return <FiInfo style={{ color: 'var(--info)' }} />;
    }
  };

  return (
    <div className="toast-container no-print">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div 
            key={toast.id} 
            className={`toast toast-${toast.type}`}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <div className="toast-content">
              <span className="toast-icon-wrapper">{renderIcon(toast.type)}</span>
              <span className="toast-message" style={{ fontSize: '0.8rem', fontWeight: 600 }}>{toast.message}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {toast.undoAction && (
                <button 
                  className="toast-undo-btn"
                  onClick={() => {
                    toast.undoAction();
                    removeToast(toast.id);
                  }}
                  style={{ fontSize: '0.8rem', color: 'var(--accent)', background: 'none', border: 'none', fontWeight: 700, cursor: 'pointer' }}
                >
                  Undo
                </button>
              )}
              <button 
                className="btn-close" 
                style={{ fontSize: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} 
                onClick={() => removeToast(toast.id)}
              >
                &times;
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
// 
