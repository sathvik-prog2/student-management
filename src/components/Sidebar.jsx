// src/components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiGrid, FiUsers, FiBarChart2, FiInfo, FiMail, FiBookOpen } from 'react-icons/fi';
import { useStudent } from '../context/StudentContext';
import { motion } from 'framer-motion';

export default function Sidebar({ isOpen, toggleSidebar }) {
  const { themePreset } = useStudent();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <FiGrid /> },
    { name: 'Students', path: '/students', icon: <FiUsers /> },
    { name: 'Statistics', path: '/statistics', icon: <FiBarChart2 /> },
    { name: 'About Us', path: '/about', icon: <FiInfo /> },
    { name: 'Contact', path: '/contact', icon: <FiMail /> },
  ];

  return (
    <motion.aside 
      className={`sidebar ${isOpen ? 'open' : 'closed'}`}
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <FiBookOpen className="logo-icon" />
          <span className="logo-text">EduManager</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={() => {
              if (window.innerWidth <= 768) {
                toggleSidebar(); // Auto-close on mobile selection
              }
            }}
          >
            <span className="link-icon">{item.icon}</span>
            <span className="link-text">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-theme-name" style={{ color: 'var(--accent)', fontWeight: 800 }}>
          {themePreset.toUpperCase()}
        </p>
        <p className="sidebar-copy">&copy; 2026 EduManager</p>
      </div>
    </motion.aside>
  );
}
