// src/App.jsx
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { StudentProvider, useStudent } from './context/StudentContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';

// Pages
import Dashboard from './pages/Dashboard';
import StudentManagement from './pages/StudentManagement';
import Statistics from './pages/Statistics';
import About from './pages/About';
import Contact from './pages/Contact';

import { AnimatePresence } from 'framer-motion';

function AppContent() {
  const { themeMode, setThemeMode } = useStudent();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Global Keyboard Shortcuts (Alt+T, Alt+D, Alt+M)
  useEffect(() => {
    const handleGlobalShortcuts = (e) => {
      if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setThemeMode(prev => prev === 'light' ? 'dark' : 'light');
      }
      if (e.altKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        navigate('/');
      }
      if (e.altKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        navigate('/students');
      }
    };

    window.addEventListener('keydown', handleGlobalShortcuts);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts);
  }, [navigate, setThemeMode]);

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Area */}
      <div className="main-content">
        {/* Top Navbar */}
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Dynamic Route Pages with AnimatePresence */}
        <main style={{ flex: 1, minHeight: 0, position: 'relative' }}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<StudentManagement />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>

      {/* Toast Alert Overlays */}
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StudentProvider>
      <Router>
        <AppContent />
      </Router>
    </StudentProvider>
  );
}
