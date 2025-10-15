import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import depedLogo from '../assets/Logo-DepEd-1 2.png'
import { authApiService } from '../services/authApi'
import type { LoginData } from '../types/auth.types'
import './login.css'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  })
  const navigate = useNavigate()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    
    try {
      const response = await authApiService.login(formData as LoginData)
      
      if (response.success) {
        // Login successful, redirect to dashboard
        navigate('/dashboard')
      } else {
        setError(response.message)
      }
    } catch (error) {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleBackToHome = () => {
    navigate('/')
  }

  const handleGoToSignup = () => {
    navigate('/signup')
  }

  return (
    <div className="login-page">
      {/* Header */}
      <header className="login-header">
        <div className="login-header-content">
          <div className="login-logo-section">
            <div className="deped-logo-login">
              <img src={depedLogo} alt="Department of Education Logo" className="deped-logo-img" />
            </div>
          </div>
          <div className="login-title-section">
            <h1 className="login-main-title">
              PROFESSIONAL DEVELOPMENT<br />
              LEARNING SYSTEM MANAGEMENT
            </h1>
          </div>
        </div>
        <div className="login-separator"></div>
      </header>

      {/* Main Content */}
      <div className="login-main-content">
        {/* Left Side - Background Design */}
        <div className="login-left-panel">
          <div className="login-background">
            {/* Decorative Elements */}
            <div className="login-bg-elements">
              <div className="bg-element education-icon">🎓</div>
              <div className="bg-element learning-icon">📚</div>
              <div className="bg-element growth-icon">🌱</div>
              <div className="bg-element innovation-icon">💡</div>
            </div>
            
            {/* Floating Text */}
            <div className="login-bg-text">
              <span className="bg-text-item">Professional</span>
              <span className="bg-text-item">Development</span>
              <span className="bg-text-item">Excellence</span>
              <span className="bg-text-item">Innovation</span>
            </div>
            
            {/* Decorative Dots */}
            <div className="login-bg-dots">
              <div className="dot-group">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
              <div className="dot-group">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-right-panel">
          <div className="login-form-container">
            <div className="form-header">
              <h2 className="form-title">Welcome Back</h2>
              <p className="form-subtitle">Sign in to access your learning dashboard</p>
            </div>
            
            <form className="login-form" onSubmit={handleLogin}>
              {error && (
                <div className="error-message" style={{
                  backgroundColor: '#fee',
                  color: '#c33',
                  padding: '10px',
                  borderRadius: '5px',
                  marginBottom: '20px',
                  textAlign: 'center'
                }}>
                  {error}
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  <span className="label-icon">👤</span>
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="form-input"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  <span className="label-icon">🔒</span>
                  Password
                </label>
                <div className="password-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    className="form-input"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>
              
              <div className="form-options">
                <label className="checkbox-container">
                  <input 
                    type="checkbox" 
                    name="rememberMe"
                    className="form-checkbox" 
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                  />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>
              
              <button 
                type="submit" 
                className="login-button"
                disabled={isLoading}
                style={{
                  opacity: isLoading ? 0.7 : 1,
                  cursor: isLoading ? 'not-allowed' : 'pointer'
                }}
              >
                <span className="button-text">
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </span>
                <span className="button-icon">{isLoading ? '⏳' : '→'}</span>
              </button>
              
                                   <div className="signup-section">
                       <p className="signup-text">
                         Don't have an account? 
                         <a href="#" className="signup-link" onClick={handleGoToSignup}> Create one here</a>
                       </p>
                     </div>
            </form>
            
            {/* Back to Home Button */}
            <div className="back-to-home-section">
              <button 
                type="button" 
                className="back-to-home-button"
                onClick={handleBackToHome}
              >
                <span className="back-icon">←</span>
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login 