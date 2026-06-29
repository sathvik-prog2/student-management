// src/pages/Statistics.jsx
import React from 'react';
import { useStudent } from '../context/StudentContext';
import { calculatePerformance } from '../utils/validation';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area 
} from 'recharts';
import { motion } from 'framer-motion';

export default function Statistics() {
  const { students, stats } = useStudent();

  // Compute 1: Department Data
  const getDeptData = () => {
    const counts = {};
    students.forEach((s) => {
      counts[s.department] = (counts[s.department] || 0) + 1;
    });
    return Object.keys(counts).map((dept) => ({
      name: dept.split(' ').map(w => w[0]).join(''), // short label
      fullName: dept,
      Count: counts[dept]
    }));
  };

  // Compute 2: Pass/Fail Data
  const getPassFailData = () => {
    return [
      { name: 'Passed', value: stats.passedStudents },
      { name: 'Failed', value: stats.failedStudents }
    ];
  };

  // Compute 3: Grade Distribution
  const getGradeData = () => {
    const grades = { 'A+': 0, 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0 };
    students.forEach((s) => {
      const { grade } = calculatePerformance(s.marks);
      if (grades[grade] !== undefined) {
        grades[grade]++;
      }
    });
    return Object.keys(grades).map((g) => ({
      name: g,
      Students: grades[g]
    }));
  };

  // Compute 4: Marks Distribution Ranges
  const getMarksRangeData = () => {
    const ranges = {
      '0-49 (F)': 0,
      '50-59 (D)': 0,
      '60-69 (C)': 0,
      '70-79 (B)': 0,
      '80-89 (A)': 0,
      '90-100 (A+)': 0
    };

    students.forEach((s) => {
      const m = Number(s.marks);
      if (m < 50) ranges['0-49 (F)']++;
      else if (m < 60) ranges['50-59 (D)']++;
      else if (m < 70) ranges['60-69 (C)']++;
      else if (m < 80) ranges['70-79 (B)']++;
      else if (m < 90) ranges['80-89 (A)']++;
      else ranges['90-100 (A+)']++;
    });

    return Object.keys(ranges).map((r) => ({
      range: r,
      Count: ranges[r]
    }));
  };

  // Minimal SaaS colors (No Blue!)
  const PIE_COLORS = ['#10B981', '#EF4444']; // Emerald Green, Crimson Red
  const DEPT_COLORS = ['#10B981', '#F59E0B', '#444444', '#8b5cf6', '#0D9488', '#ec4899'];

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
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Analytics & Distributions</h1>
        <p className="welcome-text">Visual representation of student grade distributions, result ratios, and departmental statistics.</p>
      </div>

      {students.length === 0 ? (
        <div className="card text-center" style={{ padding: '3rem' }}>
          <h3>No Student Records Registered</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Statistical charts will render here once records are added.</p>
        </div>
      ) : (
        <div className="stats-charts-layout">
          {/* Chart 1: Pass vs Fail Pie Chart */}
          <div className="card chart-container-card" style={{ padding: '1rem 1.25rem' }}>
            <h3 className="chart-title">Pass vs Fail Ratio</h3>
            <div style={{ width: '100%', height: 200 }} className="flex-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={getPassFailData()}
                    cx="50%"
                    cy="45%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {getPassFailData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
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
            </div>
          </div>

          {/* Chart 2: Students by Department Bar Chart */}
          <div className="card chart-container-card" style={{ padding: '1rem 1.25rem' }}>
            <h3 className="chart-title">Students by Department</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getDeptData()} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} fontWeight={700} />
                  <YAxis stroke="var(--text-muted)" fontSize={10} fontWeight={700} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-surface)', 
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-main)',
                      borderRadius: 'var(--border-radius-md)'
                    }} 
                  />
                  <Bar dataKey="Count" fill="var(--accent)" radius={[4, 4, 0, 0]}>
                    {getDeptData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={DEPT_COLORS[index % DEPT_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Grade Distribution */}
          <div className="card chart-container-card" style={{ padding: '1rem 1.25rem' }}>
            <h3 className="chart-title">Grade Distribution</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getGradeData()} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} fontWeight={700} />
                  <YAxis stroke="var(--text-muted)" fontSize={10} fontWeight={700} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-surface)', 
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-main)',
                      borderRadius: 'var(--border-radius-md)'
                    }} 
                  />
                  <Bar dataKey="Students" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 4: Marks Distribution Area Chart */}
          <div className="card chart-container-card" style={{ padding: '1rem 1.25rem' }}>
            <h3 className="chart-title">Average Marks distribution</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getMarksRangeData()} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="range" stroke="var(--text-muted)" fontSize={10} fontWeight={700} />
                  <YAxis stroke="var(--text-muted)" fontSize={10} fontWeight={700} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-surface)', 
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-main)',
                      borderRadius: 'var(--border-radius-md)'
                    }} 
                  />
                  <Area type="monotone" dataKey="Count" stroke="var(--accent)" fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
