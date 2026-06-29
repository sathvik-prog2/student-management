// src/pages/About.jsx
import React from 'react';
import { FiBookOpen, FiCpu, FiAward, FiSettings, FiSliders, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function About() {
  const keyboardShortcuts = [
    { keys: 'Alt + N', description: 'Open Register Student form wizard (Student Directory page)' },
    { keys: 'Alt + S', description: 'Focus the student directory filter search box' },
    { keys: 'Alt + T', description: 'Toggle Light / Dark mode layout setting (Global)' },
    { keys: 'Alt + D', description: 'Quick navigate to Dashboard Overview' },
    { keys: 'Alt + M', description: 'Quick navigate to Students Directory page' },
  ];

  const features = [
    {
      title: 'Global State & Sync',
      desc: 'Powered by React Context API and custom hooks for local storage sync, guaranteeing zero data loss on page refreshes.',
      icon: <FiSettings />
    },
    {
      title: 'Advanced Analytics',
      desc: 'Dynamic graphing charts driven by Recharts to display grade frequencies, department enrollments, pass rates, gender divisions, and marks curves.',
      icon: <FiCpu />
    },
    {
      title: 'Professional Documents',
      desc: 'Generate scan-ready QR codes pointing to student JSON metadata and printable Progress Reports including GPA indices and ranking indices.',
      icon: <FiAward />
    },
  ];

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
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>About EduManager</h1>
        <p className="welcome-text">System specifications and administrative keyboard shortcuts guide.</p>
      </div>

      <div className="about-grid">
        {/* Info panel */}
        <div className="card about-main-card" style={{ padding: '1.5rem' }}>
          <div className="about-logo" style={{ marginBottom: '1rem' }}>
            <FiBookOpen className="about-logo-icon" style={{ color: 'var(--accent)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>EduManager SMS</h2>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            EduManager is a commercial-grade Student Management SaaS Dashboard. 
            It provides administrative controls to manage student directories, calculate marks transcripts, evaluate department rankings, encode credential tags, and analyze visual distributions.
          </p>
          <div className="tech-pills" style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span>React 18</span>
            <span>Vite</span>
            <span>Context API</span>
            <span>React Router v6</span>
            <span>Recharts</span>
            <span>Framer Motion</span>
            <span>Vanilla CSS</span>
          </div>
        </div>

        {/* Shortcuts Panel */}
        <div className="card shortcuts-card" style={{ padding: '1.5rem' }}>
          <h3 className="card-header-icon-title" style={{ fontSize: '0.85rem', fontWeight: 800 }}>
            <FiSliders style={{ color: 'var(--accent)' }} /> Keyboard Shortcuts
          </h3>
          <div className="shortcuts-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {keyboardShortcuts.map((s, idx) => (
              <div key={idx} className="shortcut-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', borderBottom: '1px dashed var(--border-color)', paddingBottom: '0.5rem' }}>
                <kbd className="kbd-pill">{s.keys}</kbd>
                <span className="shortcut-desc" style={{ color: 'var(--text-muted)', textAlign: 'right' }}>{s.description}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Engineering Specifications */}
      <h3 className="section-title" style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', margin: '2rem 0 1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <FiZap /> System Engineering Specifications
      </h3>
      <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1rem' }}>
        {features.map((f, idx) => (
          <div key={idx} className="card feature-card" style={{ padding: '1.25rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="feature-icon-circle" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.05)', color: 'var(--accent)', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
              {f.icon}
            </div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.35rem' }}>{f.title}</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
