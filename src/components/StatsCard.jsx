// src/components/StatsCard.jsx
import React from 'react';

export default function StatsCard({ label, value, icon, type = 'primary', description }) {
  const getIconBg = () => {
    switch (type) {
      case 'success': return 'var(--success)';
      case 'danger': return 'var(--danger)';
      case 'warning': return 'var(--warning)';
      case 'info': return 'var(--info)';
      case 'primary':
      default: return 'var(--primary)';
    }
  };

  return (
    <div className="card stat-card fade-in">
      <div className="stat-icon" style={{ backgroundColor: getIconBg() }}>
        {icon}
      </div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
        {description && (
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px', fontWeight: '600' }}>
            {description}
          </span>
        )}
      </div>
    </div>
  );
}
