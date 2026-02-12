import React from 'react';
import { 
  ShieldCheck, 
  Github, 
  Twitter, 
  Linkedin, 
  Cpu, 
  Globe, 
  Lock 
} from 'lucide-react';
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Brand & Security Section */}
        <div className="footer-brand">
          <div className="footer-logo">
            <Cpu className="logo-icon" size={24} />
            <span>IntelliBill<span className="accent">.AI</span></span>
          </div>
          <p className="footer-desc">
            The world's most advanced utility intelligence engine. 
            Processing millions of data points to optimize global energy consumption.
          </p>
          <div className="security-badges">
            <div className="badge-item">
              <ShieldCheck size={16} /> <span>SOC2 Type II</span>
            </div>
            <div className="badge-item">
              <Lock size={16} /> <span>AES-256 Encrypted</span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer-links">
          <div className="link-group">
            <h4>Platform</h4>
            <a href="#analysis">Neural Analysis</a>
            <a href="#roadmap">Efficiency Roadmap</a>
            <a href="#integrity">Provider Index</a>
            <a href="#api">API Documentation</a>
          </div>
          <div className="link-group">
            <h4>Company</h4>
            <a href="#about">Our Mission</a>
            <a href="#security">Security Lab</a>
            <a href="#careers">Careers</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        {/* Newsletter / Status Section */}
        <div className="footer-status">
          <h4>System Status</h4>
          <div className="status-card">
            <div className="status-info">
              <div className="status-dot"></div>
              <span>All Systems Operational</span>
            </div>
            <div className="uptime">99.98% Uptime</div>
          </div>
          <div className="social-links">
            <button className="social-btn"><Github size={18} /></button>
            <button className="social-btn"><Twitter size={18} /></button>
            <button className="social-btn"><Linkedin size={18} /></button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="bottom-content">
          <p>© 2026 IntelliBill AI Systems Inc. Built on Vercel Edge Network.</p>
          <div className="legal-links">
            <a href="#privacy">Privacy Protocol</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}