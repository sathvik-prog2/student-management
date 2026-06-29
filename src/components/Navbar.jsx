// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiSun, FiMoon, FiBell, FiSearch, FiMenu, 
  FiActivity, FiSmile, FiGift, FiClock 
} from 'react-icons/fi';
import { useStudent } from '../context/StudentContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ toggleSidebar }) {
  const { 
    themeMode, setThemeMode, 
    themePreset, setThemePreset,
    students, activities, toasts
  } = useStudent();

  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  
  const notifRef = useRef(null);
  const searchRef = useRef(null);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Handle clicking outside suggestions / notifications to close them
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifs(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update search suggestions
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = students.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.rollNumber.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, students]);

  // Check for birthdays today
  const getBirthdaysToday = () => {
    const today = new Date();
    const todayMonth = today.getMonth() + 1;
    const todayDate = today.getDate();
    
    return students.filter(s => {
      if (!s.dob) return false;
      const dobDate = new Date(s.dob);
      return (dobDate.getMonth() + 1) === todayMonth && dobDate.getDate() === todayDate;
    });
  };

  const birthdaysToday = getBirthdaysToday();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      navigate(`/students?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSuggestionClick = (student) => {
    setSearchQuery('');
    setShowSuggestions(false);
    navigate(`/students?search=${encodeURIComponent(student.rollNumber)}`);
  };

  const toggleThemeMode = () => {
    setThemeMode(themeMode === 'light' ? 'dark' : 'light');
  };

  // Presets mapping with NO blue color
  const PRESETS = [
    { id: 'classic', label: 'Charcoal', color: '#111111' }, // Changed Classic blue to Charcoal black
    { id: 'emerald', label: 'Emerald', color: '#10B981' },
    { id: 'purple', label: 'Purple', color: '#8b5cf6' },
    { id: 'cyberpunk', label: 'Rose', color: '#ec4899' } // Changed Cyberpunk cyan/blue to Rose pink
  ];

  return (
    <header className="navbar no-print">
      <div className="navbar-left">
        <button className="navbar-toggle-btn" onClick={toggleSidebar}>
          <FiMenu />
        </button>
        
        {/* Real-time Clock */}
        <div className="navbar-clock">
          <FiClock className="clock-icon" />
          <span className="clock-time">{time.toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Search suggestions */}
      <form onSubmit={handleSearchSubmit} className="navbar-search" ref={searchRef}>
        <div className="search-input-wrapper">
          <FiSearch className="search-icon" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search roll, name... (Alt+S)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => {
              if (searchQuery.trim().length > 1) setShowSuggestions(true);
            }}
          />
        </div>
        
        {showSuggestions && suggestions.length > 0 && (
          <ul className="search-suggestions-list">
            {suggestions.map((student) => (
              <li 
                key={student.rollNumber} 
                onClick={() => handleSuggestionClick(student)}
                className="suggestion-item"
              >
                <span className="suggestion-name">{student.name}</span>
                <span className="suggestion-roll">{student.rollNumber} - {student.department}</span>
              </li>
            ))}
          </ul>
        )}
      </form>

      <div className="navbar-right">
        {/* Theme presets picker */}
        <div className="theme-presets">
          {PRESETS.map(p => (
            <button
              key={p.id}
              className={`preset-btn ${themePreset === p.id ? 'active' : ''}`}
              style={{ '--preset-color': p.color }}
              onClick={() => setThemePreset(p.id)}
              title={`Switch to ${p.label} theme`}
            />
          ))}
        </div>

        {/* Dark/Light mode switcher toggle */}
        <button 
          className="theme-mode-toggle" 
          onClick={toggleThemeMode}
          title="Toggle Light/Dark Mode"
        >
          {themeMode === 'light' ? <FiMoon /> : <FiSun />}
        </button>

        {/* Notifications and activity logs */}
        <div className="notifications-dropdown-wrapper" ref={notifRef}>
          <button 
            className={`navbar-icon-btn ${birthdaysToday.length > 0 || activities.length > 1 ? 'has-badge' : ''}`}
            onClick={() => setShowNotifs(!showNotifs)}
            title="Notifications"
          >
            <FiBell />
          </button>

          <AnimatePresence>
            {showNotifs && (
              <motion.div 
                className="notifications-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.15 }}
              >
                <div className="panel-header">
                  <h3>Notification Center</h3>
                </div>
                
                <div className="panel-body">
                  {/* Birthdays today alert */}
                  {birthdaysToday.length > 0 && (
                    <div className="birthday-section">
                      <h4 className="section-title"><FiGift /> Birthdays Today!</h4>
                      {birthdaysToday.map(s => (
                        <div key={s.rollNumber} className="birthday-item">
                          <FiSmile className="item-icon" style={{ color: 'var(--accent)', marginRight: '6px' }} />
                          <div>
                            <strong>{s.name}</strong> has a birthday today! Wish them well.
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Recent system logs */}
                  <div className="activity-section">
                    <h4 className="section-title"><FiActivity /> System Updates</h4>
                    {activities.length === 0 ? (
                      <p className="empty-panel-text">No updates.</p>
                    ) : (
                      <div className="activity-list">
                        {activities.slice(0, 4).map(act => (
                          <div key={act.id} className="activity-item">
                            <span className="activity-text">{act.text}</span>
                            <span className="activity-time">
                              {new Date(act.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
