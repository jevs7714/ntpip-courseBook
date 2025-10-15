import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashNav from '../navigation/dashNav'
import { enrollmentApiService } from '../services/enrollmentApi'
import { courseProgressApiService } from '../services/courseProgressApi'
import { authApiService } from '../services/authApi'
import type { Enrollment } from '../types/enrollment.types'
import type { CourseProgress } from '../types/course-progress.types'
import './dashboard.css'

const Dashboard = () => {
  const navigate = useNavigate() // Keep this for login redirect
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null)
  // const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [courseProgressData, setCourseProgressData] = useState<CourseProgress[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEnrollmentData()
  }, [])

  const fetchEnrollmentData = async () => {
    try {
      const user = authApiService.getCurrentUser()
      if (!user) {
        navigate('/login')
        return
      }

      // Fetch all enrollments for this user
      const response = await enrollmentApiService.getAllEnrollmentsByUserId(user.uid)
      if (response.success && response.data) {
        // setEnrollments(response.data)
        // Set the first/latest enrollment for display
        if (response.data.length > 0) {
          setEnrollment(response.data[0])
        }
      }

      // Fetch course progress for all courses (1-4)
      const progressResponse = await courseProgressApiService.getAllCourseProgressByUser(user.uid)
      if (progressResponse.success && progressResponse.data) {
        setCourseProgressData(progressResponse.data)
        console.log('📊 Course progress loaded:', progressResponse.data)
      }
    } catch (error) {
      console.error('Failed to fetch enrollment:', error)
    } finally {
      setLoading(false)
    }
  }

  // Get user's name
  const getUserName = (): string => {
    const user = authApiService.getCurrentUser()
    if (user && user.fullname) {
      return user.fullname
    }
    return 'User'
  }

  // Get status badge class
  // const getStatusBadge = () => {
  //   if (!enrollment) return 'Enrolled'
  //   switch (enrollment.status) {
  //     case 'completed':
  //       return 'Completed'
  //     case 'in_progress':
  //       return 'Active'
  //     case 'dropped':
  //       return 'Dropped'
  //     default:
  //       return 'Enrolled'
  //   }
  // }

  // Get progress for a specific course
  // const getCourseProgress = (courseId: number): CourseProgress | undefined => {
  //   return courseProgressData.find(cp => cp.course_id === courseId)
  // }

  // Get course names
  // const getCourseName = (courseId: number): string => {
  //   const courseNames: { [key: number]: string } = {
  //     1: 'The DepEd Non-Teaching Personnel',
  //     2: 'DepEd Citizens Charter 2025',
  //     3: 'Administrative Procedures and Office Protocols',
  //     4: 'Financial Literacy'
  //   }
  //   return courseNames[courseId] || `Course ${courseId}`
  // }

  // Calculate overall progress across all courses
  const getOverallProgress = (): number => {
    if (courseProgressData.length === 0) return 0
    const totalProgress = courseProgressData.reduce((sum, cp) => sum + cp.progress_percentage, 0)
    return Math.round(totalProgress / 4) // Average across 4 courses
  }

  // Get completed courses count
  const getCompletedCoursesCount = (): number => {
    return courseProgressData.filter(cp => cp.status === 'completed').length
  }

  return (
    <div className="dashboard-page">
      <DashNav />
      
      {/* Main Content */}
      <div className="dashboard-main-content">
        {/* Enhanced Main Dashboard Content */}
        <main className="dashboard-content">
          {/* Welcome Section */}
          <section className="welcome-section">
            <div className="welcome-content">
              <div className="welcome-text">
                <h2 className="welcome-title">
                  {enrollment ? `Welcome back, ${getUserName()}! 👋` : `Welcome, ${getUserName()}! 👋`}
                </h2>
                <p className="welcome-subtitle">
                  {enrollment 
                    ? 'Continue your professional development journey. You\'re making great progress!' 
                    : 'Start your professional development journey by enrolling in the coursebook!'}
                </p>
              </div>
            </div>
          </section>

          {/* Enhanced Dashboard Cards */}
          <section className="dashboard-cards">
            <div className="cards-header">
              <h3 className="section-title">Learning Overview</h3>
              <p className="section-subtitle">Your current learning status and achievements</p>
            </div>
            <div className="card-grid">
              <div className="dashboard-card primary">
                {loading ? (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '200px',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      border: '4px solid #e9ecef',
                      borderTop: '4px solid #1e3c72',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    <div style={{
                      fontSize: '1rem',
                      color: '#666',
                      fontWeight: '500'
                    }}>Loading...</div>
                  </div>
                ) : (
                  <>
                    <div className="card-header">
                      <div className="card-icon">📊</div>
                      <div className="card-badge">{getCompletedCoursesCount()}/4 Courses</div>
                    </div>
                    <div className="card-content">
                      <h3 className="card-title">Overall Progress</h3>
                      <p className="card-value">{getOverallProgress()}% Complete</p>
                      <p className="card-description">
                        {getCompletedCoursesCount()} of 4 courses completed
                      </p>
                    </div>
                  </>
                )}
              </div>
              
              <div className="dashboard-card success">
                {loading ? (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '200px',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      border: '4px solid #e9ecef',
                      borderTop: '4px solid #f57c00',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    <div style={{
                      fontSize: '1rem',
                      color: '#666',
                      fontWeight: '500'
                    }}>Loading...</div>
                  </div>
                ) : (
                  <>
                    <div className="card-header">
                      <div className="card-icon">⏱️</div>
                      <div className="card-badge">Time</div>
                    </div>
                    <div className="card-content">
                      <h3 className="card-title">Time Spent</h3>
                      <p className="card-value">
                        {enrollment ? enrollmentApiService.formatTimeSpent(enrollment.time_spent) : '0 mins'}
                      </p>
                      <p className="card-description">Total learning time invested</p>
                      <div className="card-progress">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{width: `${Math.min((enrollment?.time_spent || 0) / 10, 100)}%`}}></div>
                        </div>
                        <span className="progress-text">
                          {enrollment 
                            ? `Last accessed ${new Date(enrollment.last_accessed).toLocaleDateString()}` 
                            : 'Not started yet'}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
              
              <div className="dashboard-card achievement">
                {loading ? (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '200px',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      border: '4px solid #e9ecef',
                      borderTop: '4px solid #ffd700',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    <div style={{
                      fontSize: '1rem',
                      color: '#666',
                      fontWeight: '500'
                    }}>Loading...</div>
                  </div>
                ) : (
                  <>
                    <div className="card-header">
                      <div className="card-icon">🏆</div>
                      <div className="card-badge">
                        {getCompletedCoursesCount()}/4
                      </div>
                    </div>
                    <div className="card-content">
                      <h3 className="card-title">Certificates Earned</h3>
                      <p className="card-value">
                        {getCompletedCoursesCount()} {getCompletedCoursesCount() === 1 ? 'Certificate' : 'Certificates'}
                      </p>
                      <p className="card-description">
                        {getCompletedCoursesCount() === 4 
                          ? 'All courses completed successfully!' 
                          : `${4 - getCompletedCoursesCount()} ${4 - getCompletedCoursesCount() === 1 ? 'course' : 'courses'} remaining`}
                      </p>
                      <div className="card-progress">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{width: `${(getCompletedCoursesCount() / 4) * 100}%`}}></div>
                        </div>
                        <span className="progress-text">
                          {getCompletedCoursesCount() > 0 
                            ? `${getCompletedCoursesCount()} of 4 certificates earned` 
                            : 'No certificates earned yet'}
                        </span>
                      </div>
                      {getCompletedCoursesCount() === 4 && (
                        <button
                          onClick={() => navigate('/complete-certificate')}
                          style={{
                            marginTop: '1rem',
                            width: '100%',
                            padding: '1rem',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                            color: '#000',
                            border: 'none',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 4px 15px rgba(255, 215, 0, 0.4)',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)'
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 215, 0, 0.5)'
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'scale(1)'
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 215, 0, 0.4)'
                          }}
                        >
                          <span style={{ fontSize: '1.3rem' }}>🎓</span>
                          Claim Completion Certificate
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
