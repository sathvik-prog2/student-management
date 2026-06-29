// src/components/Footer.jsx
import React from 'react';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer no-print">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>EduManager</h3>
          <p>Modern Student Information & Analytics Portal</p>
        </div>
        <div className="footer-links">
          <h4>Platform</h4>
          <a href="/">Dashboard</a>
          <a href="/students">Student Directory</a>
          <a href="/statistics">Analytics & Charts</a>
        </div>
        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="https://github.com" target="_blank" rel="noreferrer"><FiGithub /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FiTwitter /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FiLinkedin /></a>
            <a href="mailto:support@edumanager.example.com"><FiMail /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Student Management System (EduManager). All rights reserved.</p>
        <p>Built with React functional components, Context API, Hooks, and Recharts.</p>
      </div>
    </footer>
  );
}
