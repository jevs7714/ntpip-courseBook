import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashNav from '../navigation/dashNav'
import { enrollmentApiService } from '../services/enrollmentApi'
import { courseProgressApiService } from '../services/courseProgressApi'
import { quizResultApiService } from '../services/quizResultApi'
import { resourceActivityApiService } from '../services/resourceActivityApi'
import { authApiService } from '../services/authApi'
import { CURRENT_COURSEBOOK } from '../constants/coursebooks'
import type { Enrollment } from '../types/enrollment.types'
import type { CourseProgress } from '../types/course-progress.types'
import type { QuizResult } from '../types/quiz-result.types'
import './courses.css'
import introImage from '../assets/SDO-TOLEDO-LOGO 3.png'
import course1Image from '../assets/Course1.png'
import course2Image from '../assets/Course2.png'
import course3Image from '../assets/Administrative Procedures and Office Protocols.png'
import course4Image from '../assets/Group 15.png'

const Courses = () => {
  const navigate = useNavigate()
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null)
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [courseProgress, setCourseProgress] = useState<CourseProgress[]>([])
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])
  const [refreshKey, setRefreshKey] = useState(0)
  const [enrollingCourseId, setEnrollingCourseId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const user = authApiService.getCurrentUser()
      if (user) {
        console.log('🔄 Fetching enrollments for user:', user.uid)
        
        // Fetch ALL enrollments for this user (one per course)
        const enrollmentResponse = await enrollmentApiService.getAllEnrollmentsByUserId(user.uid)
        
        if (enrollmentResponse.success && enrollmentResponse.data) {
          console.log('📥 Fetched enrollments:', enrollmentResponse.data.length, 'items')
          console.log('📥 Enrollment course_ids:', enrollmentResponse.data.map(e => e.course_id))
          
          // Check for expired courses and DELETE all data if not completed (skip intro course)
          const now = new Date()
          for (const enrollment of enrollmentResponse.data) {
            // Skip intro course (course_id === 0) from expiration check
            if (enrollment.due_date && enrollment.course_id !== 0) {
              const dueDate = new Date(enrollment.due_date)
              if (now > dueDate) {
                // Check if course was completed (100% progress)
                const progressData = await courseProgressApiService.getCourseProgressByUserAndCourse(user.uid, enrollment.course_id)
                const isCompleted = progressData.success && progressData.data && progressData.data.progress_percentage === 100
                
                if (!isCompleted) {
                  console.log(`⏰ Course ${enrollment.course_id} has expired without completion. Deleting all data...`)
                  
                  // Delete quiz results for this course
                  const quizResultsResponse = await quizResultApiService.getQuizResultsByUserAndCourse(user.uid, enrollment.course_id)
                  if (quizResultsResponse.success && quizResultsResponse.data) {
                    for (const quizResult of quizResultsResponse.data) {
                      await quizResultApiService.deleteQuizResult(quizResult.quiz_result_id)
                      console.log(`🗑️ Deleted quiz result: ${quizResult.quiz_result_id}`)
                    }
                  }
                  
                  // Delete resource activities for this course
                  const activityData = await resourceActivityApiService.getResourceActivityByUserAndCourse(user.uid, enrollment.course_id)
                  if (activityData.success && activityData.data) {
                    await resourceActivityApiService.deleteResourceActivity(activityData.data.activity_id)
                    console.log(`🗑️ Deleted resource activity: ${activityData.data.activity_id}`)
                  }
                  
                  // Delete course progress
                  if (progressData.success && progressData.data) {
                    await courseProgressApiService.deleteCourseProgress(progressData.data.progress_id)
                    console.log(`🗑️ Deleted course progress: ${progressData.data.progress_id}`)
                  }
                  
                  // Delete enrollment
                  await enrollmentApiService.deleteEnrollment(enrollment.enrollment_id)
                  console.log(`🗑️ Deleted enrollment: ${enrollment.enrollment_id}`)
                } else {
                  console.log(`✅ Course ${enrollment.course_id} was completed - keeping data`)
                }
              }
            }
          }
          
          // Fetch updated enrollments after reset
          const updatedEnrollmentResponse = await enrollmentApiService.getAllEnrollmentsByUserId(user.uid)
          if (updatedEnrollmentResponse.success && updatedEnrollmentResponse.data) {
            setEnrollments(updatedEnrollmentResponse.data)
            
            // Set the latest enrollment for backward compatibility
            if (updatedEnrollmentResponse.data.length > 0) {
              setEnrollment(updatedEnrollmentResponse.data[0])
            }
          }
          
          // Fetch course progress for all enrollments
          const progressResponse = await courseProgressApiService.getAllCourseProgressByUser(user.uid)
          if (progressResponse.success && progressResponse.data) {
            console.log('📥 Fetched course progress:', progressResponse.data.length, 'items')
            console.log('📥 Progress course_ids:', progressResponse.data.map(cp => cp.course_id))
            setCourseProgress(progressResponse.data)
          }
          
          // Fetch quiz results for all courses
          const quizResultsResponse = await quizResultApiService.getAllQuizResultsByUser(user.uid)
          if (quizResultsResponse.success && quizResultsResponse.data) {
            console.log('📥 Fetched quiz results:', quizResultsResponse.data.length, 'items')
            setQuizResults(quizResultsResponse.data)
          }
        } else {
          // No enrollment found
          console.log('⚠️ No enrollments found')
          setEnrollment(null)
          setEnrollments([])
          setCourseProgress([])
          setQuizResults([])
        }
      }
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }
  
  // Helper: Check if user is enrolled in a specific course
  const isEnrolledInCourse = (courseId: number): boolean => {
    return enrollments.some(e => e.course_id === courseId)
  }
  
  // Helper: Check if user passed the quiz for a course
  const hasPassedQuiz = (courseId: number): boolean => {
    return quizResults.some(qr => qr.course_id === courseId && qr.passed)
  }
  
  // Helper: Check if a course is unlocked (sequential unlocking)
  const isCourseUnlocked = (courseId: number): boolean => {
    // Introduction (Course 0) is always unlocked
    if (courseId === 0) return true
    
    // Course 1 is always unlocked
    if (courseId === 1) return true
    
    // For courses 2, 3, 4 - check if previous course is completed with certificate
    const previousCourseId = courseId - 1
    const previousProgress = getCourseProgressData(previousCourseId)
    const previousPassedQuiz = hasPassedQuiz(previousCourseId)
    
    // Previous course must be completed (100% progress) AND user must have passed the quiz
    return previousProgress?.progress_percentage === 100 && previousPassedQuiz
  }

  // Add navigation to course details
  const handleCourseClick = (courseId: number) => {
    navigate(`/course/${courseId}`)
  }
  
  // Navigate to course quiz tab
  const handleTakeQuiz = (courseId: number) => {
    // Navigate to course with quiz tab (we'll use URL hash or state)
    navigate(`/course/${courseId}`, { state: { activeTab: 'modules' } })
  }

  // Handle enrollment in a specific course
  const handleEnrollCourse = async (courseId: number, courseTitle: string) => {
    // Check if course is unlocked (sequential requirement)
    if (!isCourseUnlocked(courseId)) {
      const previousCourseId = courseId - 1
      alert(`🔒 This course is locked!\n\nYou must complete Course ${previousCourseId} and obtain a certificate before enrolling in this course.`)
      return
    }
    
    // Set loading state for this course
    setEnrollingCourseId(courseId)
    
    try {
      const user = authApiService.getCurrentUser()
      if (!user) {
        navigate('/login')
        setEnrollingCourseId(null)
        return
      }

      console.log('📝 Enrolling in course:', courseId, courseTitle)

      // Check if already enrolled in this specific course
      const alreadyEnrolled = isEnrolledInCourse(courseId)
      const existingProgress = getCourseProgressData(courseId)

      if (alreadyEnrolled && existingProgress) {
        // Already enrolled, just navigate to course
        console.log('✅ Already enrolled in course', courseId)
        alert(`You are already enrolled in ${courseTitle}`)
        navigate(`/course/${courseId}`)
        return
      }

      // Double-check by querying the database to prevent race conditions
      console.log('🔄 Checking database for existing enrollment...')
      const checkResponse = await enrollmentApiService.getAllEnrollmentsByUserId(user.uid)
      if (checkResponse.success && checkResponse.data) {
        const existingCourseEnrollment = checkResponse.data.find(e => e.course_id === courseId)
        if (existingCourseEnrollment) {
          console.log('⚠️ Duplicate prevented! Enrollment already exists')
          alert(`You are already enrolled in ${courseTitle}`)
          // Update local state
          setEnrollments(checkResponse.data)
          navigate(`/course/${courseId}`)
          return
        }
      }

      // Calculate due date (1 month from now) - but not for intro course
      const dueDate = new Date()
      dueDate.setMonth(dueDate.getMonth() + 1)

      // Create enrollment for THIS specific course
      console.log('🔄 Creating NEW enrollment for course', courseId)
      const enrollmentResponse = await enrollmentApiService.createEnrollment({
        user_id: user.uid,
        coursebook_id: CURRENT_COURSEBOOK.id,
        course_id: courseId,
        course_title: courseTitle,
        status: 'enrolled',
        courseBook_progress_percentage: 0,
        time_spent: 0,
        // Intro course (courseId === 0) should not have a due_date
        due_date: courseId === 0 ? undefined : dueDate.toISOString(),
      })

      if (!enrollmentResponse.success || !enrollmentResponse.data) {
        alert(enrollmentResponse.message || 'Failed to create enrollment')
        return
      }

      console.log('✅ Enrollment created:', enrollmentResponse.data)
      const courseEnrollment = enrollmentResponse.data

      // Create course progress for this course
      console.log('🔄 Creating course progress for course', courseId)
      const progressResponse = await courseProgressApiService.createCourseProgress({
        enrollment_id: courseEnrollment.enrollment_id,
        user_id: user.uid,
        course_id: courseId,
        course_title: courseTitle,
        progress_percentage: 0,
        status: 'not-started',
        time_spent: 0,
      })

      if (progressResponse.success && progressResponse.data) {
        console.log('✅ Course progress created:', progressResponse.data)
        
        // Refresh ALL data from database
        console.log('🔄 Refreshing data from database...')
        await fetchData()
        
        console.log('✅ Successfully enrolled in course', courseId)
        console.log('✅ fetchData() complete - state should be updated')
        
        // Force re-render after data is loaded
        setRefreshKey(prev => prev + 1)
        
        // Clear loading state
        setEnrollingCourseId(null)
        
        // Small delay before alert to let UI update
        await new Promise(resolve => setTimeout(resolve, 50))
        
        alert(`✅ Successfully enrolled in ${courseTitle}!\n\nButton changed to "Start Course".`)
      } else {
        setEnrollingCourseId(null)
        alert(progressResponse.message || 'Failed to enroll in course')
      }
    } catch (error: any) {
      console.error('Failed to enroll in course:', error)
      setEnrollingCourseId(null)
      alert(error.response?.data?.message || 'Failed to enroll. Please try again.')
    }
  }

  // Get course progress by course ID
  const getCourseProgressData = (courseId: number) => {
    return courseProgress.find(cp => cp.course_id === courseId)
  }

  // Get enrollment by course ID
  const getEnrollmentData = (courseId: number) => {
    return enrollments.find(e => e.course_id === courseId)
  }

  // Format due date display
  const formatDueDate = (dueDate: string | Date) => {
    const date = typeof dueDate === 'string' ? new Date(dueDate) : dueDate
    const now = new Date()
    const diffTime = date.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) {
      return { 
        text: 'Expired', 
        days: Math.abs(diffDays),
        color: '#dc3545', 
        urgent: true 
      }
    } else if (diffDays <= 7) {
      return { 
        text: `${diffDays} day${diffDays !== 1 ? 's' : ''} remaining`, 
        days: diffDays,
        color: '#ffc107', 
        urgent: true 
      }
    } else {
      return { 
        text: `${diffDays} days remaining`, 
        days: diffDays,
        color: '#28a745', 
        urgent: false 
      }
    }
  }



  // Course static data (progress comes from courseProgress state)
  const courses = [
    {
      id: 0,
      title: "Introduction",
      description: "Welcome to the Non-Teaching Personnel Induction Program. Get started with an overview of the coursebook and learning objectives.",
      category: "Getting Started",
      rating: 5.0,
      students: 312,
      image: introImage,
      color: "#3730A3" // Darker indigo - welcoming and professional
    },
    {
      id: 1,
      title: "The DepEd Non-Teaching Personnel",
      description: "Master professional conduct, ethical principles, and educational standards through comprehensive learning quiziz.",
      category: "Professional Development",
      rating: 4.8,
      students: 245,
      image: course1Image,
      color: "#047857" // Darker emerald - growth and development
    },
    {
      id: 2,
      title: "DepEd Citizens Charter 2025",
      description: "Develop essential leadership skills and strategic thinking for educational leadership roles and management.",
      category: "Leadership",
      rating: 4.9,
      students: 189,
      image: course2Image,
      color: "#991B1B" // Darker red - authority and leadership
    },
    {
      id: 3,
      title: "Administrative Procedures and Office Protocols",
      description: "Explore cutting-edge digital tools and technologies to enhance learning experiences and engagement.",
      category: "Technology",
      rating: 4.6,
      students: 156,
      image: course3Image,
      color: "#581C87" // Darker purple - innovation and technology
    },
    {
      id: 4,
      title: "Financial Literacy",
      description: "Learn effective assessment strategies and evaluation methods for comprehensive student learning outcomes.",
      category: "Assessment",
      rating: 4.7,
      students: 203,
      image: course4Image,
      color: "#C2410C" // Darker orange - energy and assessment
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="status-badge completed">✓ Completed</span>
      case 'ready-for-quiz':
        return <span className="status-badge" style={{
          background: '#fef3c7',
          color: '#78350f',
          border: '1px solid #fcd34d'
        }}>📝 Ready for Quiz</span>
      case 'in-progress':
        return <span className="status-badge in-progress">🔄 In Progress</span>
      case 'started':
        return <span className="status-badge started">▶ Started</span>
      case 'locked':
        return <span className="status-badge" style={{
          background: '#f3f4f6',
          color: '#6b7280',
          border: '2px solid #d1d5db'
        }}>🔒 Locked</span>
      case 'not-enrolled':
        return <span className="status-badge not-started">📚 Available</span>
      default:
        return <span className="status-badge not-started">⏸ Not Started</span>
    }
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#28a745'
      case 'in-progress':
        return '#007bff'
      case 'started':
        return '#ffc107'
      default:
        return '#e9ecef'
    }
  }

  return (
    <div className="courses-page">
      <DashNav activePage="courses" />
      
      {/* Main Content */}
      <div className="courses-main-content">
        {/* Main Courses Content */}
        <main className="courses-content">
          {/* Professional Header Section */}
          <section className="page-header">
            <div className="header-content">
              <div className="header-text">
                <h1 style={{ 
                  color: 'white',
                  textShadow: '0 3px 6px rgba(0, 0, 0, 0.3)',
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  margin: '0 0 0.5rem 0',
                  fontFamily: 'inherit'
                }}>{CURRENT_COURSEBOOK.title}</h1>
                <p style={{ 
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  fontSize: '1.2rem',
                  margin: '0',
                  lineHeight: '1.6',
                  fontFamily: 'inherit'
                }}>
                  {CURRENT_COURSEBOOK.description} • Version {CURRENT_COURSEBOOK.version} ({CURRENT_COURSEBOOK.year})
                </p>
              </div>
            </div>
          </section>


          {/* Main Courses Grid */}
          <section className="courses-grid-section">
            <div className="section-header">
              <h2 className="section-title">Available Courses</h2>
              <div className="view-controls">
                <button className="view-btn active">Grid View</button>
              </div>
            </div>
            
            <div className="courses-grid" key={refreshKey}>
              {courses.map((course) => {
                const progressData = getCourseProgressData(course.id)
                const enrolledInCourse = isEnrolledInCourse(course.id)
                const passedQuiz = hasPassedQuiz(course.id)
                const progress = progressData?.progress_percentage || 0
                const courseUnlocked = isCourseUnlocked(course.id)
                
                // Determine status based on progress and quiz
                let status = 'not-enrolled'
                if (enrolledInCourse) {
                  if (progressData?.status === 'completed' && passedQuiz) {
                    status = 'completed'
                  } else if (progress === 100 && !passedQuiz) {
                    status = 'ready-for-quiz' // New status for 100% but no quiz pass
                  } else if (progress > 0) {
                    status = 'in-progress'
                  } else {
                    status = 'not-started'
                  }
                } else if (!courseUnlocked) {
                  // Course is locked (sequential requirement not met)
                  status = 'locked'
                }

                console.log(`Course ${course.id} Status Check:`, {
                  enrolledInCourse,
                  progressData,
                  progress,
                  passedQuiz,
                  courseUnlocked,
                  status,
                  buttonWillShow: status === 'locked' ? 'Complete Previous Course' :
                                  status === 'not-enrolled' ? 'Enroll Now' : 
                                  status === 'not-started' ? 'Start Course' :
                                  status === 'ready-for-quiz' ? 'Take the Quiz' :
                                  status === 'in-progress' ? 'Continue Course' : 'View Certificate'
                })

                return (
                  <div 
                    key={course.id} 
                    className="course-item"
                    style={status === 'locked' ? { opacity: 0.6 } : {}}
                  >
                    {status === 'locked' && (
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'rgba(107, 114, 128, 0.95)',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        zIndex: 10,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <span style={{ fontSize: '1.2rem' }}>🔒</span>
                        Locked
                      </div>
                    )}
                    <div className="book-container">
                      <div className="book" style={{ 
                        '--book-cover-bg': `linear-gradient(135deg, ${course.color} 0%, ${course.color}CC 100%)`,
                        '--book-cover-border': `3px solid ${course.color}`,
                        '--book-cover-shadow': `0 0 20px ${course.color}50, 0 8px 25px ${course.color}40, 0 3px 6px ${course.color}30, inset 0 1px 0 ${course.color}40, inset 0 -1px 0 ${course.color}60`,
                        '--book-spine-bg': `linear-gradient(180deg, ${course.color} 0%, ${course.color}CC 100%)`,
                        '--book-spine-shadow': `inset -2px 0 8px ${course.color}60, inset 2px 0 3px ${course.color}40, 0 0 8px ${course.color}50`,
                        boxShadow: `0 8px 32px ${course.color}40, 0 4px 16px ${course.color}35`
                      } as React.CSSProperties}>
                        <div className="book-cover">
                          <img src={course.image} alt={course.title} className="book-cover-img" />
                          {course.id === 0 ? (
                            <div className="book-title" style={{ 
                              fontSize: '1.2rem', 
                              fontWeight: '900', 
                              color: 'white', 
                              textShadow: '4px 4px 8px rgba(0,0,0,1), 2px 2px 4px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,1), -1px -1px 0 rgba(0,0,0,1), 1px -1px 0 rgba(0,0,0,1), -1px 1px 0 rgba(0,0,0,1), 1px 1px 0 rgba(0,0,0,1)',
                              WebkitTextStroke: '1px rgba(0,0,0,0.8)'
                            }}>{course.title}</div>
                          ) : (
                            <>
                              <div className="book-title" style={{ 
                                color: 'white', 
                                fontWeight: '900',
                                textShadow: '4px 4px 8px rgba(0,0,0,1), 2px 2px 4px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,1), -1px -1px 0 rgba(0,0,0,1), 1px -1px 0 rgba(0,0,0,1), -1px 1px 0 rgba(0,0,0,1), 1px 1px 0 rgba(0,0,0,1)',
                                WebkitTextStroke: '1px rgba(0,0,0,0.8)'
                              }}>Course {course.id}</div>
                              <div className="book-subtitle" style={{ 
                                color: 'white', 
                                fontWeight: '700',
                                textShadow: '3px 3px 6px rgba(0,0,0,1), 1px 1px 2px rgba(0,0,0,1), 0 0 8px rgba(0,0,0,1), -1px -1px 0 rgba(0,0,0,1), 1px -1px 0 rgba(0,0,0,1), -1px 1px 0 rgba(0,0,0,1), 1px 1px 0 rgba(0,0,0,1)',
                                WebkitTextStroke: '0.5px rgba(0,0,0,0.8)'
                              }}>{course.title}</div>
                            </>
                          )}
                        </div>
                        
                        <div className="book-spine">
                          <div className="spine-title" style={{ 
                            color: '#ffffff',
                            textShadow: '3px 3px 6px rgba(0,0,0,1), 1px 1px 2px rgba(0,0,0,1), 0 0 8px rgba(0,0,0,1), -1px -1px 0 rgba(0,0,0,1), 1px -1px 0 rgba(0,0,0,1), -1px 1px 0 rgba(0,0,0,1), 1px 1px 0 rgba(0,0,0,1)',
                            fontWeight: '900',
                            WebkitTextStroke: '1px rgba(0,0,0,0.8)'
                          }}>{course.title.split(' ').slice(0, 2).join(' ')}</div>
                        </div>
                        
                        <div className="book-pages">
                          <div className="page-layer" style={{ 
                            background: `linear-gradient(90deg, #f8f9fa 0%, #ffffff 100%)`,
                            boxShadow: `inset 2px 0 4px ${course.color}20`
                          }}></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Course Details on the Right Side of the Book */}
                    <div className="course-details">
                      {loading ? (
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minHeight: '250px',
                          gap: '1rem'
                        }}>
                          <div style={{
                            width: '50px',
                            height: '50px',
                            border: '4px solid #e9ecef',
                            borderTop: `4px solid ${course.color}`,
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                          }}></div>
                          <div style={{
                            fontSize: '1rem',
                            color: '#666',
                            fontWeight: '500'
                          }}>Loading course data...</div>
                        </div>
                      ) : (
                        <>
                          <div className="course-info">
                            {course.id === 0 ? (
                              <h3 className="course-title" style={{ fontSize: '1.4rem', fontWeight: '700' }}>{course.title}</h3>
                            ) : (
                              <h3 className="course-title">Course {course.id}</h3>
                            )}
                            <p className="course-description">{course.id === 0 ? course.description : course.title}</p>
                            
                            <div className="course-meta">
                            </div>
                          </div>
                          
                          <div className="course-status">
                        {/* Enrollment Status Info - Only show if this course is enrolled */}
                        {progressData && (() => {
                          const enrollmentData = getEnrollmentData(course.id)
                          // Don't show due date for intro course (course.id === 0) OR if course is completed (certificate earned)
                          const dueInfo = (enrollmentData?.due_date && course.id !== 0 && status !== 'completed') ? formatDueDate(enrollmentData.due_date) : null
                          
                          return (
                            <>
                              <div style={{
                                backgroundColor: status === 'completed' ? '#d1f2eb' : '#d4edda',
                                border: status === 'completed' ? '2px solid #1abc9c' : '2px solid #28a745',
                                borderRadius: '8px',
                                padding: '12px',
                                marginBottom: '15px'
                              }}>
                                <div style={{ 
                                  fontSize: '1.05rem', 
                                  fontWeight: '600', 
                                  color: status === 'completed' ? '#0e6655' : '#155724',
                                  marginBottom: '5px'
                                }}>
                                  {status === 'completed' ? '🎓 Course Completed - Certificate Earned' : '✓ Enrolled in this Course'}
                                </div>
                                <div style={{ 
                                  fontSize: '0.95rem', 
                                  color: status === 'completed' ? '#0e6655' : '#155724'
                                }}>
                                  Progress: {progress}% • Time: {enrollmentApiService.formatTimeSpent(progressData.time_spent)}
                                </div>
                                {dueInfo && (
                                  <div style={{ 
                                    fontSize: '0.9rem', 
                                    fontWeight: '700',
                                    color: dueInfo.color,
                                    marginTop: '10px',
                                    padding: '10px 14px',
                                    backgroundColor: dueInfo.urgent ? `${dueInfo.color}25` : `${dueInfo.color}15`,
                                    borderRadius: '8px',
                                    border: `2px solid ${dueInfo.color}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    boxShadow: dueInfo.urgent ? `0 3px 10px ${dueInfo.color}40` : 'none'
                                  }}>
                                    <span style={{ fontSize: '1.5rem' }}>⏰</span>
                                    <div style={{ flex: 1 }}>
                                      <div style={{ fontSize: '0.7rem', opacity: 0.85, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        {dueInfo.urgent ? '⚠️ URGENT' : 'Due Date'}
                                      </div>
                                      <div style={{ fontSize: '1.2rem', fontWeight: '900', marginTop: '2px' }}>
                                        {dueInfo.days} {dueInfo.days !== 1 ? 'DAYS' : 'DAY'} REMAINING
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </>
                          )
                        })()}

                        <div className="status-badges">
                          {getStatusBadge(status)}
                        </div>
                        
                        {/* Locked Course Information */}
                        {status === 'locked' && (
                          <div style={{
                            backgroundColor: '#fff3cd',
                            border: '2px solid #ffc107',
                            borderRadius: '8px',
                            padding: '12px',
                            marginTop: '12px',
                            marginBottom: '12px'
                          }}>
                            <div style={{ 
                              fontSize: '0.95rem', 
                              fontWeight: '600', 
                              color: '#856404',
                              marginBottom: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px'
                            }}>
                              <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                              Course Locked
                            </div>
                            <div style={{ 
                              fontSize: '0.85rem', 
                              color: '#856404',
                              lineHeight: '1.5'
                            }}>
                              Complete <strong>Course {course.id - 1}</strong> and obtain a certificate (pass the quiz with 80%+) to unlock this course.
                            </div>
                          </div>
                        )}
                        
                        {enrollment && status !== 'not-started' && status !== 'not-enrolled' && status !== 'locked' && (
                          <div className="course-progress">
                            <div className="progress-info">
                              <span className="progress-label">Progress</span>
                              <span className="progress-value">{progress}%</span>
                            </div>
                            <div className="progress-bar">
                              <div 
                                className="progress-fill" 
                                style={{
                                  width: `${progress}%`,
                                  backgroundColor: getProgressColor(status)
                                }}
                              ></div>
                            </div>
                          </div>
                        )}
                        
                        <div className="course-actions">
                          {enrollingCourseId === course.id ? (
                            <button 
                              className="enroll-button"
                              disabled
                              style={{ opacity: 0.6, cursor: 'wait' }}
                            >
                              <span className="button-icon">⏳</span>
                              Enrolling...
                            </button>
                          ) : status === 'locked' ? (
                            <button 
                              className="enroll-button"
                              disabled
                              style={{ 
                                opacity: 0.5, 
                                cursor: 'not-allowed',
                                background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                              }}
                              onClick={() => {
                                const previousCourseId = course.id - 1
                                alert(`🔒 This course is locked!\n\nYou must complete Course ${previousCourseId} and obtain a certificate before enrolling in this course.`)
                              }}
                            >
                              <span className="button-icon">🔒</span>
                              Complete Previous Course
                            </button>
                          ) : status === 'not-enrolled' ? (
                            <button 
                              className="enroll-button"
                              onClick={() => handleEnrollCourse(course.id, course.title)}
                            >
                              <span className="button-icon">✨</span>
                              Enroll Now
                            </button>
                          ) : status === 'not-started' ? (
                            <button 
                              className="enroll-button"
                              onClick={() => handleCourseClick(course.id)}
                            >
                              <span className="button-icon">📚</span>
                              Start Course
                            </button>
                          ) : status === 'ready-for-quiz' ? (
                            <button 
                              className="enroll-button"
                              onClick={() => handleTakeQuiz(course.id)}
                              style={{
                                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
                              }}
                            >
                              <span className="button-icon">📝</span>
                              Take the Quiz
                            </button>
                          ) : status === 'completed' ? (
                            <button 
                              className="view-certificate-button"
                              onClick={() => handleCourseClick(course.id)}
                            >
                              <span className="button-icon">🏆</span>
                              View Certificate
                            </button>
                          ) : (
                            <button 
                              className="continue-button"
                              onClick={() => handleCourseClick(course.id)}
                            >
                              <span className="button-icon">▶️</span>
                              Continue Learning
                            </button>
                          )}
                        </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Courses
