import React from 'react'
import { useNavigate } from 'react-router-dom'
import './homeNav.css'

const HomeNav: React.FC = () => {
  const navigate = useNavigate()

  const handleLoginClick = () => {
    navigate('/login')
  }

  const handleRegisterClick = () => {
    navigate('/signup')
  }

  const handleContactsClick = () => {
    navigate('/contacts')
  }

  const handleHomeClick = () => {
    navigate('/')
  }

  const handleAboutClick = () => {
    navigate('/about')
  }

  return (
    <header className="header" id="home-header">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="ntpip-logo">NTPIP</h1>
        </div>
        
        <nav className="navigation">
          <button 
            onClick={handleHomeClick} 
            className="nav-link header-nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            Home
          </button>
          <button 
            onClick={handleAboutClick} 
            className="nav-link header-nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            About
          </button>
          <button 
            onClick={handleContactsClick} 
            className="nav-link header-nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            Contacts
          </button>
        </nav>
        
        <div className="auth-buttons">
          <button className="btn btn-login" onClick={handleLoginClick}>Log in</button>
          <button className="btn btn-register" onClick={handleRegisterClick}>Register</button>
        </div>
      </div>
    </header>
  )
}

export default HomeNav
