// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useStudent } from '../context/StudentContext';
import StatsCard from '../components/StatsCard';
import { 
  FiUsers, FiCheckCircle, FiXCircle, FiTrendingUp, 
  FiPlusCircle, FiDownload, FiSettings, FiFileText, FiStar 
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend 
} from 'recharts';
import { motion } from 'framer-motion';

// Simple Animated Counter Component
function AnimatedCounter({ value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end) || end === 0) {
      setCount(value);
      return;
    }
    const duration = 1000; // 1 second duration
    const incrementTime = Math.max(Math.floor(duration / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 40); // speed increment
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
}

export default function Dashboard() {
  const { students, stats } = useStudent();
  const navigate = useNavigate();

  // Recharts Pass/Fail Data
  const getPassFailData = () => {
    return [
      { name: 'Passed', value: stats.passedStudents },
      { name: 'Failed', value: stats.failedStudents }
    ];
  };

  const COLORS = ['#10B981', '#EF4444']; // Emerald Green, Crimson Red

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.25 }}
      style={{ overflow: 'hidden' }} /* Lock Dashboard page scrolling */
    >
      <div className="dashboard-welcome" style={{ marginBottom: '0.75rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Academy Overview</h1>
          <p className="welcome-text">Real-time metrics and system audit statistics dashboard.</p>
        </div>
      </div>

      {/* Top Row: 4 Statistics Cards */}
      <div className="stats-grid">
        <StatsCard 
          label="Total Registered" 
          value={<AnimatedCounter value={stats.totalStudents} />}
          icon={<FiUsers />} 
          type="primary" 
        />
        <StatsCard 
          label="Passed Students" 
          value={<AnimatedCounter value={stats.passedStudents} />}
          icon={<FiCheckCircle />} 
          type="success" 
          description={`${((stats.passedStudents / (stats.totalStudents || 1)) * 100).toFixed(0)}% Pass Rate`}
        />
        <StatsCard 
          label="Failed Students" 
          value={<AnimatedCounter value={stats.failedStudents} />}
          icon={<FiXCircle />} 
          type="danger" 
        />
        <StatsCard 
          label="Average Score" 
          value={<AnimatedCounter value={stats.averageMarks} />}
          icon={<FiTrendingUp />} 
          type="info" 
        />
      </div>

      {/* Middle Row: Recent Students vs Pass/Fail Donut Chart */}
      <div className="dashboard-main-row" style={{ flex: 1, minHeight: 0 }}>
        {/* Left Side: Recent Students Directory */}
        <div className="card chart-container-card" style={{ padding: '1rem 1.25rem', overflow: 'hidden' }}>
          <h3 className="chart-title">Recently Added Records</h3>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {students.length === 0 ? (
              <p className="empty-log-text" style={{ fontSize: '0.8rem' }}>No student records registered.</p>
            ) : (
              <table className="table" style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Roll Number</th>
                    <th>Name</th>
                    <th>Dept</th>
                    <th>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {students.slice(-3).reverse().map((student) => (
                    <tr key={student.rollNumber} style={{ cursor: 'pointer' }} onClick={() => navigate('/students')}>
                      <td style={{ fontSize: '0.75rem', fontWeight: 700 }}>{student.rollNumber}</td>
                      <td style={{ fontSize: '0.75rem', fontWeight: 600 }}>{student.name}</td>
                      <td style={{ fontSize: '0.75rem' }}>{student.department.split(' ').map(w => w[0]).join('')}</td>
                      <td style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)' }}>{student.marks}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right Side: Pass/Fail Pie Chart */}
        <div className="card chart-container-card" style={{ padding: '1rem 1.25rem' }}>
          <h3 className="chart-title">Pass vs Fail Ratio</h3>
          <div style={{ flex: 1, position: 'relative' }} className="flex-center">
            {students.length === 0 ? (
              <div className="empty-chart-fallback" style={{ fontSize: '0.8rem' }}>No data records.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={getPassFailData()}
                    cx="50%"
                    cy="45%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {getPassFailData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-surface)', 
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-main)',
                      borderRadius: 'var(--border-radius-md)'
                    }} 
                  />
                  <Legend verticalAlign="bottom" height={24} iconSize={10} style={{ fontSize: '0.7rem' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Quick Actions */}
      <div className="dashboard-bottom-row">
        <div className="card quick-actions-bar">
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Quick Actions Panel</span>
          <div className="action-buttons-strip">
            <button className="btn btn-secondary" onClick={() => navigate('/students?add=true')}>
              <FiPlusCircle /> Add Student
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/students')}>
              <FiDownload /> Export CSV
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/statistics')}>
              <FiFileText /> Generate Report
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/about')}>
              <FiSettings /> Settings
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
