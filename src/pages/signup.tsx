import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import depedLogo from '../assets/Logo-DepEd-1 2.png'
import { authApiService } from '../services/authApi'
import type { SignupData } from '../types/auth.types'
import './signup.css'

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const navigate = useNavigate()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    
    // Validate password strength
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }
    
    setIsLoading(true)
    
    try {
      const response = await authApiService.signup(formData as SignupData)
      
      if (response.success) {
        // Signup successful, redirect to dashboard
        navigate('/dashboard')
      } else {
        setError(response.message || 'Registration failed. Please try again.')
      }
    } catch (error: any) {
      console.error('Signup error:', error)
      const errorMessage = error.response?.data?.message 
        || error.message 
        || 'An unexpected error occurred. Please try again.'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleBackToHome = () => {
    navigate('/')
  }

  const handleGoToLogin = () => {
    navigate('/login')
  }

  return (
    <div className="signup-page">
      {/* Header */}
      <header className="signup-header">
        <div className="signup-header-content">
          <div className="signup-logo-section">
            <div className="deped-logo-signup">
              <img src={depedLogo} alt="Department of Education Logo" className="deped-logo-img" />
            </div>
          </div>
          <div className="signup-title-section">
            <h1 className="signup-main-title">
              PROFESSIONAL DEVELOPMENT<br />
              LEARNING SYSTEM MANAGEMENT
            </h1>
          </div>
        </div>
        <div className="signup-separator"></div>
      </header>

      {/* Main Content */}
      <div className="signup-main-content">
        {/* Left Side - Background Design */}
        <div className="signup-left-panel">
          <div className="signup-background">
            {/* Decorative Elements */}
            <div className="signup-bg-elements">
              <div className="bg-element education-icon">🎓</div>
              <div className="bg-element learning-icon">📚</div>
              <div className="bg-element growth-icon">🌱</div>
              <div className="bg-element innovation-icon">💡</div>
            </div>
            
            {/* Floating Text */}
            <div className="signup-bg-text">
              <span className="bg-text-item">Professional</span>
              <span className="bg-text-item">Development</span>
              <span className="bg-text-item">Excellence</span>
              <span className="bg-text-item">Innovation</span>
            </div>
            
            {/* Decorative Dots */}
            <div className="signup-bg-dots">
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

        {/* Right Side - Signup Form */}
        <div className="signup-right-panel">
          <div className="signup-form-container">
            <div className="form-header">
              <h2 className="form-title">Create Account</h2>
              <p className="form-subtitle">Join us to start your learning journey</p>
            </div>
            
            <form className="signup-form" onSubmit={handleSignup}>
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
                <label htmlFor="fullname" className="form-label">
                  <span className="label-icon">👤</span>
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <span className="label-icon">📧</span>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email address"
                  value={formData.email}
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
                    placeholder="Create a strong password"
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
              
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  <span className="label-icon">🔐</span>
                  Confirm Password
                </label>
                <div className="password-input-container">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    className="form-input"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="signup-button"
                disabled={isLoading}
                style={{
                  opacity: isLoading ? 0.7 : 1,
                  cursor: isLoading ? 'not-allowed' : 'pointer'
                }}
              >
                <span className="button-text">
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </span>
                <span className="button-icon">{isLoading ? '⏳' : '→'}</span>
              </button>
              
              <div className="login-section">
                <p className="login-text">
                  Already have an account? 
                  <a href="#" className="login-link" onClick={handleGoToLogin}> Sign in here</a>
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

export default Signup
