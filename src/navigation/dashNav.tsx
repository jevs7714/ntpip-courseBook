import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import depedLogo from '../assets/Logo-DepEd-1 2.png'
import { authApiService } from '../services/authApi'
import type { UserProfile } from '../types/auth.types'
import './dashNav.css'

interface DashNavProps {
  activePage?: 'dashboard' | 'courses' | 'acronyms' | 'calendar'
}

const DashNav: React.FC<DashNavProps> = ({ activePage = 'dashboard' }) => {
  const navigate = useNavigate()
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null)

  useEffect(() => {
    // Get current user from localStorage
    const user = authApiService.getCurrentUser()
    setCurrentUser(user)
  }, [])

  const handleLogout = () => {
    // Clear authentication data
    authApiService.logout()
    // Redirect to login
    navigate('/login')
  }

  return (
    <>
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <div className="dashboard-logo-section">
            <div className="deped-logo-dashboard">
              <img src={depedLogo} alt="Department of Education Logo" className="deped-logo-img" />
            </div>
          </div>
          <div className="dashboard-title-section">
            <h1 className="dashboard-main-title">
              PROFESSIONAL DEVELOPMENT<br />
              LEARNING SYSTEM MANAGEMENT
            </h1>
          </div>
          <div className="dashboard-user-section">
            <div className="user-info">
              <span className="user-avatar">👤</span>
              <span className="user-name">Welcome, {currentUser?.fullname || 'User'}</span>
            </div>
            <button className="logout-button" onClick={handleLogout}>
              <span className="logout-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
        <div className="dashboard-separator"></div>
      </header>

      {/* Enhanced Sidebar Navigation */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3 className="sidebar-title">Navigation</h3>
          <p className="sidebar-subtitle">Quick access to all features</p>
        </div>
        <nav className="sidebar-nav">
          <ul className="nav-list">
            <li className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}>
              <button 
                className="nav-link"
                onClick={() => navigate('/dashboard')}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                <span className="nav-icon">🏠</span>
                <div className="nav-text">
                  <span className="nav-label">Dashboard</span>
                  <span className="nav-description">Overview & analytics</span>
                </div>
              </button>
            </li>
            <li className={`nav-item ${activePage === 'courses' ? 'active' : ''}`}>
              <button 
                className="nav-link"
                onClick={() => navigate('/courses')}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                <span className="nav-icon">📚</span>
                <div className="nav-text">
                  <span className="nav-label">Courses</span>
                  <span className="nav-description">Browse & enroll</span>
                </div>
              </button>
            </li>
            <li className={`nav-item ${activePage === 'acronyms' ? 'active' : ''}`}>
              <button 
                className="nav-link"
                onClick={() => navigate('/acronyms')}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                <span className="nav-icon">🔤</span>
                <div className="nav-text">
                  <span className="nav-label">Definition of terms</span>
                  <span className="nav-description">Educational terms & acronyms</span>
                </div>
              </button>
            </li>
            <li className={`nav-item ${activePage === 'calendar' ? 'active' : ''}`}>
              <button 
                className="nav-link"
                onClick={() => navigate('/calendar')}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                <span className="nav-icon">📅</span>
                <div className="nav-text">
                  <span className="nav-label">Calendar</span>
                  <span className="nav-description">Schedule & events</span>
                </div>
              </button>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  )
}

export default DashNav
