import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Wallet,
  LogIn,
  UserPlus,
  Zap,
  TrendingDown,
  Bell,
  Settings,
  HelpCircle,
  BarChart3,
  Info,
  Phone,
  Mail,
} from "lucide-react";
import "../styles/nav.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  // Mock data for quick stats
  const quickStats = {
    monthlyUsage: "187 kWh",
    estimatedBill: "5,420 PKR",
    savingsPotential: "1,200 PKR",
    accountStatus: "Active",
  };

  const notifications = [
    {
      id: 1,
      text: "High consumption alert",
      time: "2 hours ago",
      type: "warning",
    },
    { id: 2, text: "Bill payment due", time: "1 day ago", type: "alert" },
    {
      id: 3,
      text: "New tariff update available",
      time: "3 days ago",
      type: "info",
    },
  ];

  const goToLogin = () => {
    setMenuOpen(false);
    navigate("/login");
  };

  const goToRegister = () => {
    setMenuOpen(false);
    navigate("/regester");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div
          className="logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <Wallet className="logo-icon" />
          <span>
            Bill<span className="accent">Analyzer</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-desktop">
          {/* Quick Stats */}
          <div className="quick-stats-desktop">
            <div className="stat-item">
              <Zap size={16} className="stat-icon" />
              <div className="stat-text">
                <span className="stat-label">Usage</span>
                <span className="stat-value">{quickStats.monthlyUsage}</span>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <TrendingDown size={16} className="stat-icon" />
              <div className="stat-text">
                <span className="stat-label">Savings</span>
                <span className="stat-value-green">
                  {quickStats.savingsPotential}
                </span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <ul className="nav-links-list">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                <BarChart3 size={18} />
                Home
              </NavLink>
            </li>
            <li>
              <a href="#" className="nav-link-with-icon">
                <Info size={18} />
                Guide
              </a>
            </li>
            <li>
              <a href="#" className="nav-link-with-icon">
                <Phone size={18} />
                Support
              </a>
            </li>
          </ul>

          {/* Notifications Icon */}
          <div className="notification-container">
            <button
              className="notification-bell"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={20} />
              <span className="notification-badge">3</span>
            </button>

            {/* Notification Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  className="notification-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="notification-header">
                    <h4>Notifications</h4>
                  </div>
                  <div className="notification-list">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`notification-item ${notif.type}`}
                      >
                        <div className="notification-dot"></div>
                        <div className="notification-content">
                          <p>{notif.text}</p>
                          <span className="notification-time">
                            {notif.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="notification-view-all">View All</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Settings & Help Icons */}
          <div className="nav-icons">
            <button className="icon-button" title="Settings">
              <Settings size={20} />
            </button>
            <button className="icon-button" title="Help">
              <HelpCircle size={20} />
            </button>
          </div>

          {/* Auth Buttons */}
          <div className="auth-buttons">
            <button className="btn-login" onClick={goToLogin}>
              <LogIn size={18} /> Login
            </button>
            <button className="btn-register" onClick={goToRegister}>
              <UserPlus size={18} /> Register
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Icon */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mobile-menu"
          >
            {/* Mobile Quick Stats */}
            <div className="mobile-quick-stats">
              <div className="mobile-stat">
                <span className="mobile-stat-label">Current Usage</span>
                <span className="mobile-stat-value">
                  {quickStats.monthlyUsage}
                </span>
              </div>
              <div className="mobile-stat">
                <span className="mobile-stat-label">Est. Bill</span>
                <span className="mobile-stat-value">
                  {quickStats.estimatedBill}
                </span>
              </div>
              <div className="mobile-stat">
                <span className="mobile-stat-label">Save</span>
                <span className="mobile-stat-value-green">
                  {quickStats.savingsPotential}
                </span>
              </div>
            </div>

            {/* Mobile Navigation Links */}
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
              <BarChart3 size={18} /> Home
            </NavLink>
            <a href="#guide" className="mobile-nav-link">
              <BarChart3 size={18} /> Guide & Tips
            </a>
            <a href="#support" className="mobile-nav-link">
              <Phone size={18} /> Support
            </a>

            {/* Mobile Notifications */}
            <div className="mobile-notifications-section">
              <h4>
                <Bell size={16} /> Alerts
              </h4>
              {notifications.slice(0, 2).map((notif) => (
                <div key={notif.id} className="mobile-notif-item">
                  <p>{notif.text}</p>
                </div>
              ))}
            </div>

            <hr />

            {/* Mobile Auth Buttons */}
            <button onClick={goToLogin} className="mobile-login-btn">
              <LogIn size={18} /> Login
            </button>
            <button className="mobile-reg-btn" onClick={goToRegister}>
              <UserPlus size={18} /> Register
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
